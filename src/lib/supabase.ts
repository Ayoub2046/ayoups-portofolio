import { createClient, type SupabaseClient } from '@supabase/supabase-js';

function getEnv(key: string): string {
  const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  return (metaEnv?.[key] ?? process.env[key] ?? '').trim();
}

export function getSupabaseConfig() {
  const url = getEnv('PUBLIC_SUPABASE_URL') || getEnv('SUPABASE_URL');
  const anonKey =
    getEnv('PUBLIC_SUPABASE_PUBLISHABLE_KEY') ||
    getEnv('SUPABASE_PUBLISHABLE_KEY') ||
    getEnv('PUBLIC_SUPABASE_ANON_KEY') ||
    getEnv('SUPABASE_ANON_KEY');
  const serviceRoleKey = getEnv('SUPABASE_SECRET_KEY') || getEnv('SUPABASE_SERVICE_ROLE_KEY');

  const isPlaceholder =
    !url ||
    url.includes('your-project-id') ||
    !url.startsWith('http') ||
    !anonKey ||
    anonKey.includes('your-supabase');

  return {
    url,
    anonKey,
    serviceRoleKey,
    configured: !isPlaceholder,
    hasServiceRole: Boolean(serviceRoleKey && !serviceRoleKey.includes('your-supabase')),
  };
}

export function isSupabaseConfigured(): boolean {
  return getSupabaseConfig().configured;
}

export function getSupabasePublic(): SupabaseClient | null {
  const cfg = getSupabaseConfig();
  if (!cfg.configured) return null;
  return createClient(cfg.url, cfg.anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function getSupabaseAdmin(): SupabaseClient | null {
  const cfg = getSupabaseConfig();
  if (!cfg.configured) return null;
  const key = cfg.hasServiceRole ? cfg.serviceRoleKey : cfg.anonKey;
  return createClient(cfg.url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
