import type { APIRoute } from 'astro';
import { getAdminSessionFromRequest } from '@/lib/auth';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  const session = getAdminSessionFromRequest(request);
  return new Response(
    JSON.stringify({
      authenticated: Boolean(session),
      user: session,
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    }
  );
};
