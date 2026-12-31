# Dr. Akbar Karimi — Personal Website

Static pre-rendered personal website, academic CV, research profile, and executive portfolio built with React, Vite, Tailwind CSS, and TypeScript.

During `npm run build`, `scripts/prerender.ts` renders the full React tree into static HTML inside `dist/index.html`, ensuring every section, publication, grant, project, and credential is immediately readable in the raw HTML source for search engines and AI crawlers.

## Where to edit content

All profile copy, roles, projects, publications, grants, skills, references, and links live in one structured file:

- `src/data/profile.ts`

## Portrait and static assets

- Portrait: `public/assets/aistudio/Dr_Akbar_Image_1_8b528c7c.jpg` (cropped cleanly in CSS with `object-cover object-top`, unretouched).
- Social share card: `public/og-image.jpg` (1200×630).
- Favicon: `public/favicon.svg`
- SEO files: `public/robots.txt`, `public/sitemap.xml`
- CV PDF: Place your PDF file at `public/Dr-Akbar-Karimi-CV.pdf` so the **Download CV (PDF)** button serves it directly.

## Remaining placeholders to complete when ready

In `src/data/profile.ts`:

1. **CV PDF file**: Add `public/Dr-Akbar-Karimi-CV.pdf`.
2. **ResearchGate URL**: Set `SITE.researchGateUrl`.
3. **Google Scholar URL**: Set `SITE.googleScholarUrl`.
4. **AlDhafer General Manager start year**: Update the `period` string on the `aldhafer-gm` entry in `EXPERIENCE` if you want the exact year displayed.
5. **Modern Blue Horizon International**: Add `url` in `LEADERSHIP_VENTURES` if you want a company website link displayed.
6. **Aqua-AI & GeoEnergy Planner URLs**: Add `url` (and optional `urlLabel`) in `DIGITAL_TOOLS` when published.
7. **School of Water Resources**: Displays "Coming soon" with planned Strategy, Leadership, and Innovation pillars (update badge once launched).

## Deploying to Netlify

1. Push this repository to GitHub (or upload it to Netlify).
2. Netlify reads `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
3. After deploying, right-click the live page, choose **View Page Source**, and confirm your About text and publication entries appear directly in the HTML.
4. Submit `https://akbar-karimi.netlify.app/sitemap.xml` in Google Search Console.
