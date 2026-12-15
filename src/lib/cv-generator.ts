import type { PortfolioPayload } from '@/types/portfolio';

function esc(value: string | number | undefined | null): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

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
    venture,
  } = data;

  const links = [
    profile.personal_email ? `Email: ${esc(profile.personal_email)}` : '',
    profile.company_email ? `JSOM TECH: ${esc(profile.company_email)}` : '',
    profile.github_url ? `GitHub: ${esc(profile.github_url.replace(/^https?:\/\//, ''))}` : '',
    profile.huggingface_url
      ? `Hugging Face: ${esc(profile.huggingface_url.replace(/^https?:\/\//, ''))}`
      : '',
    profile.company_url ? `Web: ${esc(profile.company_url.replace(/^https?:\/\//, ''))}` : '',
    profile.linkedin_url
      ? `LinkedIn: ${esc(profile.linkedin_url.replace(/^https?:\/\//, ''))}`
      : '',
  ].filter(Boolean);

  const eduHtml = education
    .map(
      (e) => `
      <div class="entry">
        <div class="entry-head">
          <strong>${esc(e.institution)}</strong>
          <span class="meta">${esc(e.period)}</span>
        </div>
        <div class="sub">${esc(e.degree)}${e.faculty ? ` &mdash; ${esc(e.faculty)}` : ''} (${esc(e.location)})</div>
        ${e.coursework.length ? `<div class="detail"><b>Coursework:</b> ${esc(e.coursework.join(', '))}</div>` : ''}
        ${e.learning_interests.length ? `<div class="detail"><b>Focus Areas:</b> ${esc(e.learning_interests.join(', '))}</div>` : ''}
      </div>`
    )
    .join('');

  const expHtml = experiences
    .map(
      (ex) => `
      <div class="entry">
        <div class="entry-head">
          <strong>${esc(ex.role)} &mdash; ${esc(ex.organization)}</strong>
          <span class="meta">${esc(ex.period)} | ${esc(ex.location)}</span>
        </div>
        <div class="detail">${esc(ex.description)}</div>
        ${
          ex.highlights.length
            ? `<ul>${ex.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>`
            : ''
        }
      </div>`
    )
    .join('');

  const projHtml = projects
    .map(
      (p) => `
      <div class="entry">
        <div class="entry-head">
          <strong>${esc(p.title)}</strong>
          <span class="meta">${esc(p.status)} | ${esc(p.category)}</span>
        </div>
        <div class="detail">${esc(p.summary)}</div>
        ${p.impact ? `<div class="detail"><b>Impact:</b> ${esc(p.impact)}</div>` : ''}
        ${p.technologies.length ? `<div class="detail"><b>Technologies:</b> ${esc(p.technologies.join(', '))}</div>` : ''}
        ${
          [p.github_url, p.huggingface_url, p.dataset_url, p.live_url].filter(Boolean).length
            ? `<div class="detail"><b>Links:</b> ${[
                p.github_url,
                p.huggingface_url,
                p.dataset_url,
                p.live_url,
              ]
                .filter(Boolean)
                .map((u) => esc(u))
                .join(' | ')}</div>`
            : ''
        }
      </div>`
    )
    .join('');

  const pubHtml = publications
    .map(
      (pub) => `
      <div class="entry">
        <div class="entry-head">
          <strong>${esc(pub.title)}</strong>
          <span class="meta">${esc(pub.status)} &middot; ${esc(pub.published_date)}</span>
        </div>
        <div class="sub">${esc(pub.venue)} &mdash; Authors: ${esc(pub.authors)}${pub.doi ? ` | DOI: ${esc(pub.doi)}` : ''}</div>
        <div class="detail">${esc(pub.abstract)}</div>
      </div>`
    )
    .join('');

  const achHtml = achievements
    .map(
      (a) => `
      <li>
        <strong>${esc(a.title)}</strong> (${esc(a.badge)}, ${esc(a.date_label)} &mdash; ${esc(a.location)}):
        ${esc(a.description)}${a.note ? ` [${esc(a.note)}]` : ''}
      </li>`
    )
    .join('');

  const skillsHtml = skills
    .map(
      (s) => `
      <tr>
        <td class="skill-cat"><strong>${esc(s.category)}</strong></td>
        <td class="skill-val">${esc(s.skills.join(', '))}</td>
      </tr>`
    )
    .join('');

  const researchHtml = research_interests
    .map((r) => `<li><strong>${esc(r.title)}</strong> (${esc(r.domain)}): ${esc(r.description)}</li>`)
    .join('');

  return `<html xmlns:o="urn:schemas-microsoft-com:office:office"
xmlns:w="urn:schemas-microsoft-com:office:word"
xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="utf-8" />
  <title>${esc(profile.full_name)} — Curriculum Vitae</title>
  <style>
    @page { size: A4; margin: 1.6cm 1.8cm; }
    body {
      font-family: Calibri, "Segoe UI", Arial, sans-serif;
      color: #130c2d;
      font-size: 10.5pt;
      line-height: 1.45;
    }
    .header {
      border-bottom: 2.5pt solid #6027ff;
      padding-bottom: 10pt;
      margin-bottom: 14pt;
    }
    h1 {
      font-size: 22pt;
      margin: 0 0 3pt 0;
      color: #000000;
      letter-spacing: -0.3pt;
    }
    .headline {
      font-size: 11pt;
      font-weight: 600;
      color: #6027ff;
      margin: 0 0 5pt 0;
    }
    .contact {
      font-size: 9pt;
      color: #3f3b56;
    }
    h2 {
      font-size: 11.5pt;
      text-transform: uppercase;
      letter-spacing: 0.8pt;
      color: #6027ff;
      border-bottom: 1pt solid #d8d4eb;
      padding-bottom: 3pt;
      margin: 14pt 0 7pt 0;
    }
    .entry {
      margin-bottom: 8pt;
    }
    .entry-head {
      font-size: 10.5pt;
      color: #000000;
    }
    .meta {
      color: #5b5675;
      font-size: 9pt;
      margin-left: 6pt;
    }
    .sub {
      font-size: 9.5pt;
      color: #3f3b56;
      font-style: italic;
      margin-top: 1pt;
    }
    .detail {
      font-size: 9.8pt;
      margin-top: 2pt;
      color: #1f1b38;
    }
    ul {
      margin: 3pt 0 6pt 16pt;
      padding: 0;
    }
    li {
      margin-bottom: 2.5pt;
      font-size: 9.8pt;
    }
    table.skills {
      width: 100%;
      border-collapse: collapse;
      margin-top: 4pt;
    }
    table.skills td {
      padding: 4pt 6pt;
      border-bottom: 0.5pt solid #e5e3f0;
      vertical-align: top;
      font-size: 9.6pt;
    }
    td.skill-cat {
      width: 28%;
      color: #130c2d;
    }
    .footer-note {
      margin-top: 16pt;
      padding-top: 8pt;
      border-top: 0.5pt solid #d8d4eb;
      font-size: 8.5pt;
      color: #6b6782;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>${esc(profile.full_name)}</h1>
    <div class="headline">${esc(profile.headline)}</div>
    <div class="contact">
      ${esc(profile.current_location)} (${esc(profile.country)}) &bull;
      Languages: ${esc(profile.primary_language)} (Native), English (${esc(profile.english_proficiency)})<br/>
      ${links.join(' &nbsp;|&nbsp; ')}
    </div>
  </div>

  <h2>Professional Summary</h2>
  <div class="detail">${esc(profile.short_bio)}</div>
  <div class="detail"><b>Career Vision:</b> ${esc(profile.career_vision)}</div>

  <h2>Education</h2>
  ${eduHtml}

  <h2>Experience &amp; Leadership</h2>
  ${expHtml}

  <h2>Selected AI, Research &amp; Software Projects (${projects.length})</h2>
  ${projHtml}

  <h2>Academic Publications</h2>
  ${pubHtml}

  <h2>Achievements, Conferences &amp; Recognition</h2>
  <ul>${achHtml}</ul>

  <h2>Technical Skills Inventory</h2>
  <table class="skills">${skillsHtml}</table>

  <h2>Research Interests</h2>
  <ul>${researchHtml}</ul>

  <h2>Entrepreneurship &amp; Community Impact (${esc(venture.name)})</h2>
  <div class="detail"><b>${esc(venture.name)}</b> (${esc(venture.role)}, Founded ${esc(venture.founded)} &mdash; "${esc(venture.slogan)}"): ${esc(venture.summary)}</div>
  <ul>${venture.community_impact.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>

  <div class="footer-note">
    Auto-generated live Curriculum Vitae for ${esc(profile.full_name)} &bull; Updated ${esc(new Date().toISOString().slice(0, 10))}
  </div>
</body>
</html>`;
}

export function buildLiveCvCsv(data: PortfolioPayload): string {
  const rows: string[][] = [['Section', 'Title', 'Organization / Category', 'Status / Period', 'Details', 'Technologies / Links']];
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
