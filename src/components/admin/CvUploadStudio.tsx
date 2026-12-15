import React, { useRef, useState } from 'react';
import type { PortfolioPayload, ProfileData } from '@/types/portfolio';

interface CvUploadStudioProps {
  portfolio: PortfolioPayload;
  onProfileUpdated: (updated: ProfileData) => void;
  notify: (msg: string, tone?: 'success' | 'danger') => void;
}

export const CvUploadStudio: React.FC<CvUploadStudioProps> = ({
  portfolio,
  onProfileUpdated,
  notify,
}) => {
  const { profile } = portfolio;
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [urlInput, setUrlInput] = useState(profile.cv_url || '');

  const saveCvUrl = async (url: string) => {
    const res = await fetch('/api/admin/profile', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...profile, cv_url: url }),
    });
    const json = (await res.json()) as { data?: ProfileData; error?: string };
    if (!res.ok || !json.data) throw new Error(json.error || 'Could not save CV to profile');
    setUrlInput(url);
    onProfileUpdated(json.data);
  };

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    const allowed = /\.(pdf|docx|doc|csv|txt)$/i.test(file.name);
    if (!allowed) {
      notify('Please upload a PDF, Word (.docx / .doc), or CSV (.csv) CV file.', 'danger');
      return;
    }

    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const upRes = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const upJson = (await upRes.json()) as { url?: string; storage?: string; error?: string };
      if (!upRes.ok || !upJson.url) throw new Error(upJson.error || 'CV upload failed');

      await saveCvUrl(upJson.url);
      notify(
        `Your real CV (${file.name}) is now live in the Hero & CV section! (Stored via ${
          upJson.storage === 'supabase' ? 'Supabase Storage' : 'local storage'
        })`,
        'success'
      );
    } catch (err) {
      notify(err instanceof Error ? err.message : 'CV upload failed', 'danger');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const handleSaveUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);
    try {
      await saveCvUrl(urlInput.trim());
      notify('CV file URL saved and live on your homepage.', 'success');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Failed to save CV URL', 'danger');
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = async () => {
    if (!confirm('Remove your uploaded CV file from the portfolio?')) return;
    setUploading(true);
    try {
      await saveCvUrl('');
      notify('Uploaded CV file removed. Visitors can still download your auto-updated live CV.', 'success');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Could not remove CV', 'danger');
    } finally {
      setUploading(false);
    }
  };

  const isPdfUrl = Boolean(profile.cv_url && /\.pdf(\?|$)/i.test(profile.cv_url));

  return (
    <div className="vstack gap-4">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <h2 className="h4 fw-bold mb-1">CV / Resume &amp; Auto-Updated Document Engine</h2>
          <p className="small text-secondary mb-0">
            Upload your real CV file (PDF, Word, or CSV) AND offer visitors a live auto-updated CV
            document that automatically includes every new project, publication, or skill you add.
          </p>
        </div>
        {profile.cv_url && (
          <div className="d-flex gap-2">
            <a href={profile.cv_url} target="_blank" rel="noreferrer" className="btn btn-info">
              <i className="bi bi-file-earmark-arrow-down me-2" /> Open Uploaded CV
            </a>
            <button
              type="button"
              disabled={uploading}
              onClick={handleRemove}
              className="btn btn-outline-danger"
            >
              <i className="bi bi-trash me-1" /> Remove
            </button>
          </div>
        )}
      </div>

      {/* 1. Live Auto-Updated CV Engine Card */}
      <div className="admin-hero-banner rounded-4 p-4 p-sm-5">
        <div className="row g-4 align-items-center">
          <div className="col-lg-7">
            <div
              className="font-monospace small text-uppercase mb-1"
              style={{ color: '#a78bfa', letterSpacing: '0.16em' }}
            >
              <i className="bi bi-arrow-repeat me-1" /> Automatic Real-Time CV Sync Active
            </div>
            <h3 className="h5 fw-bold text-white mb-2">
              Your Live CV Auto-Updates With Every Portfolio Edit
            </h3>
            <p className="small mb-0" style={{ color: 'rgba(238,240,244,0.78)' }}>
              Currently syncing <strong>{portfolio.projects.length} projects</strong>,{' '}
              <strong>{portfolio.experiences.length} experience roles</strong>,{' '}
              <strong>{portfolio.publications.length} publication(s)</strong>,{' '}
              <strong>{portfolio.achievements.length} achievements</strong>, and{' '}
              <strong>{portfolio.skills.length} skill groups</strong> directly into a downloadable
              Word document (<code>.doc</code>), CSV (<code>.csv</code>), and printable A4 sheet (
              <code>/cv</code>).
            </p>
          </div>
          <div className="col-lg-5 d-flex flex-wrap justify-content-lg-end gap-2">
            <a href="/api/cv/download?format=doc" className="btn btn-info">
              <i className="bi bi-file-earmark-word me-1" /> Download Live CV (.doc)
            </a>
            <a
              href="/cv"
              target="_blank"
              rel="noreferrer"
              className="btn btn-light fw-semibold"
            >
              <i className="bi bi-box-arrow-up-right me-1" /> Preview A4 CV
            </a>
            <a
              href="/api/cv/download?format=csv"
              className="btn btn-outline-light"
              style={{ color: '#eef0f4', borderColor: 'rgba(238,240,244,0.35)' }}
            >
              <i className="bi bi-filetype-csv me-1" /> Export CSV
            </a>
          </div>
        </div>
      </div>

      {/* 2. Upload Your Real CV File (.pdf / .docx / .doc / .csv) */}
      <div className="card rounded-4 overflow-hidden">
        <div className="card-header d-flex align-items-center justify-content-between py-3 px-4">
          <span className="fw-bold">
            <i className="bi bi-cloud-arrow-up text-info me-2" /> Upload Your Real CV File (PDF,
            Word, or CSV)
          </span>
          <span className="badge rounded-pill text-bg-info">
            {profile.cv_url ? 'Uploaded File Active' : 'No Uploaded File Yet'}
          </span>
        </div>
        <div className="card-body p-4 vstack gap-3">
          <div
            role="button"
            tabIndex={0}
            onClick={() => inputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click();
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              handleFile(e.dataTransfer.files?.[0]);
            }}
            className={`photo-dropzone p-5 text-center ${dragging ? 'is-dragging' : ''}`}
          >
            <input
              ref={inputRef}
              type="file"
              accept=".pdf,.doc,.docx,.csv,.txt,application/pdf,text/csv,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              className="d-none"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />

            {uploading ? (
              <div className="py-2">
                <div className="spinner-border text-info mb-2" role="status" />
                <div className="fw-semibold">Uploading &amp; publishing your CV file...</div>
              </div>
            ) : (
              <>
                <i className="bi bi-file-earmark-arrow-up fs-1 text-info d-block mb-2" />
                <div className="fw-bold mb-1">
                  Click to upload your real CV or drag &amp; drop here
                </div>
                <div className="small text-secondary">
                  Accepts <strong>PDF (.pdf)</strong>, <strong>Word (.docx / .doc)</strong>, or{' '}
                  <strong>CSV (.csv)</strong> up to 6MB. Automatically saves and links on your Hero
                  &amp; CV section!
                </div>
              </>
            )}
          </div>

          <form onSubmit={handleSaveUrl} className="input-group">
            <span className="input-group-text small">Or External CV Link</span>
            <input
              type="url"
              className="form-control"
              placeholder="https://drive.google.com/... or https://.../ayuob-cv.pdf"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
            />
            <button type="submit" disabled={uploading} className="btn btn-outline-info px-4">
              Save Link
            </button>
          </form>
        </div>
      </div>

      {/* Live Inline PDF Preview if uploaded file is PDF */}
      {profile.cv_url && (
        <div className="card rounded-4 overflow-hidden">
          <div className="card-header py-3 px-4 fw-bold d-flex align-items-center justify-content-between">
            <span>
              <i className="bi bi-eye text-info me-2" /> Uploaded CV File
            </span>
            <span
              className="small font-monospace text-secondary text-truncate"
              style={{ maxWidth: 360 }}
            >
              {profile.cv_url}
            </span>
          </div>
          <div className="card-body p-0">
            {isPdfUrl ? (
              <iframe
                src={profile.cv_url}
                title="Uploaded CV PDF Preview"
                style={{ width: '100%', height: 520, border: 0 }}
              />
            ) : (
              <div className="p-4 small text-secondary d-flex flex-wrap align-items-center justify-content-between gap-2">
                <span>
                  Your uploaded CV file is active and downloadable directly by visitors on your
                  homepage.
                </span>
                <a
                  href={profile.cv_url}
                  download
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm btn-info"
                >
                  Test Download
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
