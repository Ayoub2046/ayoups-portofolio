import React, { useState } from 'react';
import type {
  AchievementItem,
  EducationItem,
  ExperienceItem,
  ProjectItem,
  ProjectStatus,
  PublicationItem,
  ResearchInterestItem,
  SkillGroup,
} from '@/types/portfolio';

type NotifyFn = (msg: string, tone?: 'success' | 'danger') => void;

const toCsv = (arr: string[]) => arr.join(', ');
const fromCsv = (str: string) =>
  str
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
const toLines = (arr: string[]) => arr.join('\n');
const fromLines = (str: string) =>
  str
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);

async function saveResourceItem(
  resource: string,
  payload: Record<string, unknown>,
  isEdit: boolean
) {
  const res = await fetch(`/api/admin/${resource}`, {
    method: isEdit ? 'PUT' : 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = (await res.json()) as { error?: string; data?: unknown };
  if (!res.ok) throw new Error(json.error || 'Operation failed');
  return json.data;
}

async function deleteResourceItem(resource: string, id: string) {
  const res = await fetch(`/api/admin/${resource}?id=${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
  const json = (await res.json()) as { error?: string };
  if (!res.ok) throw new Error(json.error || 'Delete failed');
}

/* ============================================================================
 * 1. PROJECTS MANAGER
 * ============================================================================ */
export const ProjectsManager: React.FC<{
  items: ProjectItem[];
  onRefresh: () => Promise<void>;
  notify: NotifyFn;
}> = ({ items, onRefresh, notify }) => {
  const emptyDraft: Partial<ProjectItem> = {
    number_label: String(items.length + 1).padStart(2, '0'),
    title: '',
    subtitle: '',
    category: 'Artificial Intelligence · Software',
    status: 'In Development',
    summary: '',
    impact: '',
    highlights: [],
    technologies: [],
    github_url: '',
    live_url: '',
    huggingface_url: '',
    dataset_url: '',
    image_url: '',
    featured: true,
    sort_order: items.length + 1,
  };

  const [editing, setEditing] = useState<Partial<ProjectItem> | null>(null);
  const [techInput, setTechInput] = useState('');
  const [highlightsInput, setHighlightsInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const openNew = () => {
    setEditing(emptyDraft);
    setTechInput('');
    setHighlightsInput('');
  };

  const openEdit = (item: ProjectItem) => {
    setEditing({ ...item });
    setTechInput(toCsv(item.technologies));
    setHighlightsInput(toLines(item.highlights));
  };

  const uploadCover = async (file: File | undefined) => {
    if (!file || !editing) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) throw new Error(json.error || 'Upload failed');
      setEditing({ ...editing, image_url: json.url });
      notify('Project cover image uploaded.', 'success');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Upload failed', 'danger');
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const payload = {
        ...editing,
        technologies: fromCsv(techInput),
        highlights: fromLines(highlightsInput),
      };
      await saveResourceItem('projects', payload, Boolean(editing.id));
      await onRefresh();
      setEditing(null);
      notify(editing.id ? 'Project updated.' : 'New project created.', 'success');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Save failed', 'danger');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: ProjectItem) => {
    if (!confirm(`Delete project "${item.title}"?`)) return;
    try {
      await deleteResourceItem('projects', item.id);
      await onRefresh();
      notify('Project deleted.', 'success');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Delete failed', 'danger');
    }
  };

  return (
    <div className="vstack gap-4">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <h2 className="h4 fw-bold text-white mb-1">Projects &amp; AI Systems ({items.length})</h2>
          <p className="small text-secondary mb-0">
            Manage featured AI projects, SaaS applications, research prototypes, links, and status labels.
          </p>
        </div>
        <button type="button" onClick={openNew} className="btn btn-info fw-semibold">
          <i className="bi bi-plus-lg me-1" /> Add Project
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSave}
          className="card border-info border-opacity-50 rounded-4 shadow-lg"
        >
          <div className="card-header bg-transparent border-secondary border-opacity-25 d-flex justify-content-between align-items-center">
            <span className="fw-semibold text-info">
              {editing.id ? `Edit Project: ${editing.title}` : 'Create New Project'}
            </span>
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary"
              onClick={() => setEditing(null)}
            >
              Cancel
            </button>
          </div>
          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-2">
                <label className="form-label small text-secondary">Number</label>
                <input
                  className="form-control"
                  value={editing.number_label || ''}
                  onChange={(e) => setEditing({ ...editing, number_label: e.target.value })}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small text-secondary">Project Title *</label>
                <input
                  className="form-control"
                  required
                  value={editing.title || ''}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                />
              </div>
              <div className="col-md-4">
                <label className="form-label small text-secondary">Status *</label>
                <select
                  className="form-select"
                  value={editing.status || 'In Development'}
                  onChange={(e) =>
                    setEditing({ ...editing, status: e.target.value as ProjectStatus })
                  }
                >
                  <option value="Deployed">Deployed</option>
                  <option value="Prototype">Prototype</option>
                  <option value="Published Research">Published Research</option>
                  <option value="In Development">In Development</option>
                  <option value="Concept">Concept</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label small text-secondary">Subtitle</label>
                <input
                  className="form-control"
                  value={editing.subtitle || ''}
                  onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small text-secondary">Category *</label>
                <input
                  className="form-control"
                  required
                  value={editing.category || ''}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                />
              </div>
              <div className="col-12">
                <label className="form-label small text-secondary">Summary *</label>
                <textarea
                  rows={3}
                  required
                  className="form-control"
                  value={editing.summary || ''}
                  onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
                />
              </div>
              <div className="col-12">
                <label className="form-label small text-secondary">Impact Statement</label>
                <input
                  className="form-control"
                  value={editing.impact || ''}
                  onChange={(e) => setEditing({ ...editing, impact: e.target.value })}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small text-secondary">
                  Technologies (comma-separated)
                </label>
                <input
                  className="form-control"
                  placeholder="React, Node.js, Supabase, Python"
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label small text-secondary">Cover Image URL / Upload</label>
                <div className="input-group">
                  <input
                    className="form-control"
                    placeholder="https://..."
                    value={editing.image_url || ''}
                    onChange={(e) => setEditing({ ...editing, image_url: e.target.value })}
                  />
                  <label className="btn btn-outline-info mb-0">
                    {uploading ? '...' : 'Upload'}
                    <input
                      type="file"
                      accept="image/*"
                      className="d-none"
                      onChange={(e) => uploadCover(e.target.files?.[0])}
                    />
                  </label>
                </div>
              </div>
              <div className="col-12">
                <label className="form-label small text-secondary">
                  Key Highlights / Contributions (one per line)
                </label>
                <textarea
                  rows={3}
                  className="form-control"
                  value={highlightsInput}
                  onChange={(e) => setHighlightsInput(e.target.value)}
                />
              </div>
              <div className="col-md-3">
                <label className="form-label small text-secondary">GitHub URL</label>
                <input
                  className="form-control"
                  value={editing.github_url || ''}
                  onChange={(e) => setEditing({ ...editing, github_url: e.target.value })}
                />
              </div>
              <div className="col-md-3">
                <label className="form-label small text-secondary">Live Demo URL</label>
                <input
                  className="form-control"
                  value={editing.live_url || ''}
                  onChange={(e) => setEditing({ ...editing, live_url: e.target.value })}
                />
              </div>
              <div className="col-md-3">
                <label className="form-label small text-secondary">Hugging Face Model URL</label>
                <input
                  className="form-control"
                  value={editing.huggingface_url || ''}
                  onChange={(e) => setEditing({ ...editing, huggingface_url: e.target.value })}
                />
              </div>
              <div className="col-md-3">
                <label className="form-label small text-secondary">Dataset URL</label>
                <input
                  className="form-control"
                  value={editing.dataset_url || ''}
                  onChange={(e) => setEditing({ ...editing, dataset_url: e.target.value })}
                />
              </div>
              <div className="col-md-4 d-flex align-items-center gap-3 pt-2">
                <div className="form-check form-switch">
                  <input
                    id="proj-featured"
                    type="checkbox"
                    className="form-check-input"
                    checked={Boolean(editing.featured)}
                    onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                  />
                  <label htmlFor="proj-featured" className="form-check-label small text-light">
                    Featured on homepage
                  </label>
                </div>
              </div>
              <div className="col-md-3">
                <label className="form-label small text-secondary">Sort Order</label>
                <input
                  type="number"
                  className="form-control"
                  value={editing.sort_order ?? 0}
                  onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })}
                />
              </div>
              <div className="col-md-5 d-flex align-items-end justify-content-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="btn btn-outline-secondary"
                >
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="btn btn-info fw-semibold px-4">
                  {saving ? 'Saving...' : 'Save Project'}
                </button>
              </div>
            </div>
          </div>
        </form>
      )}

      <div className="card border-secondary border-opacity-25 rounded-4 overflow-hidden">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr className="small text-secondary font-monospace">
                <th>#</th>
                <th>Project</th>
                <th>Status</th>
                <th>Featured</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td className="font-monospace small text-secondary">{item.number_label}</td>
                  <td>
                    <div className="fw-semibold text-white">{item.title}</div>
                    <div className="small text-secondary">{item.category}</div>
                  </td>
                  <td>
                    <span className="badge rounded-pill text-bg-secondary bg-opacity-50 border border-secondary">
                      {item.status}
                    </span>
                  </td>
                  <td>
                    {item.featured ? (
                      <span className="badge text-bg-info">Featured</span>
                    ) : (
                      <span className="small text-secondary">Standard</span>
                    )}
                  </td>
                  <td className="text-end">
                    <div className="btn-group btn-group-sm">
                      <button
                        type="button"
                        onClick={() => openEdit(item)}
                        className="btn btn-outline-info"
                      >
                        <i className="bi bi-pencil" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item)}
                        className="btn btn-outline-danger"
                      >
                        <i className="bi bi-trash" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 2. EXPERIENCE MANAGER
 * ============================================================================ */
export const ExperienceManager: React.FC<{
  items: ExperienceItem[];
  onRefresh: () => Promise<void>;
  notify: NotifyFn;
}> = ({ items, onRefresh, notify }) => {
  const [editing, setEditing] = useState<Partial<ExperienceItem> | null>(null);
  const [highlightsText, setHighlightsText] = useState('');
  const [saving, setSaving] = useState(false);

  const openNew = () => {
    setEditing({
      organization: '',
      role: '',
      period: '',
      location: 'Baidoa, Somalia',
      type: 'Engineering',
      description: '',
      website_url: '',
      slogan: '',
      sort_order: items.length + 1,
    });
    setHighlightsText('');
  };

  const openEdit = (item: ExperienceItem) => {
    setEditing({ ...item });
    setHighlightsText(toLines(item.highlights));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      await saveResourceItem(
        'experiences',
        { ...editing, highlights: fromLines(highlightsText) },
        Boolean(editing.id)
      );
      await onRefresh();
      setEditing(null);
      notify('Experience record saved.', 'success');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Save failed', 'danger');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="vstack gap-4">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <h2 className="h4 fw-bold text-white mb-1">Experience &amp; Leadership ({items.length})</h2>
          <p className="small text-secondary mb-0">
            Update founder roles, teaching history, student leadership, and exact dates/titles.
          </p>
        </div>
        <button type="button" onClick={openNew} className="btn btn-info fw-semibold">
          <i className="bi bi-plus-lg me-1" /> Add Role
        </button>
      </div>

      {editing && (
        <form onSubmit={handleSave} className="card border-info border-opacity-50 rounded-4">
          <div className="card-body row g-3">
            <div className="col-md-6">
              <label className="form-label small text-secondary">Organization *</label>
              <input
                className="form-control"
                required
                value={editing.organization || ''}
                onChange={(e) => setEditing({ ...editing, organization: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label small text-secondary">Role / Title *</label>
              <input
                className="form-control"
                required
                value={editing.role || ''}
                onChange={(e) => setEditing({ ...editing, role: e.target.value })}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label small text-secondary">Period *</label>
              <input
                className="form-control"
                required
                value={editing.period || ''}
                onChange={(e) => setEditing({ ...editing, period: e.target.value })}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label small text-secondary">Location</label>
              <input
                className="form-control"
                value={editing.location || ''}
                onChange={(e) => setEditing({ ...editing, location: e.target.value })}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label small text-secondary">Category</label>
              <select
                className="form-select"
                value={editing.type || 'Engineering'}
                onChange={(e) =>
                  setEditing({ ...editing, type: e.target.value as ExperienceItem['type'] })
                }
              >
                <option value="Founder">Founder</option>
                <option value="Teaching">Teaching</option>
                <option value="Leadership">Leadership</option>
                <option value="Startup">Startup</option>
                <option value="Engineering">Engineering</option>
              </select>
            </div>
            <div className="col-md-6">
              <label className="form-label small text-secondary">Website URL (optional)</label>
              <input
                className="form-control"
                value={editing.website_url || ''}
                onChange={(e) => setEditing({ ...editing, website_url: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label small text-secondary">Motto / Slogan (optional)</label>
              <input
                className="form-control"
                value={editing.slogan || ''}
                onChange={(e) => setEditing({ ...editing, slogan: e.target.value })}
              />
            </div>
            <div className="col-12">
              <label className="form-label small text-secondary">Description *</label>
              <textarea
                rows={3}
                required
                className="form-control"
                value={editing.description || ''}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              />
            </div>
            <div className="col-12">
              <label className="form-label small text-secondary">Highlights (one per line)</label>
              <textarea
                rows={3}
                className="form-control"
                value={highlightsText}
                onChange={(e) => setHighlightsText(e.target.value)}
              />
            </div>
            <div className="col-12 d-flex justify-content-end gap-2">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setEditing(null)}
              >
                Cancel
              </button>
              <button type="submit" disabled={saving} className="btn btn-info fw-semibold">
                {saving ? 'Saving...' : 'Save Role'}
              </button>
            </div>
          </div>
        </form>
      )}

      <div className="vstack gap-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="card border-secondary border-opacity-25 rounded-4 p-4 d-flex flex-md-row justify-content-between align-items-md-center gap-3"
          >
            <div>
              <span className="badge text-bg-dark border border-info text-info me-2">
                {item.type}
              </span>
              <span className="small font-monospace text-secondary">{item.period}</span>
              <h3 className="h6 fw-bold text-white mt-2 mb-0">
                {item.role} — <span className="text-info">{item.organization}</span>
              </h3>
              <p className="small text-secondary mb-0 mt-1">{item.description}</p>
            </div>
            <div className="btn-group btn-group-sm flex-shrink-0">
              <button
                type="button"
                className="btn btn-outline-info"
                onClick={() => openEdit(item)}
              >
                Edit
              </button>
              <button
                type="button"
                className="btn btn-outline-danger"
                onClick={async () => {
                  if (!confirm(`Delete ${item.organization}?`)) return;
                  await deleteResourceItem('experiences', item.id);
                  await onRefresh();
                  notify('Role deleted.', 'success');
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
 * 3. EDUCATION MANAGER
 * ============================================================================ */
export const EducationManager: React.FC<{
  items: EducationItem[];
  onRefresh: () => Promise<void>;
  notify: NotifyFn;
}> = ({ items, onRefresh, notify }) => {
  const [editing, setEditing] = useState<Partial<EducationItem> | null>(null);
  const [courseworkCsv, setCourseworkCsv] = useState('');
  const [interestsCsv, setInterestsCsv] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      await saveResourceItem(
        'education',
        {
          ...editing,
          coursework: fromCsv(courseworkCsv),
          learning_interests: fromCsv(interestsCsv),
        },
        Boolean(editing.id)
      );
      await onRefresh();
      setEditing(null);
      notify('Education entry saved.', 'success');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Save failed', 'danger');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="vstack gap-4">
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <h2 className="h4 fw-bold text-white mb-1">Education ({items.length})</h2>
          <p className="small text-secondary mb-0">Manage universities, degrees, and coursework.</p>
        </div>
        <button
          type="button"
          className="btn btn-info fw-semibold"
          onClick={() => {
            setEditing({
              institution: '',
              degree: '',
              faculty: '',
              location: '',
              period: '',
              status: 'Ongoing',
              sort_order: items.length + 1,
            });
            setCourseworkCsv('');
            setInterestsCsv('');
          }}
        >
          <i className="bi bi-plus-lg me-1" /> Add Education
        </button>
      </div>

      {editing && (
        <form onSubmit={handleSave} className="card border-info border-opacity-50 rounded-4">
          <div className="card-body row g-3">
            <div className="col-md-6">
              <label className="form-label small text-secondary">Institution *</label>
              <input
                className="form-control"
                required
                value={editing.institution || ''}
                onChange={(e) => setEditing({ ...editing, institution: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label small text-secondary">Degree / Program *</label>
              <input
                className="form-control"
                required
                value={editing.degree || ''}
                onChange={(e) => setEditing({ ...editing, degree: e.target.value })}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label small text-secondary">Faculty / Department</label>
              <input
                className="form-control"
                value={editing.faculty || ''}
                onChange={(e) => setEditing({ ...editing, faculty: e.target.value })}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label small text-secondary">Period *</label>
              <input
                className="form-control"
                required
                value={editing.period || ''}
                onChange={(e) => setEditing({ ...editing, period: e.target.value })}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label small text-secondary">Status</label>
              <input
                className="form-control"
                value={editing.status || ''}
                onChange={(e) => setEditing({ ...editing, status: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label small text-secondary">Coursework (comma-separated)</label>
              <input
                className="form-control"
                value={courseworkCsv}
                onChange={(e) => setCourseworkCsv(e.target.value)}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label small text-secondary">
                Learning Interests (comma-separated)
              </label>
              <input
                className="form-control"
                value={interestsCsv}
                onChange={(e) => setInterestsCsv(e.target.value)}
              />
            </div>
            <div className="col-12 d-flex justify-content-end gap-2">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setEditing(null)}
              >
                Cancel
              </button>
              <button type="submit" disabled={saving} className="btn btn-info fw-semibold">
                {saving ? 'Saving...' : 'Save Education'}
              </button>
            </div>
          </div>
        </form>
      )}

      <div className="vstack gap-3">
        {items.map((edu) => (
          <div
            key={edu.id}
            className="card border-secondary border-opacity-25 rounded-4 p-4 d-flex flex-md-row justify-content-between align-items-md-center gap-3"
          >
            <div>
              <div className="small font-monospace text-info">{edu.period}</div>
              <h3 className="h6 fw-bold text-white mb-0">{edu.institution}</h3>
              <div className="small text-secondary">{edu.degree}</div>
            </div>
            <div className="btn-group btn-group-sm">
              <button
                type="button"
                className="btn btn-outline-info"
                onClick={() => {
                  setEditing({ ...edu });
                  setCourseworkCsv(toCsv(edu.coursework));
                  setInterestsCsv(toCsv(edu.learning_interests));
                }}
              >
                Edit
              </button>
              <button
                type="button"
                className="btn btn-outline-danger"
                onClick={async () => {
                  if (!confirm(`Delete ${edu.institution}?`)) return;
                  await deleteResourceItem('education', edu.id);
                  await onRefresh();
                  notify('Education entry deleted.', 'success');
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
 * 4. PUBLICATIONS MANAGER
 * ============================================================================ */
export const PublicationsManager: React.FC<{
  items: PublicationItem[];
  onRefresh: () => Promise<void>;
  notify: NotifyFn;
}> = ({ items, onRefresh, notify }) => {
  const [editing, setEditing] = useState<Partial<PublicationItem> | null>(null);
  const [areasCsv, setAreasCsv] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      await saveResourceItem(
        'publications',
        { ...editing, research_areas: fromCsv(areasCsv) },
        Boolean(editing.id)
      );
      await onRefresh();
      setEditing(null);
      notify('Publication saved.', 'success');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Save failed', 'danger');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="vstack gap-4">
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <h2 className="h4 fw-bold text-white mb-1">Academic Publications ({items.length})</h2>
          <p className="small text-secondary mb-0">
            Add verified DOI, official JETIR URL, volume/issue details, and future research papers.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-info fw-semibold"
          onClick={() => {
            setEditing({
              title: '',
              venue: '',
              published_date: '',
              status: 'Published',
              abstract: '',
              authors: 'Ayuob Adan Abdi',
              doi: '',
              publication_url: '',
              volume_issue: '',
              sort_order: items.length + 1,
            });
            setAreasCsv('');
          }}
        >
          <i className="bi bi-plus-lg me-1" /> Add Publication
        </button>
      </div>

      {editing && (
        <form onSubmit={handleSave} className="card border-info border-opacity-50 rounded-4">
          <div className="card-body row g-3">
            <div className="col-12">
              <label className="form-label small text-secondary">Paper Title *</label>
              <input
                className="form-control"
                required
                value={editing.title || ''}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label small text-secondary">Journal / Conference Venue *</label>
              <input
                className="form-control"
                required
                value={editing.venue || ''}
                onChange={(e) => setEditing({ ...editing, venue: e.target.value })}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label small text-secondary">Published Date</label>
              <input
                className="form-control"
                value={editing.published_date || ''}
                onChange={(e) => setEditing({ ...editing, published_date: e.target.value })}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label small text-secondary">Status</label>
              <input
                className="form-control"
                value={editing.status || 'Published'}
                onChange={(e) => setEditing({ ...editing, status: e.target.value })}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label small text-secondary">Author Listing</label>
              <input
                className="form-control"
                value={editing.authors || ''}
                onChange={(e) => setEditing({ ...editing, authors: e.target.value })}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label small text-secondary">Volume / Issue</label>
              <input
                className="form-control"
                value={editing.volume_issue || ''}
                onChange={(e) => setEditing({ ...editing, volume_issue: e.target.value })}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label small text-secondary">DOI (optional)</label>
              <input
                className="form-control"
                value={editing.doi || ''}
                onChange={(e) => setEditing({ ...editing, doi: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label small text-secondary">Official Publication URL</label>
              <input
                className="form-control"
                placeholder="https://www.jetir.org/..."
                value={editing.publication_url || ''}
                onChange={(e) => setEditing({ ...editing, publication_url: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label small text-secondary">
                Research Areas (comma-separated)
              </label>
              <input
                className="form-control"
                value={areasCsv}
                onChange={(e) => setAreasCsv(e.target.value)}
              />
            </div>
            <div className="col-12">
              <label className="form-label small text-secondary">Abstract *</label>
              <textarea
                rows={4}
                required
                className="form-control"
                value={editing.abstract || ''}
                onChange={(e) => setEditing({ ...editing, abstract: e.target.value })}
              />
            </div>
            <div className="col-12 d-flex justify-content-end gap-2">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setEditing(null)}
              >
                Cancel
              </button>
              <button type="submit" disabled={saving} className="btn btn-info fw-semibold">
                {saving ? 'Saving...' : 'Save Publication'}
              </button>
            </div>
          </div>
        </form>
      )}

      <div className="vstack gap-3">
        {items.map((pub) => (
          <div
            key={pub.id}
            className="card border-secondary border-opacity-25 rounded-4 p-4 d-flex flex-md-row justify-content-between align-items-md-center gap-3"
          >
            <div>
              <span className="badge text-bg-success bg-opacity-25 border border-success text-success-emphasis me-2">
                {pub.status} · {pub.published_date}
              </span>
              <h3 className="h6 fw-bold text-white mt-2 mb-1">{pub.title}</h3>
              <div className="small text-secondary">{pub.venue}</div>
            </div>
            <div className="btn-group btn-group-sm">
              <button
                type="button"
                className="btn btn-outline-info"
                onClick={() => {
                  setEditing({ ...pub });
                  setAreasCsv(toCsv(pub.research_areas));
                }}
              >
                Edit
              </button>
              <button
                type="button"
                className="btn btn-outline-danger"
                onClick={async () => {
                  if (!confirm('Delete this publication?')) return;
                  await deleteResourceItem('publications', pub.id);
                  await onRefresh();
                  notify('Publication deleted.', 'success');
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
 * 5. ACHIEVEMENTS MANAGER
 * ============================================================================ */
export const AchievementsManager: React.FC<{
  items: AchievementItem[];
  onRefresh: () => Promise<void>;
  notify: NotifyFn;
}> = ({ items, onRefresh, notify }) => {
  const [editing, setEditing] = useState<Partial<AchievementItem> | null>(null);
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      await saveResourceItem('achievements', editing, Boolean(editing.id));
      await onRefresh();
      setEditing(null);
      notify('Achievement saved.', 'success');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Save failed', 'danger');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="vstack gap-4">
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <h2 className="h4 fw-bold text-white mb-1">
            Achievements, Conferences &amp; Programs ({items.length})
          </h2>
          <p className="small text-secondary mb-0">
            Track Indaba participation, awards, hackathons, and upcoming applications transparently.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-info fw-semibold"
          onClick={() =>
            setEditing({
              title: '',
              badge: '',
              date_label: '',
              location: '',
              category: 'Conference',
              description: '',
              note: '',
              sort_order: items.length + 1,
            })
          }
        >
          <i className="bi bi-plus-lg me-1" /> Add Achievement
        </button>
      </div>

      {editing && (
        <form onSubmit={handleSave} className="card border-info border-opacity-50 rounded-4">
          <div className="card-body row g-3">
            <div className="col-md-6">
              <label className="form-label small text-secondary">Title *</label>
              <input
                className="form-control"
                required
                value={editing.title || ''}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label small text-secondary">Badge Label *</label>
              <input
                className="form-control"
                required
                value={editing.badge || ''}
                onChange={(e) => setEditing({ ...editing, badge: e.target.value })}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label small text-secondary">Category</label>
              <select
                className="form-select"
                value={editing.category || 'Conference'}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    category: e.target.value as AchievementItem['category'],
                  })
                }
              >
                <option value="Conference">Conference</option>
                <option value="Award">Award</option>
                <option value="Hackathon">Hackathon</option>
                <option value="Program">Program</option>
              </select>
            </div>
            <div className="col-md-6">
              <label className="form-label small text-secondary">Date Label</label>
              <input
                className="form-control"
                value={editing.date_label || ''}
                onChange={(e) => setEditing({ ...editing, date_label: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label small text-secondary">Location</label>
              <input
                className="form-control"
                value={editing.location || ''}
                onChange={(e) => setEditing({ ...editing, location: e.target.value })}
              />
            </div>
            <div className="col-12">
              <label className="form-label small text-secondary">Description *</label>
              <textarea
                rows={3}
                required
                className="form-control"
                value={editing.description || ''}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              />
            </div>
            <div className="col-12">
              <label className="form-label small text-secondary">Clarification Note (optional)</label>
              <input
                className="form-control"
                value={editing.note || ''}
                onChange={(e) => setEditing({ ...editing, note: e.target.value })}
              />
            </div>
            <div className="col-12 d-flex justify-content-end gap-2">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setEditing(null)}
              >
                Cancel
              </button>
              <button type="submit" disabled={saving} className="btn btn-info fw-semibold">
                {saving ? 'Saving...' : 'Save Achievement'}
              </button>
            </div>
          </div>
        </form>
      )}

      <div className="row g-3">
        {items.map((a) => (
          <div key={a.id} className="col-md-6">
            <div className="card border-secondary border-opacity-25 rounded-4 p-4 h-100 d-flex justify-content-between gap-3">
              <div>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="badge text-bg-warning text-dark">{a.badge}</span>
                  <span className="small font-monospace text-secondary">{a.date_label}</span>
                </div>
                <h3 className="h6 fw-bold text-white mb-1">{a.title}</h3>
                <p className="small text-secondary mb-0">{a.description}</p>
              </div>
              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  className="btn btn-sm btn-outline-info"
                  onClick={() => setEditing({ ...a })}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger"
                  onClick={async () => {
                    if (!confirm(`Delete "${a.title}"?`)) return;
                    await deleteResourceItem('achievements', a.id);
                    await onRefresh();
                    notify('Achievement deleted.', 'success');
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
 * 6. SKILLS MANAGER
 * ============================================================================ */
export const SkillsManager: React.FC<{
  items: SkillGroup[];
  onRefresh: () => Promise<void>;
  notify: NotifyFn;
}> = ({ items, onRefresh, notify }) => {
  const [editing, setEditing] = useState<Partial<SkillGroup> | null>(null);
  const [skillsCsv, setSkillsCsv] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      await saveResourceItem(
        'skills',
        { ...editing, skills: fromCsv(skillsCsv) },
        Boolean(editing.id)
      );
      await onRefresh();
      setEditing(null);
      notify('Skill category saved.', 'success');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Save failed', 'danger');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="vstack gap-4">
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <h2 className="h4 fw-bold text-white mb-1">Technical Skills Inventory ({items.length})</h2>
          <p className="small text-secondary mb-0">Organize skill groups and individual tools.</p>
        </div>
        <button
          type="button"
          className="btn btn-info fw-semibold"
          onClick={() => {
            setEditing({ category: '', icon: 'terminal', focus_note: '', sort_order: items.length + 1 });
            setSkillsCsv('');
          }}
        >
          <i className="bi bi-plus-lg me-1" /> Add Category
        </button>
      </div>

      {editing && (
        <form onSubmit={handleSave} className="card border-info border-opacity-50 rounded-4">
          <div className="card-body row g-3">
            <div className="col-md-6">
              <label className="form-label small text-secondary">Category Name *</label>
              <input
                className="form-control"
                required
                value={editing.category || ''}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label small text-secondary">Icon</label>
              <select
                className="form-select"
                value={editing.icon || 'terminal'}
                onChange={(e) => setEditing({ ...editing, icon: e.target.value })}
              >
                <option value="terminal">Terminal (Programming)</option>
                <option value="layout">Layout (Frontend)</option>
                <option value="server">Server (Backend)</option>
                <option value="database">Database (DB &amp; Cloud)</option>
                <option value="brain">Brain (AI / ML / NLP)</option>
                <option value="bar-chart">Chart (Data Science)</option>
                <option value="palette">Palette (Design)</option>
              </select>
            </div>
            <div className="col-12">
              <label className="form-label small text-secondary">Skills (comma-separated) *</label>
              <input
                className="form-control"
                required
                value={skillsCsv}
                onChange={(e) => setSkillsCsv(e.target.value)}
              />
            </div>
            <div className="col-12">
              <label className="form-label small text-secondary">Focus Note</label>
              <input
                className="form-control"
                value={editing.focus_note || ''}
                onChange={(e) => setEditing({ ...editing, focus_note: e.target.value })}
              />
            </div>
            <div className="col-12 d-flex justify-content-end gap-2">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setEditing(null)}
              >
                Cancel
              </button>
              <button type="submit" disabled={saving} className="btn btn-info fw-semibold">
                {saving ? 'Saving...' : 'Save Category'}
              </button>
            </div>
          </div>
        </form>
      )}

      <div className="row g-3">
        {items.map((g) => (
          <div key={g.id} className="col-md-6">
            <div className="card border-secondary border-opacity-25 rounded-4 p-4 h-100 d-flex justify-content-between gap-3">
              <div>
                <h3 className="h6 fw-bold text-white mb-2">{g.category}</h3>
                <div className="d-flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <span
                      key={s}
                      className="badge text-bg-dark border border-secondary border-opacity-50 fw-normal"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  className="btn btn-sm btn-outline-info"
                  onClick={() => {
                    setEditing({ ...g });
                    setSkillsCsv(toCsv(g.skills));
                  }}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger"
                  onClick={async () => {
                    if (!confirm(`Delete "${g.category}"?`)) return;
                    await deleteResourceItem('skills', g.id);
                    await onRefresh();
                    notify('Skill category deleted.', 'success');
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
 * 7. RESEARCH INTERESTS MANAGER
 * ============================================================================ */
export const ResearchManager: React.FC<{
  items: ResearchInterestItem[];
  onRefresh: () => Promise<void>;
  notify: NotifyFn;
}> = ({ items, onRefresh, notify }) => {
  const [editing, setEditing] = useState<Partial<ResearchInterestItem> | null>(null);
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      await saveResourceItem('research_interests', editing, Boolean(editing.id));
      await onRefresh();
      setEditing(null);
      notify('Research interest saved.', 'success');
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Save failed', 'danger');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="vstack gap-4">
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <h2 className="h4 fw-bold text-white mb-1">Research Interests ({items.length})</h2>
          <p className="small text-secondary mb-0">
            Curate AI, NLP, computational neuroscience, climate, and digital inclusion topics.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-info fw-semibold"
          onClick={() =>
            setEditing({
              title: '',
              domain: 'AI & NLP',
              description: '',
              sort_order: items.length + 1,
            })
          }
        >
          <i className="bi bi-plus-lg me-1" /> Add Research Topic
        </button>
      </div>

      {editing && (
        <form onSubmit={handleSave} className="card border-info border-opacity-50 rounded-4">
          <div className="card-body row g-3">
            <div className="col-md-7">
              <label className="form-label small text-secondary">Topic Title *</label>
              <input
                className="form-control"
                required
                value={editing.title || ''}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              />
            </div>
            <div className="col-md-5">
              <label className="form-label small text-secondary">Research Domain</label>
              <select
                className="form-select"
                value={editing.domain || 'AI & NLP'}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    domain: e.target.value as ResearchInterestItem['domain'],
                  })
                }
              >
                <option value="AI & NLP">AI &amp; NLP</option>
                <option value="Neuroscience & Cognition">Neuroscience &amp; Cognition</option>
                <option value="Climate & Systems">Climate &amp; Systems</option>
                <option value="Digital Inclusion">Digital Inclusion</option>
              </select>
            </div>
            <div className="col-12">
              <label className="form-label small text-secondary">Description</label>
              <textarea
                rows={2}
                className="form-control"
                value={editing.description || ''}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              />
            </div>
            <div className="col-12 d-flex justify-content-end gap-2">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setEditing(null)}
              >
                Cancel
              </button>
              <button type="submit" disabled={saving} className="btn btn-info fw-semibold">
                {saving ? 'Saving...' : 'Save Topic'}
              </button>
            </div>
          </div>
        </form>
      )}

      <div className="row g-3">
        {items.map((r) => (
          <div key={r.id} className="col-md-6">
            <div className="card border-secondary border-opacity-25 rounded-4 p-4 h-100 d-flex justify-content-between gap-3">
              <div>
                <span className="badge text-bg-dark border border-info text-info mb-2">
                  {r.domain}
                </span>
                <h3 className="h6 fw-bold text-white mb-1">{r.title}</h3>
                <p className="small text-secondary mb-0">{r.description}</p>
              </div>
              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  className="btn btn-sm btn-outline-info"
                  onClick={() => setEditing({ ...r })}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger"
                  onClick={async () => {
                    if (!confirm(`Delete "${r.title}"?`)) return;
                    await deleteResourceItem('research_interests', r.id);
                    await onRefresh();
                    notify('Research topic deleted.', 'success');
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
