import type { APIRoute } from 'astro';
import { getAdminSessionFromRequest } from '@/lib/auth';
import {
  createCollectionItem,
  deleteCollectionItem,
  getFullPortfolio,
  updateCollectionItem,
  type CollectionResource,
} from '@/lib/portfolio-service';

export const prerender = false;

const ALLOWED_RESOURCES = new Set<CollectionResource>([
  'projects',
  'experiences',
  'education',
  'publications',
  'achievements',
  'skills',
  'research_interests',
]);

function resolveResource(param: string | undefined): CollectionResource | null {
  if (!param || !ALLOWED_RESOURCES.has(param as CollectionResource)) return null;
  return param as CollectionResource;
}

function unauthorized() {
  return new Response(JSON.stringify({ error: 'Unauthorized' }), {
    status: 401,
    headers: { 'Content-Type': 'application/json' },
  });
}

export const GET: APIRoute = async ({ request, params }) => {
  if (!getAdminSessionFromRequest(request)) return unauthorized();
  const resource = resolveResource(params.resource);
  if (!resource) {
    return new Response(JSON.stringify({ error: 'Invalid resource' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  const full = await getFullPortfolio(true);
  return new Response(JSON.stringify({ ok: true, data: full[resource] }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const POST: APIRoute = async ({ request, params }) => {
  if (!getAdminSessionFromRequest(request)) return unauthorized();
  const resource = resolveResource(params.resource);
  if (!resource) {
    return new Response(JSON.stringify({ error: 'Invalid resource' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const created = await createCollectionItem(resource, body);
    return new Response(JSON.stringify({ ok: true, data: created }), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Create failed' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};

export const PUT: APIRoute = async ({ request, params }) => {
  if (!getAdminSessionFromRequest(request)) return unauthorized();
  const resource = resolveResource(params.resource);
  if (!resource) {
    return new Response(JSON.stringify({ error: 'Invalid resource' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const id = String(body.id || '').trim();
    if (!id) {
      return new Response(JSON.stringify({ error: 'Missing item id' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    const updated = await updateCollectionItem(resource, id, body);
    return new Response(JSON.stringify({ ok: true, data: updated }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Update failed' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};

export const DELETE: APIRoute = async ({ request, params }) => {
  if (!getAdminSessionFromRequest(request)) return unauthorized();
  const resource = resolveResource(params.resource);
  if (!resource) {
    return new Response(JSON.stringify({ error: 'Invalid resource' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get('id')?.trim();
    if (!id) {
      return new Response(JSON.stringify({ error: 'Missing id query parameter' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    await deleteCollectionItem(resource, id);
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Delete failed' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
