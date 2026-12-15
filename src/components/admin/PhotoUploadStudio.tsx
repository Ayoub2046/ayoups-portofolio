import React, { useRef, useState } from 'react';
import type { ProfileData } from '@/types/portfolio';

interface PhotoUploadStudioProps {
  profile: ProfileData;
  onProfileUpdated: (updated: ProfileData) => void;
  notify: (msg: string, tone?: 'success' | 'danger') => void;
}

export const PhotoUploadStudio: React.FC<PhotoUploadStudioProps> = ({
  profile,
  onProfileUpdated,
  notify,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [urlInput, setUrlInput] = useState(profile.avatar_url || '');

  const saveAvatarUrl = async (url: string) => {
    const res = await fetch('/api/admin/profile', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...profile, avatar_url: url }),
    });
    const json = (await res.json()) as { data?: ProfileData; error?: string };
    if (!res.ok || !json.data) throw new Error(json.error || 'Could not save photo to profile');
    setUrlInput(url);
    onProfileUpdated(json.data);
  };

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      notify('Please choose an image file (JPG, PNG, or WebP).', 'danger');
      return;
    }

    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const upRes = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const upJson = (await upRes.json()) as { url?: string; storage?: string; error?: string };
      if (!upRes.ok || !upJson.url) {
        throw new Error(upJson.error || 'Photo upload failed');
      }

      await saveAvatarUrl(upJson.url);
      notify(
        `Your portrait photo is live on your 3D Hero! (Stored via ${upJson.storage === 'supabase' ? 'Supabase Storage' : 'local storage'})`,
        'success'
      );
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Upload failed', 'danger');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const handleSaveUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);
    try {
      await saveAvatarUrl(urlInput.trim());
      notify('Profile photo URL saved and live on your Hero.', 'success');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Failed to save URL', 'danger');
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = async () => {
    if (!confirm('Remove your current portrait photo?')) return;
    setUploading(true);
    try {
      await saveAvatarUrl('');
      notify('Portrait photo removed.', 'success');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Could not remove photo', 'danger');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="card rounded-4 overflow-hidden">
      <div className="card-header d-flex flex-wrap align-items-center justify-content-between gap-2 py-3 px-4">
        <div className="d-flex align-items-center gap-2 fw-bold">
          <i className="bi bi-person-bounding-box text-info fs-5" />
          <span>My Portfolio Portrait Photo</span>
        </div>
        <span className="badge rounded-pill text-bg-info">
          Displayed on 3D Hero &amp; About Dossier
        </span>
      </div>

      <div className="card-body p-4">
        <div className="row g-4 align-items-center">
          {/* Live Hero Portrait Preview */}
          <div className="col-md-4 col-lg-3 d-flex flex-column align-items-center">
            <div
              className="rounded-4 overflow-hidden position-relative shadow-sm w-100"
              style={{
                maxWidth: 190,
                aspectRatio: '4 / 5',
                background: 'linear-gradient(180deg, #130c2d 0%, #000000 100%)',
                border: '2px solid rgba(96, 39, 255, 0.45)',
              }}
            >
              {profile.avatar_url ? (
                <img
                  src={profile.avatar_url}
                  alt={profile.full_name}
                  className="w-100 h-100 object-fit-cover"
                  style={{ objectPosition: 'top center' }}
                />
              ) : (
                <div className="w-100 h-100 d-flex flex-column align-items-center justify-content-center p-3 text-center">
                  <div
                    className="monogram-badge rounded-circle mb-2"
                    style={{ width: 64, height: 64, fontSize: '1.3rem' }}
                  >
                    {profile.monogram || 'AA'}
                  </div>
                  <div className="small text-secondary" style={{ color: '#c4b5fd' }}>
                    No photo uploaded yet
                  </div>
                </div>
              )}
            </div>

            {profile.avatar_url && (
              <button
                type="button"
                disabled={uploading}
                onClick={handleRemove}
                className="btn btn-sm btn-outline-danger mt-2"
              >
                <i className="bi bi-trash me-1" /> Remove Photo
              </button>
            )}
          </div>

          {/* Drag & Drop Upload Zone + Direct URL Option */}
          <div className="col-md-8 col-lg-9 vstack gap-3">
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
              className={`photo-dropzone p-4 text-center ${dragging ? 'is-dragging' : ''}`}
            >
              <input
                ref={inputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                className="d-none"
                onChange={(e) => handleFile(e.target.files?.[0])}
              />

              {uploading ? (
                <div className="py-2">
                  <div className="spinner-border text-info mb-2" role="status" />
                  <div className="fw-semibold">Uploading &amp; publishing your portrait...</div>
                </div>
              ) : (
                <>
                  <i className="bi bi-cloud-arrow-up fs-2 text-info d-block mb-2" />
                  <div className="fw-bold mb-1">
                    Click to upload your photo or drag &amp; drop here
                  </div>
                  <div className="small text-secondary">
                    Recommended: Vertical portrait (JPG, PNG, or WebP, max 6MB). Auto-saves
                    immediately to your live 3D Hero!
                  </div>
                </>
              )}
            </div>

            <form onSubmit={handleSaveUrl} className="input-group">
              <span className="input-group-text bg-white border-secondary border-opacity-25 text-secondary small">
                Or Photo URL
              </span>
              <input
                type="url"
                className="form-control"
                placeholder="https://..."
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
              />
              <button type="submit" disabled={uploading} className="btn btn-outline-info px-3">
                Apply URL
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
