import fs from 'node:fs';
import path from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import App from '../src/App';
import {
  ABOUT,
  CONCEPT_PAPER,
  CONFERENCE_PAPERS,
  CREDENTIALS_LIST,
  DIGITAL_TOOLS,
  EARLIER_SOFTWARE,
  EDUCATION,
  EXPERIENCE,
  FLAGSHIP_PROJECTS,
  FUNDED_GRANTS,
  JOURNAL_ARTICLES,
  KEY_METRICS,
  LEADERSHIP_VENTURES,
  LICENCES_AND_AWARDS,
  PEER_REVIEW_JOURNALS,
  PROFESSIONAL_TRAINING,
  REFERENCES,
  SITE,
  SKILL_GROUPS,
  TEACHING_MODULES,
} from '../src/data/profile';

function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildStandaloneShell(options: {
  title: string;
  description: string;
  canonical: string;
  bodyHtml: string;
  jsonLd: Record<string, unknown>;
}): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(options.title)}</title>
    <meta name="description" content="${escapeHtml(options.description)}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
    <meta name="theme-color" content="#0F1C2E" />
    <meta name="geo.region" content="OM-MA" />
    <meta name="geo.placename" content="Muscat, Oman" />
    <link rel="canonical" href="${escapeHtml(options.canonical)}" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="alternate" type="text/plain" href="${SITE.canonicalUrl}llms.txt" title="LLM Summary" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="en_GB" />
    <meta property="og:site_name" content="${escapeHtml(SITE.name)}" />
    <meta property="og:title" content="${escapeHtml(options.title)}" />
    <meta property="og:description" content="${escapeHtml(options.description)}" />
    <meta property="og:url" content="${escapeHtml(options.canonical)}" />
    <meta property="og:image" content="${SITE.canonicalUrl}og-image.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(options.title)}" />
    <meta name="twitter:description" content="${escapeHtml(options.description)}" />
    <meta name="twitter:image" content="${SITE.canonicalUrl}og-image.jpg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Source+Sans+3:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <script type="application/ld+json">${JSON.stringify(options.jsonLd)}</script>
    <style>
      *, *::before, *::after { box-sizing: border-box; }
      body { margin: 0; font-family: "Source Sans 3", "Gill Sans", Arial, sans-serif; line-height: 1.65; color: #16212F; background: #FFFFFF; }
      h1, h2 { font-family: "Libre Baskerville", "Times New Roman", Times, Georgia, serif; }
      a { color: #145E66; }
      header { background: #0F1C2E; color: #FFFFFF; border-bottom: 1px solid rgba(255,255,255,0.12); }
      header a { color: #DCE5EE; text-decoration: none; }
      header a:hover { color: #FFFFFF; text-decoration: underline; }
      .wrap { max-width: 960px; margin: 0 auto; padding: 0 24px; }
      .nav-row { display: flex; align-items: center; justify-content: space-between; gap: 16px; height: 64px; flex-wrap: wrap; }
      .brand { font-family: "Libre Baskerville", Georgia, serif; font-weight: 700; color: #FFFFFF; }
      .nav-links { display: flex; gap: 20px; font-size: 14px; }
      main { padding: 48px 0 72px; }
      .kicker { font-size: 12px; font-weight: 600; letter-spacing: 0.06em; color: #145E66; margin: 0 0 8px; }
      h1 { font-size: clamp(1.9rem, 3.5vw, 2.5rem); margin: 0 0 12px; line-height: 1.2; }
      .lead { color: #4A5A6A; margin: 0 0 32px; max-width: 68ch; }
      .card { border: 1px solid #DCE2E8; border-radius: 6px; padding: 24px; margin-bottom: 20px; background: #FBFDFE; }
      .card h2 { font-size: 1.2rem; margin: 0 0 6px; }
      .meta { font-size: 13px; color: #4A5A6A; margin: 0 0 14px; }
      dl { margin: 0; }
      dt { font-size: 12px; font-weight: 700; color: #16212F; margin-top: 10px; }
      dd { margin: 2px 0 0; color: #2D3C4B; }
      ol { padding-left: 24px; }
      ol li { padding: 10px 0; border-bottom: 1px solid #E8EDF2; }
      footer { background: #0B1522; color: #A8B9CA; padding: 28px 0; font-size: 13px; }
      footer a { color: #DCE5EE; }
    </style>
  </head>
  <body>
    <header>
      <div class="wrap nav-row">
        <a href="/" class="brand">${escapeHtml(SITE.brandMark)}</a>
        <nav class="nav-links" aria-label="Site navigation">
          <a href="/">Full Profile</a>
          <a href="/projects/">Projects</a>
          <a href="/publications/">Publications</a>
          <a href="/#contact">Contact</a>
        </nav>
      </div>
    </header>
    <main class="wrap">
      ${options.bodyHtml}
    </main>
    <footer>
      <div class="wrap">
        <p>${escapeHtml(SITE.name)} · Muscat, Oman · <a href="mailto:${escapeHtml(SITE.email)}">${escapeHtml(SITE.email)}</a> · <a href="/llms.txt">llms.txt</a> · <a href="/sitemap.xml">Sitemap</a></p>
      </div>
    </footer>
  </body>
</html>`;
}

function buildLlmsFullText(): string {
  const lines: string[] = [];
  lines.push(`# ${SITE.name} — Complete Factual Profile (llms-full.txt)`);
  lines.push(`Canonical URL: ${SITE.canonicalUrl}`);
  lines.push(`Last updated: ${SITE.lastUpdated}`);
  lines.push(`Location: Muscat, Oman`);
  lines.push(`Email: ${SITE.email}`);
  lines.push(`Telephone: ${SITE.phoneDisplay}`);
  lines.push(`LinkedIn: ${SITE.linkedInUrl}`);
  if (SITE.googleScholarUrl) lines.push(`Google Scholar: ${SITE.googleScholarUrl}`);
  lines.push(`Alternate names: Akbar Karimi, Iraj Karimi`);
  lines.push(`Birthplace: Shiraz, Iran | Home location: Al Hail, Muscat, Oman`);
  lines.push('');

  lines.push('## About');
  lines.push(ABOUT.opening);
  lines.push('');
  lines.push(`Research & Education: ${ABOUT.research}`);
  lines.push('');
  lines.push(`Engineering & Management: ${ABOUT.practice}`);
  lines.push('');
  lines.push(`Background & Geographic Roots: ${ABOUT.background}`);
  lines.push('');

  lines.push('## Key Metrics');
  for (const m of KEY_METRICS) {
    lines.push(`- ${m.value} ${m.label}${m.note ? ` (${m.note})` : ''}`);
  }
  lines.push('');

  lines.push('## Credentials Summary');
  for (const c of CREDENTIALS_LIST) {
    lines.push(`- ${c}`);
  }
  lines.push('');

  lines.push('## Leadership & Ventures');
  for (const v of LEADERSHIP_VENTURES) {
    lines.push(`- ${v.name} — ${v.role}${v.badge ? ` (${v.badge})` : ''}${v.url ? ` — ${v.url}` : ''}`);
    if (v.description) lines.push(`  ${v.description}`);
    if (v.highlights) {
      for (const h of v.highlights) lines.push(`  - ${h.label}: ${h.text}`);
    }
  }
  lines.push('');

  lines.push('## Experience Timeline');
  for (const e of EXPERIENCE) {
    lines.push(`- ${e.period}: ${e.title}, ${e.organization} (${e.location})`);
    for (const d of e.details) lines.push(`  - ${d}`);
  }
  lines.push('');

  lines.push('## Flagship Projects');
  for (const p of FLAGSHIP_PROJECTS) {
    lines.push(`### ${p.title}`);
    lines.push(`Context: ${p.context} | Disciplines: ${p.tags.join(', ')}${p.tools ? ` | Tools: ${p.tools}` : ''}`);
    lines.push(`Challenge: ${p.challenge}`);
    lines.push(`Approach: ${p.approach}`);
    lines.push(`Outcome: ${p.outcome}`);
    lines.push('');
  }

  lines.push('## Digital Tools & Apps');
  for (const t of DIGITAL_TOOLS) {
    lines.push(`- ${t.name} (${t.category})${t.url ? `: ${t.url}` : ''} — ${t.description}`);
  }
  lines.push('Earlier research software:');
  for (const s of EARLIER_SOFTWARE) {
    lines.push(`- ${s.name}: ${s.description}`);
  }
  lines.push('');

  lines.push('## Funded Research Grants');
  for (const g of FUNDED_GRANTS) {
    lines.push(`- ${g.period} | ${g.role} | ${g.title} | ${g.funder}${g.reference ? ` | Ref: ${g.reference}` : ''}`);
  }
  lines.push('');

  lines.push('## Concept Paper');
  lines.push(`- ${CONCEPT_PAPER.title}: ${CONCEPT_PAPER.subtitle}`);
  lines.push(`  Author: ${CONCEPT_PAPER.author} | DOI: ${CONCEPT_PAPER.doiUrl}`);
  lines.push(`  ${CONCEPT_PAPER.note}`);
  lines.push('');

  lines.push('## Teaching & Training');
  for (const t of TEACHING_MODULES) {
    lines.push(`- ${t.module}: ${t.notes}`);
  }
  lines.push('Professional training delivered:');
  for (const tr of PROFESSIONAL_TRAINING) {
    lines.push(`- ${tr.year}: ${tr.course} (${tr.client})`);
  }
  lines.push('');

  lines.push('## Journal Articles (27)');
  for (const j of JOURNAL_ARTICLES) {
    lines.push(`${j.number}. ${j.citation}`);
  }
  lines.push('');

  lines.push('## Conference Papers (15)');
  for (const c of CONFERENCE_PAPERS) {
    lines.push(`${c.number}. ${c.citation}`);
  }
  lines.push('');

  lines.push('## Skills & Platforms');
  for (const sk of SKILL_GROUPS) {
    lines.push(`- ${sk.category}: ${sk.items}${sk.note ? ` — ${sk.note}` : ''}`);
  }
  lines.push('');

  lines.push('## Education');
  for (const ed of EDUCATION) {
    lines.push(`- ${ed.year}: ${ed.degree}, ${ed.institution}${ed.note ? ` (${ed.note})` : ''}`);
  }
  lines.push('');

  lines.push('## Professional Standing & Award');
  for (const la of LICENCES_AND_AWARDS) {
    lines.push(`- ${la.title}: ${la.detail}`);
  }
  lines.push(`Peer reviewer (9 journals): ${PEER_REVIEW_JOURNALS.join(', ')}`);
  lines.push('');

  lines.push('## References (Contact details available on request)');
  for (const r of REFERENCES) {
    lines.push(`- ${r.name} — ${r.affiliation}`);
  }

  return lines.join('\n') + '\n';
}

const distDir = path.resolve(process.cwd(), 'dist');
const distIndexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(distIndexPath)) {
  throw new Error('dist/index.html not found. Run "vite build" before prerendering.');
}

// 1. Pre-render main SPA page into dist/index.html
const template = fs.readFileSync(distIndexPath, 'utf-8');
const renderedApp = renderToString(createElement(App));
const rootMarker = '<div id="root"></div>';

if (!template.includes(rootMarker)) {
  throw new Error('Expected empty <div id="root"></div> marker in dist/index.html.');
}

const outputHtml = template.replace(rootMarker, `<div id="root">${renderedApp}</div>`);
fs.writeFileSync(distIndexPath, outputHtml, 'utf-8');

// 2. Generate crawlable /projects/index.html
const projectsDir = path.join(distDir, 'projects');
fs.mkdirSync(projectsDir, { recursive: true });
const projectsBody = `
  <p class="kicker">Dr. Akbar Karimi · Engineering &amp; Research Portfolio</p>
  <h1>Flagship Projects</h1>
  <p class="lead">Nine selected dam-safety, flood and river engineering, urban drainage, water allocation, groundwater, and industrial advisory projects across Oman, Iran, Iraq, and Sudan.</p>
  ${FLAGSHIP_PROJECTS.map(
    (p) => `<article class="card">
      <p class="meta">${escapeHtml(p.context)} · ${escapeHtml(p.tags.join(' · '))}</p>
      <h2>${escapeHtml(p.title)}</h2>
      <dl>
        <dt>Challenge</dt><dd>${escapeHtml(p.challenge)}</dd>
        <dt>Approach</dt><dd>${escapeHtml(p.approach)}</dd>
        <dt>Outcome</dt><dd>${escapeHtml(p.outcome)}</dd>
        ${p.tools ? `<dt>Tools</dt><dd>${escapeHtml(p.tools)}</dd>` : ''}
      </dl>
    </article>`,
  ).join('\n  ')}
  <p><a href="/">Return to complete profile &rarr;</a></p>
`;
fs.writeFileSync(
  path.join(projectsDir, 'index.html'),
  buildStandaloneShell({
    title: 'Flagship Projects — Dr. Akbar Karimi',
    description:
      'Dam safety, flood modelling, urban drainage, groundwater, and multi-reservoir allocation projects delivered by Dr. Akbar Karimi.',
    canonical: `${SITE.canonicalUrl}projects/`,
    bodyHtml: projectsBody,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: SITE.name, item: SITE.canonicalUrl },
            { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE.canonicalUrl}projects/` },
          ],
        },
        {
          '@type': 'ItemList',
          name: 'Flagship Projects — Dr. Akbar Karimi',
          itemListElement: FLAGSHIP_PROJECTS.map((p, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: p.title,
            description: p.outcome,
          })),
        },
      ],
    },
  }),
  'utf-8',
);

// 3. Generate crawlable /publications/index.html
const publicationsDir = path.join(distDir, 'publications');
fs.mkdirSync(publicationsDir, { recursive: true });
const publicationsBody = `
  <p class="kicker">Dr. Akbar Karimi · Peer-Reviewed Record</p>
  <h1>Publications</h1>
  <p class="lead">27 peer-reviewed journal articles and 15 conference papers. Google Scholar metrics as of May 2026: <strong>524 citations</strong>, <strong>h-index 12</strong>, <strong>i10-index 13</strong>.</p>
  <article class="card">
    <p class="meta">Concept paper · Framework proposal</p>
    <h2>${escapeHtml(CONCEPT_PAPER.title)}</h2>
    <p>${escapeHtml(CONCEPT_PAPER.subtitle)}</p>
    <p>${escapeHtml(CONCEPT_PAPER.note)}</p>
    <p>DOI: <a href="${CONCEPT_PAPER.doiUrl}" rel="noopener noreferrer">${escapeHtml(CONCEPT_PAPER.doi)}</a></p>
  </article>
  <h2>Journal Articles (27)</h2>
  <ol>
    ${JOURNAL_ARTICLES.map((j) => `<li>${escapeHtml(j.citation)}</li>`).join('\n    ')}
  </ol>
  <h2>Conference Papers (15)</h2>
  <ol>
    ${CONFERENCE_PAPERS.map((c) => `<li>${escapeHtml(c.citation)}</li>`).join('\n    ')}
  </ol>
  <p style="margin-top:32px"><a href="/">Return to complete profile &rarr;</a></p>
`;
fs.writeFileSync(
  path.join(publicationsDir, 'index.html'),
  buildStandaloneShell({
    title: 'Publications — Dr. Akbar Karimi',
    description:
      'Complete list of 27 peer-reviewed journal articles, 15 conference papers, and concept paper DOI authored by Dr. Akbar Karimi.',
    canonical: `${SITE.canonicalUrl}publications/`,
    bodyHtml: publicationsBody,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: SITE.name, item: SITE.canonicalUrl },
            { '@type': 'ListItem', position: 2, name: 'Publications', item: `${SITE.canonicalUrl}publications/` },
          ],
        },
        {
          '@type': 'ScholarlyArticle',
          headline:
            'Hydro-economic optimisation of a novel multi-dam pumped-storage system for energy arbitrage and water-supply reliability in arid regions',
          author: { '@type': 'Person', name: SITE.name },
          datePublished: '2026',
          isPartOf: { '@type': 'Periodical', name: 'Energy Conversion and Management' },
          volumeNumber: '356',
          pagination: '121283',
        },
      ],
    },
  }),
  'utf-8',
);

// 4. Generate synchronized llms-full.txt for GEO crawlers
const llmsFull = buildLlmsFullText();
fs.writeFileSync(path.join(distDir, 'llms-full.txt'), llmsFull, 'utf-8');
fs.writeFileSync(path.resolve(process.cwd(), 'public', 'llms-full.txt'), llmsFull, 'utf-8');

console.log(
  `Pre-rendered: index.html (${(outputHtml.length / 1024).toFixed(1)} KB), /projects/, /publications/, and llms-full.txt (${(llmsFull.length / 1024).toFixed(1)} KB).`,
);
