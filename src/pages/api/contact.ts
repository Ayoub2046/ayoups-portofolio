import type { APIRoute } from 'astro';
import { createContactMessage } from '@/lib/portfolio-service';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const sender_name = String(body.sender_name || '').trim();
    const sender_email = String(body.sender_email || '').trim();
    const subject = String(body.subject || '').trim() || 'Portfolio Inquiry';
    const message = String(body.message || '').trim();

    if (sender_name.length < 2) {
      return new Response(JSON.stringify({ error: 'Please enter your full name.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sender_email)) {
      return new Response(JSON.stringify({ error: 'Please enter a valid email address.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    if (message.length < 10) {
      return new Response(
        JSON.stringify({ error: 'Please include a message of at least 10 characters.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const saved = await createContactMessage({
      sender_name,
      sender_email,
      subject,
      message,
    });

    return new Response(JSON.stringify({ ok: true, id: saved.id }), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Unable to send message' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
