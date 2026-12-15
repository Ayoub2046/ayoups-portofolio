import type { APIRoute } from 'astro';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { getAdminSessionFromRequest } from '@/lib/auth';
import { getSupabaseAdmin } from '@/lib/supabase';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  if (!getAdminSessionFromRequest(request)) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    if (!(file instanceof File)) {
      return new Response(JSON.stringify({ error: 'No file provided' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (file.size > 6 * 1024 * 1024) {
      return new Response(JSON.stringify({ error: 'File exceeds 6MB limit' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const safeExt = (file.name.split('.').pop() || 'png').replace(/[^a-zA-Z0-9]/g, '').slice(0, 8);
    const filename = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${safeExt}`;
    const bytes = new Uint8Array(await file.arrayBuffer());

    // 1. Try Supabase Storage first (works on Vercel & local when bucket is available)
    const admin = getSupabaseAdmin();
    if (admin) {
      try {
        const { error } = await admin.storage
          .from('portfolio-media')
          .upload(filename, bytes, {
            contentType: file.type || 'application/octet-stream',
            upsert: true,
          });

        if (!error) {
          const { data: pub } = admin.storage.from('portfolio-media').getPublicUrl(filename);
          return new Response(
            JSON.stringify({ ok: true, url: pub.publicUrl, storage: 'supabase' }),
            {
              status: 201,
              headers: { 'Content-Type': 'application/json' },
            }
          );
        }
        console.warn('[upload] Supabase Storage fallback to local:', error.message);
      } catch (err) {
        console.warn('[upload] Supabase Storage error, falling back to local:', err);
      }
    }

    // 2. Local development fallback in public/uploads/
    const uploadDir = join(process.cwd(), 'public', 'uploads');
    if (!existsSync(uploadDir)) mkdirSync(uploadDir, { recursive: true });
    writeFileSync(join(uploadDir, filename), bytes);

    return new Response(
      JSON.stringify({ ok: true, url: `/uploads/${filename}`, storage: 'local' }),
      {
        status: 201,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Upload failed' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
