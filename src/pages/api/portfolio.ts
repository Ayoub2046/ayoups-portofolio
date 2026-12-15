import type { APIRoute } from 'astro';
import { getFullPortfolio } from '@/lib/portfolio-service';
import { getAdminSessionFromRequest } from '@/lib/auth';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  try {
    const isAdmin = Boolean(getAdminSessionFromRequest(request));
    const data = await getFullPortfolio(isAdmin);
    return new Response(JSON.stringify(data), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Failed to load portfolio' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
