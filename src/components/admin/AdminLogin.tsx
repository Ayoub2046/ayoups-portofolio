import React, { useState } from 'react';

interface AdminLoginProps {
  supabaseConfigured: boolean;
  demoHint: { email: string; password: string } | null;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ supabaseConfigured, demoHint }) => {
  const [email, setEmail] = useState(demoHint?.email || 'ayoubadamupdy@gmail.com');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setError(data.error || 'Authentication failed.');
      } else {
        window.location.href = '/admin';
      }
    } catch {
      setError('Unable to reach authentication server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-bg d-flex align-items-center justify-content-center p-4">
      <div className="container" style={{ maxWidth: 440 }}>
        <div className="card border-0 rounded-4 shadow-lg overflow-hidden bg-white text-dark">
          <div className="card-body p-4 p-sm-5">
            <div className="text-center mb-4">
              <div
                className="monogram-badge rounded-4 mb-3"
                style={{ width: 56, height: 56, fontSize: '1.2rem' }}
              >
                AA
              </div>
              <h1 className="h4 fw-bold text-black mb-1">Admin CMS Sign In</h1>
              <p className="small text-secondary mb-0">
                Ayuob Adan Abdi · Portfolio Management Console
              </p>
            </div>

            <div className="d-flex justify-content-center mb-4">
              <span className="badge rounded-pill px-3 py-2 font-monospace fw-semibold text-bg-info">
                <i
                  className={`bi ${supabaseConfigured ? 'bi-database-check' : 'bi-hdd-stack'} me-2`}
                />
                {supabaseConfigured ? 'Supabase Configured' : 'Local Preview Mode'}
              </span>
            </div>

            {error && (
              <div className="alert alert-danger d-flex align-items-start gap-2 small py-2" role="alert">
                <i className="bi bi-exclamation-triangle-fill mt-1" />
                <div>{error}</div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="vstack gap-3">
              <div>
                <label htmlFor="admin-email" className="form-label small fw-semibold text-secondary">
                  Admin Email
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-light">
                    <i className="bi bi-envelope text-info" />
                  </span>
                  <input
                    id="admin-email"
                    type="email"
                    className="form-control"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ayoubadamupdy@gmail.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="form-label small fw-semibold text-secondary"
                >
                  Password
                </label>
                <div className="input-group">
                  <span className="input-group-text bg-light">
                    <i className="bi bi-shield-lock text-info" />
                  </span>
                  <input
                    id="admin-password"
                    type="password"
                    className="form-control"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-info py-2 mt-2 d-flex align-items-center justify-content-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm" role="status" />
                    Signing in...
                  </>
                ) : (
                  <>
                    <i className="bi bi-box-arrow-in-right" />
                    Sign In to Dashboard
                  </>
                )}
              </button>
            </form>

            {demoHint && (
              <div className="mt-4 p-3 rounded-3 bg-light border small">
                <div className="fw-semibold text-info mb-1">
                  <i className="bi bi-info-circle me-1" /> Local Preview Credentials
                </div>
                <div className="text-secondary font-monospace" style={{ fontSize: '0.75rem' }}>
                  Email: <strong className="text-dark">{demoHint.email}</strong>
                  <br />
                  Password: <strong className="text-dark">{demoHint.password}</strong>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setEmail(demoHint.email);
                    setPassword(demoHint.password);
                  }}
                  className="btn btn-sm btn-outline-info mt-2"
                >
                  Fill Preview Credentials
                </button>
              </div>
            )}

            <div className="text-center mt-4 pt-3 border-top">
              <a href="/" className="small text-secondary text-decoration-none">
                <i className="bi bi-arrow-left me-1" /> Return to 3D Portfolio
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
