import { createHmac, timingSafeEqual } from 'node:crypto';
import { getSupabasePublic, isSupabaseConfigured } from './supabase';

export const SESSION_COOKIE_NAME = 'ayuob_portfolio_admin';

export interface AdminSession {
  email: string;
  provider: 'supabase' | 'env' | 'local-preview';
  exp: number;
}

function getEnv(key: string): string {
  const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  return (metaEnv?.[key] ?? process.env[key] ?? '').trim();
}

function getSessionSecret(): string {
  return (
    getEnv('SESSION_SECRET') ||
    getEnv('SUPABASE_SECRET_KEY') ||
    getEnv('SUPABASE_SERVICE_ROLE_KEY') ||
    'local-dev-ayuob-portfolio-secret-change-in-prod-2026'
  );
}

export function isLocalPreviewAuthEnabled(): boolean {
  const hasExplicitPassword = Boolean(getEnv('ADMIN_PASSWORD'));
  return !isSupabaseConfigured() && !hasExplicitPassword;
}

export function getDemoCredentialsHint(): { email: string; password: string } | null {
  if (!isLocalPreviewAuthEnabled()) return null;
  return {
    email: getEnv('ADMIN_EMAIL') || 'ayoubadamupdy@gmail.com',
    password: 'AyuobAdmin2026!',
  };
}

function signPayload(encodedPayload: string): string {
  return createHmac('sha256', getSessionSecret())
    .update(encodedPayload)
    .digest('base64url');
}

export function createSessionToken(session: Omit<AdminSession, 'exp'>): string {
  const fullSession: AdminSession = {
    ...session,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  };
  const payload = Buffer.from(JSON.stringify(fullSession), 'utf8').toString('base64url');
  const sig = signPayload(payload);
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined | null): AdminSession | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expectedSig = signPayload(payload);

  try {
    const a = Buffer.from(sig, 'utf8');
    const b = Buffer.from(expectedSig, 'utf8');
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;

    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as AdminSession;
    if (!decoded.email || typeof decoded.exp !== 'number' || decoded.exp < Date.now()) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}

export function parseCookieHeader(cookieHeader: string | null): Record<string, string> {
  const result: Record<string, string> = {};
  if (!cookieHeader) return result;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = decodeURIComponent(part.slice(idx + 1).trim());
    result[key] = val;
  }
  return result;
}

export function getAdminSessionFromRequest(request: Request): AdminSession | null {
  const cookies = parseCookieHeader(request.headers.get('cookie'));
  return verifySessionToken(cookies[SESSION_COOKIE_NAME]);
}

export function buildSessionCookieHeader(token: string, request?: Request): string {
  const isHttps = request ? request.url.startsWith('https://') : process.env.NODE_ENV === 'production';
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${60 * 60 * 24 * 7}`,
  ];
  if (isHttps) parts.push('Secure');
  return parts.join('; ');
}

export function buildClearCookieHeader(): string {
  return `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}

export async function authenticateAdmin(
  emailInput: string,
  passwordInput: string
): Promise<{ ok: true; session: Omit<AdminSession, 'exp'> } | { ok: false; error: string }> {
  const email = emailInput.trim().toLowerCase();
  const password = passwordInput;

  if (!email || !password) {
    return { ok: false, error: 'Email and password are required.' };
  }

  // 1. Try Supabase Auth if configured
  const supabase = getSupabasePublic();
  if (supabase) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (!error && data.user) {
      return {
        ok: true,
        session: {
          email: data.user.email || email,
          provider: 'supabase',
        },
      };
    }
  }

  // 2. Try configured environment owner credentials
  const envEmail = (getEnv('ADMIN_EMAIL') || 'ayoubadamupdy@gmail.com').toLowerCase();
  const envPassword = getEnv('ADMIN_PASSWORD');

  if (envPassword && email === envEmail && password === envPassword) {
    return {
      ok: true,
      session: { email: envEmail, provider: 'env' },
    };
  }

  // 3. Local preview fallback (ONLY active when neither Supabase nor ADMIN_PASSWORD is configured)
  if (isLocalPreviewAuthEnabled()) {
    const hint = getDemoCredentialsHint();
    if (hint && email === hint.email.toLowerCase() && password === hint.password) {
      return {
        ok: true,
        session: { email: hint.email, provider: 'local-preview' },
      };
    }
  }

  return {
    ok: false,
    error: 'Invalid credentials. Verify your Supabase Admin account or ADMIN_EMAIL / ADMIN_PASSWORD.',
  };
}
