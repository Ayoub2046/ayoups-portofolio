import React, { useState } from 'react';
import type { ProfileData, VentureInfo } from '@/types/portfolio';

interface ProfileEditorProps {
  profile: ProfileData;
  onSaved: (updated: ProfileData) => void;
  notify: (msg: string, tone?: 'success' | 'danger') => void;
}

export const ProfileEditor: React.FC<ProfileEditorProps> = ({ profile, onSaved, notify }) => {
  const [form, setForm] = useState<ProfileData>(profile);
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<'avatar_url' | 'cv_url' | null>(null);

  React.useEffect(() => {
    setForm((prev) => ({
      ...prev,
      avatar_url: profile.avatar_url,
      cv_url: profile.cv_url,
    }));
  }, [profile.avatar_url, profile.cv_url]);

  const handleUpload = async (field: 'avatar_url' | 'cv_url', file: File | undefined) => {
    if (!file) return;
    setUploadingField(field);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) throw new Error(json.error || 'Upload failed');
      setForm((prev) => ({ ...prev, [field]: json.url }));
      notify('File uploaded! Click "Save Profile Changes" to persist.', 'success');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Upload failed', 'danger');
    } finally {
      setUploadingField(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/admin/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const json = (await res.json()) as { data?: ProfileData; error?: string };
      if (!res.ok || !json.data) throw new Error(json.error || 'Save failed');
      onSaved(json.data);
      notify('Personal profile updated successfully.', 'success');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Failed to save profile', 'danger');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="vstack gap-4">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <h2 className="h4 fw-bold text-white mb-1">Personal Identity &amp; Biography</h2>
          <p className="small text-secondary mb-0">
            Update hero headline, biographies, academic affiliation, verified links, avatar, and CV.
          </p>
        </div>
        <button type="submit" disabled={saving} className="btn btn-info fw-semibold px-4">
          {saving ? 'Saving...' : 'Save Profile Changes'}
        </button>
      </div>

      <div className="card border-secondary border-opacity-25 rounded-4">
        <div className="card-header bg-transparent border-secondary border-opacity-25 fw-semibold text-info">
          <i className="bi bi-person-badge me-2" /> Core Identity
        </div>
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-5">
              <label className="form-label small text-secondary">Full Name</label>
              <input
                className="form-control"
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                required
              />
            </div>
            <div className="col-md-2">
              <label className="form-label small text-secondary">Monogram</label>
              <input
                className="form-control"
                maxLength={4}
                value={form.monogram}
                onChange={(e) => setForm({ ...form, monogram: e.target.value })}
              />
            </div>
            <div className="col-md-5">
              <label className="form-label small text-secondary">Availability Badge</label>
              <input
                className="form-control"
                value={form.availability_badge}
                onChange={(e) => setForm({ ...form, availability_badge: e.target.value })}
              />
            </div>
            <div className="col-12">
              <label className="form-label small text-secondary">Headline</label>
              <input
                className="form-control"
                value={form.headline}
                onChange={(e) => setForm({ ...form, headline: e.target.value })}
              />
            </div>
            <div className="col-12">
              <label className="form-label small text-secondary">Hero Tagline</label>
              <textarea
                rows={2}
                className="form-control"
                value={form.tagline}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label small text-secondary">Current Location</label>
              <input
                className="form-control"
                value={form.current_location}
                onChange={(e) => setForm({ ...form, current_location: e.target.value })}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label small text-secondary">Birth Place</label>
              <input
                className="form-control"
                value={form.birth_place}
                onChange={(e) => setForm({ ...form, birth_place: e.target.value })}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label small text-secondary">Birth Year</label>
              <input
                type="number"
                className="form-control"
                value={form.birth_year}
                onChange={(e) => setForm({ ...form, birth_year: Number(e.target.value) || 2003 })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label small text-secondary">University</label>
              <input
                className="form-control"
                value={form.university}
                onChange={(e) => setForm({ ...form, university: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label small text-secondary">Faculty &amp; Department</label>
              <input
                className="form-control"
                value={form.faculty}
                onChange={(e) => setForm({ ...form, faculty: e.target.value })}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label small text-secondary">Campus</label>
              <input
                className="form-control"
                value={form.campus}
                onChange={(e) => setForm({ ...form, campus: e.target.value })}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label small text-secondary">Primary Language</label>
              <input
                className="form-control"
                value={form.primary_language}
                onChange={(e) => setForm({ ...form, primary_language: e.target.value })}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label small text-secondary">English Proficiency</label>
              <input
                className="form-control"
                value={form.english_proficiency}
                onChange={(e) => setForm({ ...form, english_proficiency: e.target.value })}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="card border-secondary border-opacity-25 rounded-4">
        <div className="card-header bg-transparent border-secondary border-opacity-25 fw-semibold text-info">
          <i className="bi bi-file-earmark-text me-2" /> Biographies &amp; Career Vision
        </div>
        <div className="card-body vstack gap-3">
          <div>
            <label className="form-label small text-secondary">Short Biography</label>
            <textarea
              rows={4}
              className="form-control"
              value={form.short_bio}
              onChange={(e) => setForm({ ...form, short_bio: e.target.value })}
            />
          </div>
          <div>
            <label className="form-label small text-secondary">Extended Professional Biography</label>
            <textarea
              rows={5}
              className="form-control"
              value={form.extended_bio}
              onChange={(e) => setForm({ ...form, extended_bio: e.target.value })}
            />
          </div>
          <div>
            <label className="form-label small text-secondary">Long-Term Career Vision</label>
            <textarea
              rows={3}
              className="form-control"
              value={form.career_vision}
              onChange={(e) => setForm({ ...form, career_vision: e.target.value })}
            />
          </div>
        </div>
      </div>

      <div className="card border-secondary border-opacity-25 rounded-4">
        <div className="card-header bg-transparent border-secondary border-opacity-25 fw-semibold text-info">
          <i className="bi bi-link-45deg me-2" /> Verified Contact, Social Links &amp; Media
        </div>
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label small text-secondary">Personal Email</label>
              <input
                type="email"
                className="form-control"
                value={form.personal_email}
                onChange={(e) => setForm({ ...form, personal_email: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label small text-secondary">Company Email (JSOM TECH)</label>
              <input
                type="email"
                className="form-control"
                value={form.company_email}
                onChange={(e) => setForm({ ...form, company_email: e.target.value })}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label small text-secondary">GitHub URL</label>
              <input
                className="form-control"
                value={form.github_url}
                onChange={(e) => setForm({ ...form, github_url: e.target.value })}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label small text-secondary">Hugging Face URL</label>
              <input
                className="form-control"
                value={form.huggingface_url}
                onChange={(e) => setForm({ ...form, huggingface_url: e.target.value })}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label small text-secondary">Company Website URL</label>
              <input
                className="form-control"
                value={form.company_url}
                onChange={(e) => setForm({ ...form, company_url: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label small text-secondary">
                LinkedIn URL <span className="text-muted">(optional — shown only when set)</span>
              </label>
              <input
                className="form-control"
                placeholder="https://linkedin.com/in/your-handle"
                value={form.linkedin_url || ''}
                onChange={(e) => setForm({ ...form, linkedin_url: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label small text-secondary">
                X / Twitter URL <span className="text-muted">(optional)</span>
              </label>
              <input
                className="form-control"
                placeholder="https://x.com/your-handle"
                value={form.x_url || ''}
                onChange={(e) => setForm({ ...form, x_url: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label small text-secondary">Profile Avatar URL / Upload</label>
              <div className="input-group">
                <input
                  className="form-control"
                  placeholder="https://..."
                  value={form.avatar_url || ''}
                  onChange={(e) => setForm({ ...form, avatar_url: e.target.value })}
                />
                <label className="btn btn-outline-info mb-0">
                  {uploadingField === 'avatar_url' ? 'Uploading...' : 'Upload'}
                  <input
                    type="file"
                    accept="image/*"
                    className="d-none"
                    onChange={(e) => handleUpload('avatar_url', e.target.files?.[0])}
                  />
                </label>
              </div>
            </div>
            <div className="col-md-6">
              <label className="form-label small text-secondary">CV / Resume PDF URL / Upload</label>
              <div className="input-group">
                <input
                  className="form-control"
                  placeholder="https://..."
                  value={form.cv_url || ''}
                  onChange={(e) => setForm({ ...form, cv_url: e.target.value })}
                />
                <label className="btn btn-outline-info mb-0">
                  {uploadingField === 'cv_url' ? 'Uploading...' : 'Upload PDF'}
                  <input
                    type="file"
                    accept=".pdf,application/pdf"
                    className="d-none"
                    onChange={(e) => handleUpload('cv_url', e.target.files?.[0])}
                  />
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

interface VentureEditorProps {
  venture: VentureInfo;
  onSaved: (updated: VentureInfo) => void;
  notify: (msg: string, tone?: 'success' | 'danger') => void;
}

export const VentureEditor: React.FC<VentureEditorProps> = ({ venture, onSaved, notify }) => {
  const [form, setForm] = useState<VentureInfo>(venture);
  const [servicesText, setServicesText] = useState(venture.services.join('\n'));
  const [impactText, setImpactText] = useState(venture.community_impact.join('\n'));
  const [goalsText, setGoalsText] = useState(venture.career_goals.join('\n'));
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload: VentureInfo = {
        ...form,
        services: servicesText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        community_impact: impactText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        career_goals: goalsText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
      };
      const res = await fetch('/api/admin/venture', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { data?: VentureInfo; error?: string };
      if (!res.ok || !json.data) throw new Error(json.error || 'Failed to save venture');
      onSaved(json.data);
      notify('JSOM TECH, Community Impact & Career Goals updated.', 'success');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Save failed', 'danger');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="vstack gap-4">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <h2 className="h4 fw-bold text-white mb-1">
            JSOM TECH, Community Impact &amp; Career Goals
          </h2>
          <p className="small text-secondary mb-0">
            Manage entrepreneurship details, teaching/mentorship points, and long-term roadmap.
          </p>
        </div>
        <button type="submit" disabled={saving} className="btn btn-warning text-dark fw-semibold px-4">
          {saving ? 'Saving...' : 'Save Venture & Vision'}
        </button>
      </div>

      <div className="card border-secondary border-opacity-25 rounded-4">
        <div className="card-header bg-transparent border-secondary border-opacity-25 fw-semibold text-warning">
          <i className="bi bi-building me-2" /> JSOM TECH Spotlight
        </div>
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label small text-secondary">Company Name</label>
              <input
                className="form-control"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label small text-secondary">Founded Year</label>
              <input
                className="form-control"
                value={form.founded}
                onChange={(e) => setForm({ ...form, founded: e.target.value })}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label small text-secondary">Headquarters</label>
              <input
                className="form-control"
                value={form.headquarters}
                onChange={(e) => setForm({ ...form, headquarters: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label small text-secondary">Company Motto / Slogan</label>
              <input
                className="form-control"
                value={form.slogan}
                onChange={(e) => setForm({ ...form, slogan: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label small text-secondary">Company Vision</label>
              <input
                className="form-control"
                value={form.vision}
                onChange={(e) => setForm({ ...form, vision: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label small text-secondary">Website</label>
              <input
                className="form-control"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label small text-secondary">Business Email</label>
              <input
                className="form-control"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div className="col-12">
              <label className="form-label small text-secondary">Company Summary</label>
              <textarea
                rows={3}
                className="form-control"
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
              />
            </div>
            <div className="col-12">
              <label className="form-label small text-secondary">
                Core Services (one per line)
              </label>
              <textarea
                rows={5}
                className="form-control font-monospace small"
                value={servicesText}
                onChange={(e) => setServicesText(e.target.value)}
              />
            </div>
            <div className="col-12">
              <label className="form-label small text-secondary">Earlier Startup Title</label>
              <input
                className="form-control"
                value={form.earlier_journey_title}
                onChange={(e) => setForm({ ...form, earlier_journey_title: e.target.value })}
              />
            </div>
            <div className="col-12">
              <label className="form-label small text-secondary">Earlier Startup Story</label>
              <textarea
                rows={3}
                className="form-control"
                value={form.earlier_journey_story}
                onChange={(e) => setForm({ ...form, earlier_journey_story: e.target.value })}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-6">
          <div className="card border-secondary border-opacity-25 rounded-4 h-100">
            <div className="card-header bg-transparent border-secondary border-opacity-25 fw-semibold text-success">
              <i className="bi bi-people me-2" /> Teaching &amp; Community Impact (one per line)
            </div>
            <div className="card-body">
              <textarea
                rows={8}
                className="form-control small"
                value={impactText}
                onChange={(e) => setImpactText(e.target.value)}
              />
            </div>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="card border-secondary border-opacity-25 rounded-4 h-100">
            <div className="card-header bg-transparent border-secondary border-opacity-25 fw-semibold text-info">
              <i className="bi bi-bullseye me-2" /> Career Vision &amp; Goals (one per line)
            </div>
            <div className="card-body">
              <textarea
                rows={8}
                className="form-control small"
                value={goalsText}
                onChange={(e) => setGoalsText(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};
