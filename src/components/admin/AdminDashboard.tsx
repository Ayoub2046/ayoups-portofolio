import React, { useCallback, useState } from 'react';
import type { ContactMessage, PortfolioPayload } from '@/types/portfolio';
import { ProfileEditor, VentureEditor } from './ProfileVentureEditors';
import { PhotoUploadStudio } from './PhotoUploadStudio';
import { CvUploadStudio } from './CvUploadStudio';
import {
  AchievementsManager,
  EducationManager,
  ExperienceManager,
  ProjectsManager,
  PublicationsManager,
  ResearchManager,
  SkillsManager,
} from './CollectionManagers';
import { DeploymentSettingsPanel, MessagesInbox } from './MessagesAndSettings';
import { useThemeMode } from '@/components/ui/ThemeToggle';

type TabKey =
  | 'overview'
  | 'profile'
  | 'cv'
  | 'projects'
  | 'experience'
  | 'education'
  | 'publications'
  | 'achievements'
  | 'skills'
  | 'research'
  | 'venture'
  | 'messages'
  | 'deploy';

interface AdminDashboardProps {
  initialPortfolio: PortfolioPayload;
  initialMessages: ContactMessage[];
  adminEmail: string;
  authProvider: string;
}

const SIDEBAR_ITEMS: Array<{ key: TabKey; label: string; icon: string }> = [
  { key: 'overview', label: 'Overview & Photo', icon: 'bi-speedometer2' },
  { key: 'profile', label: 'Profile & Bio', icon: 'bi-person-badge' },
  { key: 'cv', label: 'CV / Resume', icon: 'bi-file-earmark-pdf' },
  { key: 'projects', label: 'Projects & AI', icon: 'bi-kanban' },
  { key: 'publications', label: 'Publications', icon: 'bi-journal-richtext' },
  { key: 'research', label: 'Research Interests', icon: 'bi-cpu' },
  { key: 'experience', label: 'Experience', icon: 'bi-briefcase' },
  { key: 'education', label: 'Education', icon: 'bi-mortarboard' },
  { key: 'achievements', label: 'Achievements', icon: 'bi-trophy' },
  { key: 'venture', label: 'JSOM TECH & Vision', icon: 'bi-building' },
  { key: 'skills', label: 'Skills Stack', icon: 'bi-code-slash' },
  { key: 'messages', label: 'Messages Inbox', icon: 'bi-envelope' },
  { key: 'deploy', label: 'Supabase & Vercel', icon: 'bi-cloud-check' },
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  initialPortfolio,
  initialMessages,
  adminEmail,
  authProvider,
}) => {
  const [portfolio, setPortfolio] = useState<PortfolioPayload>(initialPortfolio);
  const [messages, setMessages] = useState<ContactMessage[]>(initialMessages);
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState<{ msg: string; tone: 'success' | 'danger' } | null>(null);
  const { theme, toggleTheme } = useThemeMode('light');

  const notify = useCallback((msg: string, tone: 'success' | 'danger' = 'success') => {
    setToast({ msg, tone });
    window.setTimeout(() => {
      setToast((curr) => (curr?.msg === msg ? null : curr));
    }, 4500);
  }, []);

  const refreshPortfolio = useCallback(async () => {
    const res = await fetch('/api/portfolio');
    if (res.ok) {
      const data = (await res.json()) as PortfolioPayload;
      setPortfolio(data);
    }
  }, []);

  const refreshMessages = useCallback(async () => {
    const res = await fetch('/api/admin/messages');
    if (res.ok) {
      const json = (await res.json()) as { data?: ContactMessage[] };
      if (json.data) setMessages(json.data);
    }
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.href = '/admin/login';
  };

  const unreadCount = messages.filter((m) => !m.is_read).length;

  return (
    <div className="admin-shell d-flex flex-column min-vh-100">
      {/* Crisp White Top Bootstrap Navbar */}
      <nav className="navbar navbar-expand-lg admin-topbar px-3 px-lg-4 py-2 sticky-top">
        <div className="container-fluid px-0">
          <div className="d-flex align-items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="btn btn-sm btn-outline-secondary d-lg-none"
              aria-label="Toggle sidebar"
            >
              <i className="bi bi-list fs-5" />
            </button>

            <div className="monogram-badge rounded-3 overflow-hidden" style={{ width: 38, height: 38, fontSize: '0.85rem' }}>
              {portfolio.profile.avatar_url ? (
                <img
                  src={portfolio.profile.avatar_url}
                  alt={portfolio.profile.full_name}
                  className="w-100 h-100 object-fit-cover"
                  style={{ objectPosition: 'top center' }}
                />
              ) : (
                portfolio.profile.monogram || 'AA'
              )}
            </div>
            <div>
              <div className="fw-bold text-black small lh-sm">{portfolio.profile.full_name}</div>
              <div className="text-info font-monospace lh-sm fw-semibold" style={{ fontSize: '0.68rem' }}>
                ADMIN CMS · {portfolio.meta.dataSource.toUpperCase()}
              </div>
            </div>
          </div>

          <div className="d-flex align-items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="btn btn-sm btn-outline-info d-inline-flex align-items-center gap-1"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              <i className={`bi ${theme === 'dark' ? 'bi-sun-fill' : 'bi-moon-stars-fill'}`} />
              <span className="d-none d-sm-inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
            <span className="d-none d-md-inline badge rounded-pill text-bg-dark fw-normal px-3 py-2">
              <i className="bi bi-person-check me-2" />
              {adminEmail} ({authProvider})
            </span>
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="btn btn-sm btn-info d-inline-flex align-items-center gap-2"
            >
              <i className="bi bi-box-arrow-up-right" />
              <span className="d-none d-sm-inline">View 3D Site</span>
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="btn btn-sm btn-outline-danger d-inline-flex align-items-center gap-2"
            >
              <i className="bi bi-box-arrow-right" />
              <span className="d-none d-sm-inline">Sign Out</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="d-flex flex-grow-1 position-relative">
        {/* Deep Midnight #130c2d -> #000000 Sidebar */}
        <aside
          className={`admin-sidebar p-3 ${
            mobileMenuOpen ? 'd-block position-fixed start-0 bottom-0 shadow-lg' : 'd-none d-lg-block'
          }`}
          style={{
            width: 262,
            flexShrink: 0,
            ...(mobileMenuOpen ? { top: 55, zIndex: 1040 } : {}),
          }}
        >
          <div className="px-2 pb-3 mb-2 border-bottom border-light border-opacity-10">
            <div className="font-monospace text-uppercase" style={{ fontSize: '0.68rem', color: '#a78bfa', letterSpacing: '0.16em' }}>
              Portfolio Workspace
            </div>
          </div>
          <div className="nav nav-pills flex-column gap-1">
            {SIDEBAR_ITEMS.map((item) => {
              const active = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.key);
                    setMobileMenuOpen(false);
                  }}
                  className={`nav-link admin-nav-btn text-start d-flex align-items-center justify-content-between px-3 py-2 fw-medium ${
                    active ? 'is-active' : ''
                  }`}
                >
                  <span>
                    <i className={`bi ${item.icon} me-2`} />
                    {item.label}
                  </span>
                  {item.key === 'messages' && unreadCount > 0 && (
                    <span className="badge rounded-pill text-bg-info">{unreadCount}</span>
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Crisp Pearl #eef0f4 Main Workspace */}
        <main className="flex-grow-1 p-3 p-sm-4 p-lg-5" style={{ maxWidth: 1240 }}>
          {toast && (
            <div
              className={`alert alert-${toast.tone} d-flex align-items-center justify-content-between rounded-3 shadow-sm mb-4`}
              role="alert"
            >
              <span>
                <i
                  className={`bi ${
                    toast.tone === 'success' ? 'bi-check-circle-fill' : 'bi-exclamation-octagon-fill'
                  } me-2`}
                />
                {toast.msg}
              </span>
              <button
                type="button"
                className="btn-close"
                aria-label="Close alert"
                onClick={() => setToast(null)}
              />
            </div>
          )}

          {portfolio.meta.dataSource !== 'supabase' && (
            <div className="alert alert-light border border-info rounded-4 d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4 small shadow-sm">
              <div>
                <i className="bi bi-database-exclamation text-info me-2" />
                <strong>Local Sync Active:</strong> Your edits and uploaded photo save immediately
                locally. Run <code>supabase/fix-grants.sql</code> in Supabase SQL Editor to also
                sync tables directly to cloud PostgreSQL.
              </div>
              <button
                type="button"
                className="btn btn-sm btn-outline-info"
                onClick={() => setActiveTab('deploy')}
              >
                Setup Guide
              </button>
            </div>
          )}

          {activeTab === 'overview' && (
            <div className="vstack gap-4">
              {/* Executive Midnight Welcome Banner */}
              <div className="admin-hero-banner rounded-4 p-4 p-sm-5 d-flex flex-wrap align-items-center justify-content-between gap-4">
                <div>
                  <div className="font-monospace small text-uppercase mb-1" style={{ color: '#a78bfa', letterSpacing: '0.18em' }}>
                    Ayuob Adan Abdi · CMS Command Center
                  </div>
                  <h1 className="h3 fw-bold text-white mb-1">
                    Welcome back, {portfolio.profile.full_name}
                  </h1>
                  <p className="small mb-0" style={{ color: 'rgba(238,240,244,0.72)' }}>
                    Upload your portrait photo, publish AI &amp; software projects, update your
                    JETIR paper, and read messages from visitors.
                  </p>
                </div>
                <a
                  href="/"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-info px-4 py-2"
                >
                  Open Live Portfolio <i className="bi bi-arrow-up-right ms-1" />
                </a>
              </div>

              {/* Dedicated One-Click Photo Upload Studio right on Overview */}
              <PhotoUploadStudio
                profile={portfolio.profile}
                onProfileUpdated={(updated) => setPortfolio((p) => ({ ...p, profile: updated }))}
                notify={notify}
              />

              {/* KPI Grid */}
              <div className="row g-3">
                {[
                  {
                    label: 'Total Projects',
                    value: portfolio.projects.length,
                    sub: `${portfolio.projects.filter((p) => p.featured).length} featured`,
                    icon: 'bi-kanban',
                    tab: 'projects' as TabKey,
                  },
                  {
                    label: 'Publications',
                    value: portfolio.publications.length,
                    sub: 'Academic papers',
                    icon: 'bi-journal-richtext',
                    tab: 'publications' as TabKey,
                  },
                  {
                    label: 'Experience Roles',
                    value: portfolio.experiences.length,
                    sub: `${portfolio.achievements.length} achievements`,
                    icon: 'bi-briefcase',
                    tab: 'experience' as TabKey,
                  },
                  {
                    label: 'Unread Messages',
                    value: unreadCount,
                    sub: `${messages.length} total inquiries`,
                    icon: 'bi-envelope-exclamation',
                    tab: 'messages' as TabKey,
                  },
                ].map((kpi) => (
                  <div key={kpi.label} className="col-sm-6 col-xl-3">
                    <div
                      role="button"
                      onClick={() => setActiveTab(kpi.tab)}
                      className="card admin-kpi-card rounded-4 p-4 h-100"
                    >
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="small font-monospace text-secondary">{kpi.label}</span>
                        <i className={`bi ${kpi.icon} fs-5 text-info`} />
                      </div>
                      <div className="display-6 fw-bold text-black">{kpi.value}</div>
                      <div className="small text-secondary mt-1">{kpi.sub}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Actions + Recent Messages */}
              <div className="row g-4">
                <div className="col-lg-6">
                  <div className="card rounded-4 p-4 h-100">
                    <h2 className="h6 fw-bold mb-3">
                      <i className="bi bi-lightning-charge text-info me-2" /> Quick Management
                      Actions
                    </h2>
                    <div className="d-grid gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveTab('cv')}
                        className="btn btn-outline-info text-start"
                      >
                        <i className="bi bi-file-earmark-pdf me-2" /> Upload or Update My CV / Resume PDF
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('projects')}
                        className="btn btn-outline-light text-start"
                      >
                        <i className="bi bi-plus-circle me-2" /> Add or Update AI / Software Projects
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('publications')}
                        className="btn btn-outline-light text-start"
                      >
                        <i className="bi bi-link-45deg me-2" /> Add Official JETIR Paper DOI &amp; URL
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('profile')}
                        className="btn btn-outline-light text-start"
                      >
                        <i className="bi bi-person-lines-fill me-2" /> Edit Biography, LinkedIn, X &amp; CV PDF
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('venture')}
                        className="btn btn-outline-light text-start"
                      >
                        <i className="bi bi-building me-2" /> Update JSOM TECH Services &amp; Vision
                      </button>
                    </div>
                  </div>
                </div>

                <div className="col-lg-6">
                  <div className="card rounded-4 p-4 h-100">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h2 className="h6 fw-bold mb-0">
                        <i className="bi bi-inbox text-info me-2" /> Latest Contact Inquiries
                      </h2>
                      <button
                        type="button"
                        onClick={() => setActiveTab('messages')}
                        className="btn btn-sm btn-link text-info text-decoration-none p-0 fw-semibold"
                      >
                        View all →
                      </button>
                    </div>
                    {messages.length === 0 ? (
                      <p className="small text-secondary mb-0">No messages received yet.</p>
                    ) : (
                      <div className="vstack gap-2">
                        {messages.slice(0, 3).map((m) => (
                          <div
                            key={m.id}
                            className="p-3 rounded-3 border"
                            style={{ backgroundColor: '#eef0f4' }}
                          >
                            <div className="d-flex justify-content-between align-items-center">
                              <strong className="small text-black">{m.sender_name}</strong>
                              {!m.is_read && <span className="badge text-bg-info">New</span>}
                            </div>
                            <div className="small text-info fw-medium">{m.subject}</div>
                            <div className="small text-secondary text-truncate">{m.message}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="vstack gap-4">
              <PhotoUploadStudio
                profile={portfolio.profile}
                onProfileUpdated={(updated) => setPortfolio((p) => ({ ...p, profile: updated }))}
                notify={notify}
              />
              <ProfileEditor
                profile={portfolio.profile}
                onSaved={(updated) => setPortfolio((p) => ({ ...p, profile: updated }))}
                notify={notify}
              />
            </div>
          )}

          {activeTab === 'cv' && (
            <CvUploadStudio
              profile={portfolio.profile}
              onProfileUpdated={(updated) => setPortfolio((p) => ({ ...p, profile: updated }))}
              notify={notify}
            />
          )}

          {activeTab === 'projects' && (
            <ProjectsManager
              items={portfolio.projects}
              onRefresh={refreshPortfolio}
              notify={notify}
            />
          )}

          {activeTab === 'experience' && (
            <ExperienceManager
              items={portfolio.experiences}
              onRefresh={refreshPortfolio}
              notify={notify}
            />
          )}

          {activeTab === 'education' && (
            <EducationManager
              items={portfolio.education}
              onRefresh={refreshPortfolio}
              notify={notify}
            />
          )}

          {activeTab === 'publications' && (
            <PublicationsManager
              items={portfolio.publications}
              onRefresh={refreshPortfolio}
              notify={notify}
            />
          )}

          {activeTab === 'achievements' && (
            <AchievementsManager
              items={portfolio.achievements}
              onRefresh={refreshPortfolio}
              notify={notify}
            />
          )}

          {activeTab === 'skills' && (
            <SkillsManager items={portfolio.skills} onRefresh={refreshPortfolio} notify={notify} />
          )}

          {activeTab === 'research' && (
            <ResearchManager
              items={portfolio.research_interests}
              onRefresh={refreshPortfolio}
              notify={notify}
            />
          )}

          {activeTab === 'venture' && (
            <VentureEditor
              venture={portfolio.venture}
              onSaved={(updated) => setPortfolio((p) => ({ ...p, venture: updated }))}
              notify={notify}
            />
          )}

          {activeTab === 'messages' && (
            <MessagesInbox messages={messages} onRefresh={refreshMessages} notify={notify} />
          )}

          {activeTab === 'deploy' && (
            <DeploymentSettingsPanel dataSource={portfolio.meta.dataSource} />
          )}
        </main>
      </div>
    </div>
  );
};
