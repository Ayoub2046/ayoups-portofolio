import type { APIRoute } from 'astro';
import { getFullPortfolio } from '@/lib/portfolio-service';
import { buildLiveCvCsv, buildLiveCvWordHtml } from '@/lib/cv-generator';

export const prerender = false;

export const GET: APIRoute = async ({ url }) => {
  const portfolio = await getFullPortfolio(false);
  const format = (url.searchParams.get('format') || 'doc').toLowerCase();
  const safeName = portfolio.profile.full_name.replace(/[^a-zA-Z0-9]+/g, '_');

  if (format === 'csv') {
    const csv = buildLiveCvCsv(portfolio);
    return new Response(csv, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="${safeName}_CV.csv"`,
        'Cache-Control': 'no-store',
      },
    });
  }

  const wordDoc = buildLiveCvWordHtml(portfolio);
  return new Response(wordDoc, {
    status: 200,
    headers: {
      'Content-Type': 'application/msword; charset=utf-8',
      'Content-Disposition': `attachment; filename="${safeName}_CV.doc"`,
      'Cache-Control': 'no-store',
    },
  });
};
