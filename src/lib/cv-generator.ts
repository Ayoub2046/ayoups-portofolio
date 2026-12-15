import type { PortfolioPayload } from '@/types/portfolio';

function esc(value: string | number | undefined | null): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function clip(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const slice = clean.slice(0, maxLen);
  const lastSpace = slice.lastIndexOf(' ');
  const cut = lastSpace > maxLen * 0.55 ? slice.slice(0, lastSpace) : slice;
  return `${cut.replace(/[,;:\-–—.]+$/, '').trim()}...`;
}

/**
 * Generates a strict 1-Page Executive A4 Microsoft Word (.doc) Curriculum Vitae
 * auto-synced live with the portfolio database.
 */
export function buildLiveCvWordHtml(data: PortfolioPayload): string {
  const {
    profile,
    education,
    experiences,
    projects,
    publications,
    achievements,
    skills,
    research_interests,
  } = data;

  const softwareAndAiProjects = projects.filter((p) => !/published research/i.test(p.status));
  const featuredProjects = softwareAndAiProjects.filter((p) => p.featured);
  const topProjects = (
    featuredProjects.length > 0 ? featuredProjects : softwareAndAiProjects
  ).slice(0, 4);

  const topExperiences = experiences.slice(0, 3);
  const topAchievements = achievements.slice(0, 3);
  const topPub = publications[0];

  const links = [
    profile.personal_email ? esc(profile.personal_email) : '',
    profile.github_url ? esc(profile.github_url.replace(/^https?:\/\//, '')) : '',
    profile.huggingface_url ? esc(profile.huggingface_url.replace(/^https?:\/\//, '')) : '',
    profile.company_url ? esc(profile.company_url.replace(/^https?:\/\//, '')) : '',
    profile.company_email ? esc(profile.company_email) : '',
  ].filter(Boolean);

  const eduHtml = education
    .slice(0, 2)
    .map(
      (e) => `
      <div class="entry">
        <div class="row"><strong>${esc(e.institution)}</strong> &mdash; ${esc(e.degree)} <span class="meta">(${esc(e.period)})</span></div>
        ${
          e.faculty || e.coursework.length
            ? `<div class="sub">${esc(e.faculty || '')}${e.faculty && e.coursework.length ? ' &middot; ' : ''}${
                e.coursework.length ? `<b>Coursework:</b> ${esc(e.coursework.join(', '))}` : ''
              }</div>`
            : ''
        }
      </div>`
    )
    .join('');

  const expHtml = topExperiences
    .map(
      (ex, idx) => `
      <div class="entry">
        <div class="row"><strong>${esc(ex.role)} &mdash; ${esc(ex.organization)}</strong> <span class="meta">(${esc(ex.period)} &middot; ${esc(ex.location)})</span></div>
        <ul>
          <li>${esc(clip(ex.description, 195))}</li>
          ${idx === 0 && ex.highlights[0] ? `<li>${esc(clip(ex.highlights[0], 160))}</li>` : ''}
        </ul>
      </div>`
    )
    .join('');

  const projHtml = topProjects
    .map((p) => {
      const link = p.huggingface_url || p.github_url || p.live_url || '';
      return `
      <div class="entry">
        <div class="row"><strong>${esc(p.title)}</strong> <span class="pill">${esc(p.status)}</span>${
          link ? ` <span class="meta">&middot; ${esc(link.replace(/^https?:\/\//, ''))}</span>` : ''
        }</div>
        <ul>
          <li>${esc(clip(p.summary, 240))}${p.technologies.length ? ` (${esc(p.technologies.slice(0, 6).join(', '))})` : ''}</li>
        </ul>
      </div>`;
    })
    .join('');

  const progWebSkills: string[] = [];
  const aiNlpSkills: string[] = [];
  const cloudDesignSkills: string[] = [];

  for (const s of skills) {
    const cat = s.category.toLowerCase();
    if (/program|front|back|web|software/.test(cat)) {
      progWebSkills.push(...s.skills);
    } else if (/\bai\b|\bml\b|\bnlp\b|machine|deep learning|speech|tool|data science|analytics/.test(cat)) {
      aiNlpSkills.push(...s.skills);
    } else {
      cloudDesignSkills.push(...s.skills);
    }
  }

  const skillRows = [
    { label: 'Programming & Web', items: [...new Set(progWebSkills)] },
    { label: 'AI / ML, NLP & Data', items: [...new Set(aiNlpSkills)] },
    { label: 'Databases, Cloud & Design', items: [...new Set(cloudDesignSkills)] },
  ]
    .filter((g) => g.items.length > 0)
    .map((g) => `<div class="skill-line"><strong>${esc(g.label)}:</strong> ${esc(g.items.join(', '))}</div>`)
    .join('');

  return `<html xmlns:o="urn:schemas-microsoft-com:office:office"
xmlns:w="urn:schemas-microsoft-com:office:word"
xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="utf-8" />
  <title>${esc(profile.full_name)} — 1-Page Curriculum Vitae</title>
  <style>
    @page { size: A4 portrait; margin: 1.0cm 1.2cm; }
    body {
      font-family: Calibri, "Segoe UI", Arial, sans-serif;
      color: #161326;
      font-size: 8.6pt;
      line-height: 1.32;
      margin: 0;
    }
    .header {
      border-top: 3pt solid #6027ff;
      border-bottom: 1.2pt solid #130c2d;
      padding: 6pt 0 5pt 0;
      margin-bottom: 7pt;
    }
    h1 {
      font-size: 18pt;
      margin: 0;
      color: #0b071a;
      text-transform: uppercase;
      letter-spacing: -0.2pt;
    }
    .role {
      font-size: 9pt;
      font-weight: 600;
      color: #2f2852;
      margin: 2pt 0 3pt 0;
    }
    .contact {
      font-size: 8pt;
      color: #3f3a59;
    }
    h2 {
      font-size: 8.8pt;
      text-transform: uppercase;
      letter-spacing: 0.7pt;
      color: #6027ff;
      border-bottom: 0.75pt solid #ddd8f2;
      padding-bottom: 1.5pt;
      margin: 7pt 0 4pt 0;
    }
    .entry { margin-bottom: 4pt; }
    .row { font-size: 8.6pt; color: #0b071a; }
    .meta { color: #5b547a; font-size: 8pt; }
    .sub { font-size: 8pt; color: #463f66; margin-top: 1pt; }
    .pill {
      font-size: 7pt;
      font-weight: 700;
      text-transform: uppercase;
      color: #6027ff;
      background: #f1ecff;
      padding: 0.5pt 3.5pt;
    }
    ul { margin: 1.5pt 0 2pt 13pt; padding: 0; }
    li { font-size: 8.1pt; margin-bottom: 1.2pt; }
    table.two-col { width: 100%; border-collapse: collapse; margin-top: 4pt; }
    table.two-col td { width: 50%; vertical-align: top; padding-right: 8pt; }
    table.two-col td:last-child { padding-right: 0; padding-left: 8pt; }
    .skill-line { font-size: 8.1pt; margin-bottom: 1.8pt; }
  </style>
</head>
<body>
  <div class="header">
    <h1>${esc(profile.full_name)}</h1>
    <div class="role">${esc(profile.headline)} &mdash; ${esc(profile.current_location)} (${esc(profile.primary_language)} Native, English ${esc(profile.english_proficiency)})</div>
    <div class="contact">${links.join(' &nbsp;|&nbsp; ')}</div>
  </div>

  <h2>Profile Summary</h2>
  <div class="sub" style="color:#221d3a;font-size:8.3pt;">${esc(clip(profile.short_bio, 420))}</div>

  <h2>Education</h2>
  ${eduHtml}

  <h2>Experience &amp; Leadership</h2>
  ${expHtml}

  <h2>Selected AI, Research &amp; Software Projects</h2>
  ${projHtml}

  <table class="two-col">
    <tr>
      <td>
        <h2>Academic Publication</h2>
        ${
          topPub
            ? `<div class="row"><strong>&ldquo;${esc(topPub.title)}&rdquo;</strong></div>
               <div class="sub"><b>${esc(topPub.venue)}</b> &middot; ${esc(topPub.status)} ${esc(topPub.published_date)}</div>
               <div class="sub" style="color:#221d3a;margin-top:2pt;">${esc(clip(topPub.abstract, 300))}</div>`
            : ''
        }
      </td>
      <td>
        <h2>Honors &amp; Conferences</h2>
        <ul>
          ${topAchievements
            .map(
              (a) =>
                `<li><strong>${esc(a.title)} (${esc(a.badge)}):</strong> ${esc(clip(a.description, 175))}</li>`
            )
            .join('')}
        </ul>
      </td>
    </tr>
  </table>

  <h2>Technical Skills &amp; Research Interests</h2>
  ${skillRows}
  <div class="skill-line"><strong>Research Interests:</strong> ${esc(research_interests.map((r) => r.title).join(', '))}</div>
</body>
</html>`;
}

export function buildLiveCvCsv(data: PortfolioPayload): string {
  const rows: string[][] = [
    ['Section', 'Title', 'Organization / Category', 'Status / Period', 'Details', 'Technologies / Links'],
  ];
  const cell = (v: string) => `"${String(v || '').replace(/"/g, '""')}"`;

  rows.push([
    'Profile',
    data.profile.full_name,
    data.profile.headline,
    data.profile.current_location,
    data.profile.short_bio,
    [data.profile.personal_email, data.profile.github_url, data.profile.huggingface_url].filter(Boolean).join(' | '),
  ]);

  for (const e of data.education) {
    rows.push(['Education', e.degree, e.institution, e.period, e.faculty || '', e.coursework.join(', ')]);
  }
  for (const ex of data.experiences) {
    rows.push(['Experience', ex.role, ex.organization, ex.period, ex.description, ex.highlights.join(' ; ')]);
  }
  for (const p of data.projects) {
    rows.push([
      'Project',
      p.title,
      p.category,
      p.status,
      p.summary,
      [...p.technologies, p.github_url, p.huggingface_url, p.live_url].filter(Boolean).join(' | '),
    ]);
  }
  for (const pub of data.publications) {
    rows.push(['Publication', pub.title, pub.venue, `${pub.status} (${pub.published_date})`, pub.abstract, pub.doi || pub.publication_url || '']);
  }
  for (const a of data.achievements) {
    rows.push(['Achievement', a.title, a.location, `${a.badge} · ${a.date_label}`, a.description, a.note || '']);
  }
  for (const s of data.skills) {
    rows.push(['Skills', s.category, 'Technical Inventory', '', s.focus_note || '', s.skills.join(', ')]);
  }

  return rows.map((r) => r.map(cell).join(',')).join('\r\n');
}
