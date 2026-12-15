import type { APIRoute } from 'astro';
import { getAdminSessionFromRequest } from '@/lib/auth';
import {
  deleteContactMessage,
  listContactMessages,
  updateContactMessage,
} from '@/lib/portfolio-service';

export const prerender = false;

function unauthorized() {
  return new Response(JSON.stringify({ error: 'Unauthorized' }), {
    status: 401,
    headers: { 'Content-Type': 'application/json' },
  });
}

export const GET: APIRoute = async ({ request }) => {
  if (!getAdminSessionFromRequest(request)) return unauthorized();
  const messages = await listContactMessages();
  return new Response(JSON.stringify({ ok: true, data: messages }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const PATCH: APIRoute = async ({ request }) => {
  if (!getAdminSessionFromRequest(request)) return unauthorized();
  try {
    const body = (await request.json()) as { id?: string; is_read?: boolean };
    if (!body.id || typeof body.is_read !== 'boolean') {
      return new Response(JSON.stringify({ error: 'id and is_read boolean required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    const updated = await updateContactMessage(body.id, { is_read: body.is_read });
    return new Response(JSON.stringify({ ok: true, data: updated }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Failed to update message' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};

export const DELETE: APIRoute = async ({ request }) => {
  if (!getAdminSessionFromRequest(request)) return unauthorized();
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get('id')?.trim();
    if (!id) {
      return new Response(JSON.stringify({ error: 'Missing id' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    await deleteContactMessage(id);
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Failed to delete message' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
