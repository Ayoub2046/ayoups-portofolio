import type { APIRoute } from 'astro';
import { getAdminSessionFromRequest } from '@/lib/auth';
import { updateProfile } from '@/lib/portfolio-service';
import type { ProfileData } from '@/types/portfolio';

export const prerender = false;

export const PUT: APIRoute = async ({ request }) => {
  const session = getAdminSessionFromRequest(request);
  if (!session) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const body = (await request.json()) as Partial<ProfileData>;
    const updated = await updateProfile(body);
    return new Response(JSON.stringify({ ok: true, data: updated }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Failed to update profile' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
