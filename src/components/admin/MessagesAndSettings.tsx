import React, { useEffect, useState } from 'react';
import type { ContactMessage } from '@/types/portfolio';

interface MessagesInboxProps {
  messages: ContactMessage[];
  onRefresh: () => Promise<void>;
  notify: (msg: string, tone?: 'success' | 'danger') => void;
}

export const MessagesInbox: React.FC<MessagesInboxProps> = ({ messages, onRefresh, notify }) => {
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [busyId, setBusyId] = useState<string | null>(null);

  const visible = filter === 'unread' ? messages.filter((m) => !m.is_read) : messages;

  const toggleRead = async (msg: ContactMessage) => {
    setBusyId(msg.id);
    try {
      const res = await fetch('/api/admin/messages', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: msg.id, is_read: !msg.is_read }),
      });
      if (!res.ok) throw new Error('Failed to update status');
      await onRefresh();
    } catch {
      notify('Could not update message status.', 'danger');
    } finally {
      setBusyId(null);
    }
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this message permanently?')) return;
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/messages?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed to delete message');
      await onRefresh();
      notify('Message deleted.', 'success');
    } catch {
      notify('Could not delete message.', 'danger');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="vstack gap-4">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <h2 className="h4 fw-bold text-white mb-1">Contact Messages Inbox</h2>
          <p className="small text-secondary mb-0">
            Inquiries submitted through the public portfolio contact form.
          </p>
        </div>
        <div className="btn-group">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`btn btn-sm ${filter === 'all' ? 'btn-info fw-semibold' : 'btn-outline-secondary'}`}
          >
            All ({messages.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('unread')}
            className={`btn btn-sm ${filter === 'unread' ? 'btn-info fw-semibold' : 'btn-outline-secondary'}`}
          >
            Unread ({messages.filter((m) => !m.is_read).length})
          </button>
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="card border-secondary border-opacity-25 rounded-4 p-5 text-center text-secondary">
          <i className="bi bi-inbox fs-1 mb-2 d-block text-info" />
          No messages matching this filter yet.
        </div>
      ) : (
        <div className="vstack gap-3">
          {visible.map((m) => (
            <div
              key={m.id}
              className={`card rounded-4 border ${
                m.is_read
                  ? 'border-secondary border-opacity-25'
                  : 'border-info border-opacity-50 shadow-sm'
              }`}
            >
              <div className="card-body p-4">
                <div className="d-flex flex-wrap align-items-start justify-content-between gap-2 mb-2">
                  <div>
                    <div className="d-flex align-items-center gap-2">
                      {!m.is_read && <span className="badge text-bg-info">NEW</span>}
                      <h3 className="h6 fw-bold text-white mb-0">{m.subject}</h3>
                    </div>
                    <div className="small text-secondary mt-1">
                      From <strong className="text-light">{m.sender_name}</strong> &lt;
                      <a href={`mailto:${m.sender_email}`} className="text-info">
                        {m.sender_email}
                      </a>
                      &gt; · {new Date(m.created_at).toLocaleString()}
                    </div>
                  </div>
                  <div className="d-flex gap-2">
                    <a
                      href={`mailto:${m.sender_email}?subject=${encodeURIComponent(`Re: ${m.subject}`)}`}
                      className="btn btn-sm btn-outline-info"
                    >
                      <i className="bi bi-reply me-1" /> Reply
                    </a>
                    <button
                      type="button"
                      disabled={busyId === m.id}
                      onClick={() => toggleRead(m)}
                      className="btn btn-sm btn-outline-secondary"
                    >
                      {m.is_read ? 'Mark Unread' : 'Mark Read'}
                    </button>
                    <button
                      type="button"
                      disabled={busyId === m.id}
                      onClick={() => remove(m.id)}
                      className="btn btn-sm btn-outline-danger"
                    >
                      <i className="bi bi-trash" />
                    </button>
                  </div>
                </div>
                <p className="small text-light opacity-90 mb-0 mt-3" style={{ whiteSpace: 'pre-wrap' }}>
                  {m.message}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

interface HealthInfo {
  status: string;
  runtime: string;
  authMode: string;
  supabase: { configured: boolean; hasServiceRole: boolean };
}

export const DeploymentSettingsPanel: React.FC<{ dataSource: string }> = ({ dataSource }) => {
  const [health, setHealth] = useState<HealthInfo | null>(null);

  useEffect(() => {
    fetch('/api/health')
      .then((r) => r.json())
      .then((d: HealthInfo) => setHealth(d))
      .catch(() => null);
  }, []);

  return (
    <div className="vstack gap-4">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <h2 className="h4 fw-bold text-white mb-1">Supabase, Node.js &amp; Vercel Deployment</h2>
          <p className="small text-secondary mb-0">
            Live environment diagnostics, database integration status, and one-click JSON backup.
          </p>
        </div>
        <a href="/api/admin/export" className="btn btn-outline-info fw-semibold">
          <i className="bi bi-download me-2" /> Export Portfolio JSON Backup
        </a>
      </div>

      <div className="row g-3">
        <div className="col-md-4">
          <div className="card border-secondary border-opacity-25 rounded-4 p-4 h-100">
            <div className="small text-secondary font-monospace">ACTIVE DATA SOURCE</div>
            <div className="h5 fw-bold text-info mt-2 mb-1 text-uppercase">{dataSource}</div>
            <p className="small text-secondary mb-0">
              {dataSource === 'supabase'
                ? 'Connected to Supabase PostgreSQL.'
                : 'Using local fallback until Supabase env vars are added.'}
            </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-secondary border-opacity-25 rounded-4 p-4 h-100">
            <div className="small text-secondary font-monospace">NODE.JS SERVER RUNTIME</div>
            <div className="h5 fw-bold text-white mt-2 mb-1">{health?.runtime || 'Node.js'}</div>
            <p className="small text-secondary mb-0">
              Astro SSR API routes ready for Vercel Serverless Functions.
            </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-secondary border-opacity-25 rounded-4 p-4 h-100">
            <div className="small text-secondary font-monospace">AUTH PROVIDER</div>
            <div className="h5 fw-bold text-warning mt-2 mb-1 text-uppercase">
              {health?.authMode || 'Loading...'}
            </div>
            <p className="small text-secondary mb-0">
              HttpOnly HMAC-signed session cookies + Supabase Auth support.
            </p>
          </div>
        </div>
      </div>

      <div className="card border-secondary border-opacity-25 rounded-4">
        <div className="card-header bg-transparent border-secondary border-opacity-25 fw-semibold text-info">
          <i className="bi bi-cloud-upload me-2" /> Production Setup Checklist (Supabase + Vercel)
        </div>
        <div className="card-body">
          <ol className="vstack gap-2 small text-light mb-0 ps-3">
            <li>
              Create a free project on <strong>Supabase</strong> and run{' '}
              <code>supabase/schema.sql</code> followed by <code>supabase/seed.sql</code> in the SQL
              Editor.
            </li>
            <li>
              In Supabase <strong>Authentication → Users</strong>, create your Admin user (e.g.,{' '}
              <code>ayoubadamupdy@gmail.com</code>).
            </li>
            <li>
              Push this repository to GitHub and import it on <strong>Vercel</strong> (Astro
              framework auto-detected via <code>@astrojs/vercel</code>).
            </li>
            <li>
              Add <code>SUPABASE_URL</code>, <code>SUPABASE_PUBLISHABLE_KEY</code>,{' '}
              <code>SUPABASE_SECRET_KEY</code>, <code>SESSION_SECRET</code> (and optionally{' '}
              <code>ADMIN_EMAIL</code> / <code>ADMIN_PASSWORD</code>) in Vercel Environment
              Variables, then redeploy.
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
};
