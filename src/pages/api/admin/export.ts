import type { APIRoute } from 'astro';
import { getAdminSessionFromRequest } from '@/lib/auth';
import { getFullPortfolio, listContactMessages } from '@/lib/portfolio-service';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  if (!getAdminSessionFromRequest(request)) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const [portfolio, messages] = await Promise.all([
    getFullPortfolio(true),
    listContactMessages(),
  ]);

  return new Response(
    JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        ...portfolio,
        contact_messages: messages,
      },
      null,
      2
    ),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Content-Disposition': `attachment; filename="ayuob-portfolio-backup-${new Date().toISOString().slice(0, 10)}.json"`,
      },
    }
  );
};
