import React, { useRef, useState } from 'react';
import type { ProfileData } from '@/types/portfolio';

interface CvUploadStudioProps {
  profile: ProfileData;
  onProfileUpdated: (updated: ProfileData) => void;
  notify: (msg: string, tone?: 'success' | 'danger') => void;
}

export const CvUploadStudio: React.FC<CvUploadStudioProps> = ({
  profile,
  onProfileUpdated,
  notify,
}) => {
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
    const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
    if (!isPdf) {
      notify('Please upload a PDF file (.pdf) for your CV / Resume.', 'danger');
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
        `Your CV PDF is now live in the Hero & CV section! (Stored via ${upJson.storage === 'supabase' ? 'Supabase Storage' : 'local storage'})`,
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
      notify('CV / Resume URL saved and live on your homepage.', 'success');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Failed to save CV URL', 'danger');
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = async () => {
    if (!confirm('Remove your uploaded CV link from the portfolio?')) return;
    setUploading(true);
    try {
      await saveCvUrl('');
      notify('CV PDF link removed.', 'success');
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
          <h2 className="h4 fw-bold mb-1">CV / Resume Manager</h2>
          <p className="small text-secondary mb-0">
            Upload your latest PDF Curriculum Vitae or attach a hosted CV link. It updates the Hero
            Download button and the dedicated CV section on your homepage immediately.
          </p>
        </div>
        {profile.cv_url && (
          <div className="d-flex gap-2">
            <a
              href={profile.cv_url}
              target="_blank"
              rel="noreferrer"
              className="btn btn-info"
            >
              <i className="bi bi-file-earmark-arrow-down me-2" /> Open Current CV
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

      {/* Upload Dropzone Card */}
      <div className="card rounded-4 overflow-hidden">
        <div className="card-header d-flex align-items-center justify-content-between py-3 px-4">
          <span className="fw-bold">
            <i className="bi bi-file-earmark-pdf text-info me-2" /> Upload CV Document (PDF)
          </span>
          <span className="badge rounded-pill text-bg-info">
            {profile.cv_url ? 'Active on Homepage' : 'Not Uploaded Yet'}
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
              accept=".pdf,application/pdf"
              className="d-none"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />

            {uploading ? (
              <div className="py-2">
                <div className="spinner-border text-info mb-2" role="status" />
                <div className="fw-semibold">Uploading &amp; publishing your CV PDF...</div>
              </div>
            ) : (
              <>
                <i className="bi bi-file-earmark-arrow-up fs-1 text-info d-block mb-2" />
                <div className="fw-bold mb-1">
                  Click to select your CV PDF or drag &amp; drop here
                </div>
                <div className="small text-secondary">
                  Supports PDF files up to 6MB. Automatically saves and links on your public Hero
                  &amp; CV section.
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

      {/* Live Inline PDF Preview */}
      {profile.cv_url && (
        <div className="card rounded-4 overflow-hidden">
          <div className="card-header py-3 px-4 fw-bold d-flex align-items-center justify-content-between">
            <span>
              <i className="bi bi-eye text-info me-2" /> Live CV Preview
            </span>
            <span className="small font-monospace text-secondary text-truncate" style={{ maxWidth: 340 }}>
              {profile.cv_url}
            </span>
          </div>
          <div className="card-body p-0">
            {isPdfUrl ? (
              <iframe
                src={profile.cv_url}
                title="Uploaded CV PDF Preview"
                style={{ width: '100%', height: 540, border: 0 }}
              />
            ) : (
              <div className="p-4 small text-secondary">
                External link configured. Click <strong>Open Current CV</strong> above to verify how
                visitors view it.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
