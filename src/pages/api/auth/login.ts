import type { APIRoute } from 'astro';
import {
  authenticateAdmin,
  buildSessionCookieHeader,
  createSessionToken,
} from '@/lib/auth';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = (await request.json()) as { email?: string; password?: string };
    const result = await authenticateAdmin(body.email || '', body.password || '');

    if (!result.ok) {
      return new Response(JSON.stringify({ error: result.error }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const token = createSessionToken(result.session);
    return new Response(
      JSON.stringify({
        ok: true,
        user: result.session,
      }),
      {
        status: 200,
        headers: {
          'Content-Type': 'application/json',
          'Set-Cookie': buildSessionCookieHeader(token, request),
        },
      }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Login failed' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
