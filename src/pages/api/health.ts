import type { APIRoute } from 'astro';
import { getSupabaseConfig } from '@/lib/supabase';
import { isLocalPreviewAuthEnabled } from '@/lib/auth';

export const prerender = false;

export const GET: APIRoute = async () => {
  const supabase = getSupabaseConfig();
  return new Response(
    JSON.stringify({
      status: 'ok',
      runtime: `Node.js ${process.version}`,
      timestamp: new Date().toISOString(),
      supabase: {
        configured: supabase.configured,
        hasServiceRole: supabase.hasServiceRole,
      },
      authMode: supabase.configured
        ? 'supabase-auth'
        : isLocalPreviewAuthEnabled()
          ? 'local-preview'
          : 'env-credentials',
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    }
  );
};
