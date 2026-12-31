import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, ChevronDown, Download, Mail, Phone } from 'lucide-react';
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
  HERO_ROLES,
  HERO_SUBLINES,
  JOURNAL_ARTICLES,
  KEY_METRICS,
  LEADERSHIP_VENTURES,
  LENS_LABELS,
  LICENCES_AND_AWARDS,
  PEER_REVIEW_JOURNALS,
  PROFESSIONAL_TRAINING,
  PROFILE_FAQS,
  PROJECT_TAGS,
  REFERENCES,
  SITE,
  SKILL_GROUPS,
  TEACHING_MODULES,
  type Lens,
  type ProjectTag,
} from './data/profile';
import { Header } from './components/Header';
import { DigitalToolVisual } from './components/DigitalToolVisual';
import { ContactForm } from './components/ContactForm';

const LENS_STORAGE_KEY = 'akbar-karimi-lens';

function readStoredLens(): Lens {
  if (typeof window === 'undefined') return 'research';
  try {
    const saved = window.localStorage.getItem(LENS_STORAGE_KEY);
    return saved === 'practice' ? 'practice' : 'research';
  } catch {
    return 'research';
  }
}

export default function App() {
  const [lens, setLens] = useState<Lens>('research');
  const [activeTag, setActiveTag] = useState<ProjectTag>('All');

  useEffect(() => {
    setLens(readStoredLens());
  }, []);

  const handleChangeLens = (next: Lens) => {
    setLens(next);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(LENS_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors (private browsing, restricted iframes)
      }
    }
  };

  const orderedProjects = useMemo(() => {
    const sorted = [...FLAGSHIP_PROJECTS].sort((a, b) =>
      lens === 'research'
        ? a.researchPriority - b.researchPriority
        : a.practicePriority - b.practicePriority,
    );
    if (activeTag === 'All') return sorted;
    return sorted.filter((project) => project.tags.includes(activeTag));
  }, [lens, activeTag]);

  const featuredJournalArticles = JOURNAL_ARTICLES.slice(0, 5);
  const archivedJournalArticles = JOURNAL_ARTICLES.slice(5);

  return (
    <div data-lens={lens} className="min-h-screen bg-white text-[#16212F]">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Header lens={lens} onChangeLens={handleChangeLens} />

      <main id="main-content">
        {/* Section 1: Hero */}
        <section
          id="top"
          className="bg-[#0F1C2E] text-white border-b border-white/10"
          style={{
            backgroundImage:
              'linear-gradient(145deg, #0F1C2E 0%, #16263B 62%, #0F1C2E 100%)',
          }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Primary identity & narrative column */}
              <div className="lg:col-span-8 space-y-6">
                <p className="font-data text-xs sm:text-sm tracking-[0.06em] text-[#B8C7D6] hero-reveal">
                  {SITE.eyebrow}
                </p>

                <h1 className="font-display font-bold text-[clamp(2.35rem,4.6vw,3.65rem)] leading-[1.12] tracking-[-0.015em] text-white hero-reveal hero-reveal-delay-1">
                  {SITE.name}
                </h1>

                {/* Role strip: three items, equal weight */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 py-4 border-y border-white/14 hero-reveal hero-reveal-delay-1">
                  {HERO_ROLES.map((role) => (
                    <div key={role.title} className="space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-data text-sm font-semibold text-white">
                          {role.title}
                        </span>
                        {role.badge && (
                          <span className="font-data text-[11px] px-1.5 py-0.5 rounded-[3px] border border-[#D7A86E]/45 text-[#E8C599] whitespace-nowrap">
                            {role.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-[#B4C3D2] leading-snug">{role.organization}</p>
                    </div>
                  ))}
                </div>

                {/* Mobile quick selector matching top header buttons */}
                <div
                  role="group"
                  aria-label="Select profile focus"
                  className="md:hidden grid grid-cols-1 sm:grid-cols-2 gap-1.5 rounded-[5px] border border-white/20 bg-[#16263B] p-1 font-data text-xs hero-reveal hero-reveal-delay-2"
                >
                  <button
                    type="button"
                    onClick={() => handleChangeLens('research')}
                    aria-pressed={lens === 'research'}
                    className={`px-3 py-2 rounded-[3px] transition-colors cursor-pointer whitespace-nowrap ${
                      lens === 'research'
                        ? 'bg-[#5CC4C9] text-[#0F1C2E] font-semibold'
                        : 'text-[#C2CFDC]'
                    }`}
                  >
                    {LENS_LABELS.research}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleChangeLens('practice')}
                    aria-pressed={lens === 'practice'}
                    className={`px-3 py-2 rounded-[3px] transition-colors cursor-pointer whitespace-nowrap ${
                      lens === 'practice'
                        ? 'bg-[#D7A86E] text-[#0F1C2E] font-semibold'
                        : 'text-[#C2CFDC]'
                    }`}
                  >
                    {LENS_LABELS.practice}
                  </button>
                </div>

                {/* Focused single summary matching selected top button */}
                <p className="text-[1.1rem] sm:text-[1.18rem] leading-[1.65] text-[#EEF3F8] max-w-2xl hero-reveal hero-reveal-delay-2">
                  {HERO_SUBLINES[lens]}
                </p>

                {/* Action buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-2 hero-reveal hero-reveal-delay-3">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] font-data text-sm font-semibold accent-bg hover:opacity-90 transition-opacity whitespace-nowrap"
                  >
                    Get in touch
                  </a>
                  <a
                    href="/Dr-Akbar-Karimi-CV.pdf"
                    download="Dr-Akbar-Karimi-CV.pdf"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] font-data text-sm font-medium text-white border border-white/28 hover:border-white/60 hover:bg-white/6 transition-colors whitespace-nowrap"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    Download CV (PDF)
                  </a>
                </div>

                {/* Unboxed credential line */}
                <p className="text-[13px] font-data text-[#BAC9D8] leading-relaxed pt-1">
                  {CREDENTIALS_LIST.join(' · ')}
                </p>

                {/* Visible contact row */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm font-data text-[#DCE5EE]">
                  <a
                    href={`mailto:${SITE.email}`}
                    className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#A5B7C9]" aria-hidden="true" />
                    {SITE.email}
                  </a>
                  <a
                    href={SITE.phoneHref}
                    className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#A5B7C9]" aria-hidden="true" />
                    {SITE.phoneDisplay}
                  </a>
                  <a
                    href={SITE.linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:underline underline-offset-4"
                  >
                    LinkedIn
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#A5B7C9]" aria-hidden="true" />
                  </a>
                  {SITE.researchGateUrl ? (
                    <a
                      href={SITE.researchGateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:underline underline-offset-4"
                    >
                      ResearchGate
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#A5B7C9]" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-[#96A9BC]">ResearchGate (URL pending)</span>
                  )}
                </div>
              </div>

              {/* Portrait column */}
              <div className="lg:col-span-4 flex flex-col items-start lg:items-end hero-reveal hero-reveal-delay-2">
                <figure className="w-full max-w-[320px] lg:max-w-[330px]">
                  <div className="aspect-square w-full overflow-hidden rounded-[6px] border border-white/18 bg-[#16263B] p-1.5">
                    <img
                      src={SITE.portraitSrc}
                      alt={SITE.portraitAlt}
                      title={SITE.portraitTitle}
                      width={330}
                      height={330}
                      loading="eager"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top rounded-[3px]"
                    />
                  </div>
                  <figcaption className="mt-2.5 font-data text-xs text-[#A5B7C9]">
                    Dr. Akbar Karimi · Muscat, Oman
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Key numbers */}
        <section
          aria-label="Key career metrics"
          className="bg-[#16263B] text-white border-b border-white/10"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-10">
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-6">
              {KEY_METRICS.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <dd className="font-display font-bold text-2xl sm:text-[1.9rem] tracking-tight text-white tabular-nums">
                    {metric.value}
                  </dd>
                  <dt className="font-data text-sm font-semibold text-[#E3EBF2] leading-snug">
                    {metric.label}
                  </dt>
                  {metric.note && (
                    <p className="font-data text-xs text-[#A5B7C9] leading-snug">{metric.note}</p>
                  )}
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Section 3: About */}
        <section id="about" className="bg-white border-b border-[#DCE2E8]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-4 space-y-2">
                <p className="font-data text-xs font-semibold tracking-[0.06em] accent-text-paper">
                  01 · Profile
                </p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#16212F]">
                  About
                </h2>
                <p className="text-sm text-[#4A5A6A] max-w-xs leading-relaxed">
                  Summary ordered by the active lens. Both research and practice profiles remain visible in full.
                </p>
              </div>

              <div className="lg:col-span-8 space-y-6 max-w-prose">
                <p className="text-lg sm:text-[1.12rem] leading-[1.72] text-[#16212F]">
                  {ABOUT.opening}
                </p>

                <div className="space-y-5 pt-2">
                  {lens === 'research' ? (
                    <>
                      <article className="pb-5 border-b border-[#DCE2E8]">
                        <h3 className="font-data text-xs font-semibold tracking-wide text-[#145E66] mb-2">
                          {LENS_LABELS.research}
                        </h3>
                        <p className="text-[15.5px] leading-[1.7] text-[#16212F]">{ABOUT.research}</p>
                      </article>
                      <article>
                        <h3 className="font-data text-xs font-semibold tracking-wide text-[#7D5324] mb-2">
                          {LENS_LABELS.practice}
                        </h3>
                        <p className="text-[15.5px] leading-[1.7] text-[#334354]">{ABOUT.practice}</p>
                      </article>
                    </>
                  ) : (
                    <>
                      <article className="pb-5 border-b border-[#DCE2E8]">
                        <h3 className="font-data text-xs font-semibold tracking-wide text-[#7D5324] mb-2">
                          {LENS_LABELS.practice}
                        </h3>
                        <p className="text-[15.5px] leading-[1.7] text-[#16212F]">{ABOUT.practice}</p>
                      </article>
                      <article>
                        <h3 className="font-data text-xs font-semibold tracking-wide text-[#145E66] mb-2">
                          {LENS_LABELS.research}
                        </h3>
                        <p className="text-[15.5px] leading-[1.7] text-[#334354]">{ABOUT.research}</p>
                      </article>
                    </>
                  )}
                </div>

                <div className="pt-5 border-t border-[#DCE2E8]">
                  <h3 className="font-data text-xs font-semibold tracking-wide text-[#4A5A6A] mb-2">
                    Background &amp; Geographic Roots
                  </h3>
                  <p className="text-[15px] leading-[1.7] text-[#334354]">
                    {ABOUT.background}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Leadership & Ventures */}
        <section id="leadership" className="bg-[#F5F7FA] border-b border-[#DCE2E8]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
            <div className="mb-10 space-y-2">
              <p className="font-data text-xs font-semibold tracking-[0.06em] text-[#7D5324]">
                02 · Current roles
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#16212F]">
                Leadership &amp; Ventures
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {LEADERSHIP_VENTURES.map((venture) => (
                <article
                  key={venture.name}
                  className="rounded-[6px] border border-[#DCE2E8] bg-white p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-data text-xs font-semibold tracking-wide text-[#7D5324]">
                        {venture.role}
                      </span>
                      {venture.badge && (
                        <span className="font-data text-[11px] px-1.5 py-0.5 rounded-[3px] border border-[#DCE2E8] text-[#4A5A6A]">
                          {venture.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#16212F] leading-snug">
                      {venture.name}
                    </h3>
                    {venture.description && (
                      <p className="text-[15px] leading-relaxed text-[#334354]">
                        {venture.description}
                      </p>
                    )}
                    {venture.highlights && venture.highlights.length > 0 && (
                      <dl className="space-y-2.5 pt-1 text-[14.5px] leading-relaxed text-[#334354]">
                        {venture.highlights.map((item) => (
                          <div key={item.label}>
                            <dt className="font-data text-xs font-semibold text-[#16212F]">
                              {item.label}
                            </dt>
                            <dd>{item.text}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>

                  {venture.url && (
                    <a
                      href={venture.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-data text-sm font-medium text-[#16212F] hover:text-[#7D5324] underline underline-offset-4 transition-colors w-fit"
                    >
                      {venture.url.replace(/^https?:\/\//, '')}
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: Experience timeline */}
        <section id="experience" className="bg-white border-b border-[#DCE2E8]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
            <div className="mb-12 space-y-2">
              <p className="font-data text-xs font-semibold tracking-[0.06em] accent-text-paper">
                03 · Career record
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#16212F]">
                Experience
              </h2>
              <p className="text-sm text-[#4A5A6A] max-w-xl">
                Roles ordered chronologically from most recent across academia, consulting engineering, government planning and industry leadership.
              </p>
            </div>

            <ol className="divide-y divide-[#DCE2E8] border-t border-b border-[#DCE2E8]">
              {EXPERIENCE.map((item) => {
                const isEmphasised =
                  item.emphasis === 'both' || item.emphasis === lens;
                return (
                  <li
                    key={item.id}
                    className={`py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 transition-opacity ${
                      isEmphasised ? 'opacity-100' : 'opacity-85'
                    }`}
                  >
                    <div className="md:col-span-3 space-y-0.5">
                      <p className="font-data text-sm font-semibold text-[#16212F] tabular-nums">
                        {item.period}
                      </p>
                      <p className="font-data text-xs text-[#4A5A6A]">{item.location}</p>
                    </div>
                    <div className="md:col-span-9 space-y-1.5">
                      <h3 className="font-sans font-bold text-[17px] text-[#16212F] leading-snug">
                        {item.title}
                      </h3>
                      <p className="font-data text-sm text-[#4A5A6A]">{item.organization}</p>
                      <ul className="space-y-1.5 text-[15px] leading-relaxed text-[#2D3C4B] pt-1">
                        {item.details.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* Section 6: Flagship projects */}
        <section id="projects" className="bg-[#F5F7FA] border-b border-[#DCE2E8]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="space-y-2">
                <p className="font-data text-xs font-semibold tracking-[0.06em] accent-text-paper">
                  04 · Selected commissions &amp; studies
                </p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#16212F]">
                  Flagship Projects
                </h2>
                <p className="text-sm text-[#4A5A6A]">
                  Ordered by {LENS_LABELS[lens]} priority. Filter by discipline:
                </p>
              </div>

              <div
                role="group"
                aria-label="Filter projects by discipline"
                className="flex flex-wrap gap-1.5"
              >
                {PROJECT_TAGS.map((tag) => {
                  const isActive = activeTag === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setActiveTag(tag)}
                      aria-pressed={isActive}
                      className={`px-3 py-1.5 rounded-[4px] font-data text-xs transition-colors cursor-pointer whitespace-nowrap border ${
                        isActive
                          ? 'bg-[#0F1C2E] text-white border-[#0F1C2E]'
                          : 'bg-white text-[#334354] border-[#DCE2E8] hover:border-[#0F1C2E]'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {orderedProjects.map((project) => (
                <article
                  key={project.id}
                  className="rounded-[6px] border border-[#DCE2E8] bg-white p-6 flex flex-col gap-4"
                >
                  <div className="space-y-1.5">
                    <p className="font-data text-xs text-[#4A5A6A]">
                      {project.tags.join(' · ')}
                    </p>
                    <h3 className="font-sans font-bold text-[17px] text-[#16212F] leading-snug">
                      {project.title}
                    </h3>
                    <p className="font-data text-xs font-semibold accent-text-paper">
                      {project.context}
                    </p>
                  </div>

                  <dl className="space-y-3 text-[14.5px] leading-relaxed text-[#2D3C4B] pt-3 border-t border-[#E8EDF2] flex-1">
                    <div>
                      <dt className="font-data text-xs font-semibold text-[#16212F]">Challenge</dt>
                      <dd>{project.challenge}</dd>
                    </div>
                    <div>
                      <dt className="font-data text-xs font-semibold text-[#16212F]">Approach</dt>
                      <dd>{project.approach}</dd>
                    </div>
                    <div>
                      <dt className="font-data text-xs font-semibold text-[#16212F]">Outcome</dt>
                      <dd>{project.outcome}</dd>
                    </div>
                  </dl>

                  {project.tools && (
                    <p className="pt-3 border-t border-[#E8EDF2] font-data text-xs text-[#4A5A6A]">
                      Tools: {project.tools}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 7: Digital tools and apps */}
        <section id="digital-tools" className="bg-white border-b border-[#DCE2E8]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
            <div className="mb-10 space-y-2">
              <p className="font-data text-xs font-semibold tracking-[0.06em] accent-text-paper">
                05 · Software &amp; web applications
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#16212F]">
                Digital Tools &amp; Apps
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {DIGITAL_TOOLS.map((tool) => (
                <article
                  key={tool.id}
                  className="rounded-[6px] border border-[#DCE2E8] bg-[#FBFDFE] p-5 flex flex-col gap-4"
                >
                  <DigitalToolVisual visualType={tool.visualType} name={tool.name} />

                  <div className="space-y-2 flex-1">
                    <p className="font-data text-xs text-[#4A5A6A]">{tool.category}</p>
                    <h3 className="font-sans font-bold text-[17px] text-[#16212F] leading-snug">
                      {tool.name}
                    </h3>
                    <p className="text-[14.5px] leading-relaxed text-[#334354]">
                      {tool.description}
                    </p>
                  </div>

                  {tool.url ? (
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-data text-sm font-medium text-[#16212F] hover:text-[#145E66] underline underline-offset-4 transition-colors w-fit"
                    >
                      {tool.urlLabel ?? 'Visit link'}
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <p className="font-data text-xs text-[#5E6E7E]">URL pending publication</p>
                  )}
                </article>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-[#DCE2E8]">
              <h3 className="font-display font-bold text-lg text-[#16212F] mb-4">
                Earlier research software
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {EARLIER_SOFTWARE.map((sw) => (
                  <div key={sw.name} className="space-y-1">
                    <p className="font-data text-sm font-semibold text-[#16212F]">{sw.name}</p>
                    <p className="text-[14.5px] leading-relaxed text-[#334354]">{sw.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 8: Research, grants and concept paper */}
        <section id="research" className="bg-[#F5F7FA] border-b border-[#DCE2E8]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-14">
            <div className="space-y-2">
              <p className="font-data text-xs font-semibold tracking-[0.06em] text-[#145E66]">
                06 · Funding, concepts &amp; pedagogy
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#16212F]">
                Research, Grants &amp; Teaching
              </h2>
            </div>

            <div className="space-y-4">
              <h3 className="font-display font-bold text-lg text-[#16212F]">
                Funded research projects (11 total: 2 as PI, 9 as Co-I)
              </h3>
              <div className="overflow-x-auto rounded-[6px] border border-[#DCE2E8] bg-white">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[#DCE2E8] bg-[#EEF2F6] font-data text-xs text-[#2D3C4B]">
                      <th scope="col" className="py-3 px-4 font-semibold whitespace-nowrap">Period</th>
                      <th scope="col" className="py-3 px-4 font-semibold whitespace-nowrap">Role</th>
                      <th scope="col" className="py-3 px-4 font-semibold">Project title &amp; reference</th>
                      <th scope="col" className="py-3 px-4 font-semibold whitespace-nowrap">Funder</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8EDF2]">
                    {FUNDED_GRANTS.map((grant) => (
                      <tr key={grant.title}>
                        <td className="py-4 px-4 font-data tabular-nums whitespace-nowrap align-top text-[#16212F]">
                          {grant.period}
                        </td>
                        <td className="py-4 px-4 font-data whitespace-nowrap align-top text-[#145E66] font-semibold">
                          {grant.role}
                        </td>
                        <td className="py-4 px-4 align-top text-[#16212F]">
                          <p className="leading-snug">{grant.title}</p>
                          {grant.reference && (
                            <p className="font-data text-xs text-[#4A5A6A] mt-1">
                              Ref: {grant.reference}
                            </p>
                          )}
                        </td>
                        <td className="py-4 px-4 align-top text-[#334354]">{grant.funder}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <article className="rounded-[6px] border border-[#DCE2E8] bg-white p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-8 space-y-3">
                  <p className="font-data text-xs font-semibold tracking-wide text-[#145E66]">
                    Concept paper · Framework proposal
                  </p>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#16212F] leading-snug">
                    {CONCEPT_PAPER.title}
                  </h3>
                  <p className="text-base text-[#2D3C4B] font-medium">
                    {CONCEPT_PAPER.subtitle}
                  </p>
                  <p className="text-[15px] leading-relaxed text-[#334354]">
                    {CONCEPT_PAPER.note}
                  </p>
                </div>
                <div className="lg:col-span-4 space-y-2 lg:text-right font-data text-xs text-[#4A5A6A] pt-1">
                  <p>Author: {CONCEPT_PAPER.author}</p>
                  <p>ResearchGate DOI:</p>
                  <a
                    href={CONCEPT_PAPER.doiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#145E66] hover:underline underline-offset-4 break-all"
                  >
                    {CONCEPT_PAPER.doi}
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7 space-y-4">
                <h3 className="font-display font-bold text-lg text-[#16212F]">
                  University teaching
                </h3>
                <p className="text-sm text-[#4A5A6A]">
                  12 years as Module Leader at NUST Oman. Includes AI-assisted teaching (student chatbots across 4 modules, 2025–2026).
                </p>
                <div className="overflow-x-auto rounded-[6px] border border-[#DCE2E8] bg-white">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-[#DCE2E8] bg-[#EEF2F6] font-data text-xs text-[#2D3C4B]">
                        <th scope="col" className="py-2.5 px-4 font-semibold">Module</th>
                        <th scope="col" className="py-2.5 px-4 font-semibold">Scope</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E8EDF2]">
                      {TEACHING_MODULES.map((row) => (
                        <tr key={row.module}>
                          <td className="py-3 px-4 font-semibold text-[#16212F] whitespace-nowrap">
                            {row.module}
                          </td>
                          <td className="py-3 px-4 text-[#334354]">{row.notes}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <h3 className="font-display font-bold text-lg text-[#16212F]">
                  Professional training delivered
                </h3>
                <ul className="divide-y divide-[#DCE2E8] border-t border-b border-[#DCE2E8]">
                  {PROFESSIONAL_TRAINING.map((item) => (
                    <li key={item.course} className="py-4 space-y-1">
                      <p className="font-data text-xs text-[#4A5A6A] tabular-nums">{item.year}</p>
                      <p className="font-semibold text-[#16212F]">{item.course}</p>
                      <p className="text-sm text-[#334354]">{item.client}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 9: Publications */}
        <section id="publications" className="bg-white border-b border-[#DCE2E8]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
            <div className="space-y-2">
              <p className="font-data text-xs font-semibold tracking-[0.06em] text-[#145E66]">
                07 · Peer-reviewed record
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#16212F]">
                Publications
              </h2>
              <p className="text-sm text-[#334354]">
                Google Scholar metrics as of May 2026: <strong className="font-semibold tabular-nums">524 citations</strong>,{' '}
                <strong className="font-semibold tabular-nums">h-index 12</strong>,{' '}
                <strong className="font-semibold tabular-nums">i10-index 13</strong>.
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-1 font-data text-xs text-[#4A5A6A] pt-1">
                {SITE.googleScholarUrl ? (
                  <a
                    href={SITE.googleScholarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-[#145E66]"
                  >
                    Google Scholar profile
                  </a>
                ) : (
                  <span>Google Scholar profile (URL pending)</span>
                )}
                {SITE.researchGateUrl ? (
                  <a
                    href={SITE.researchGateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-[#145E66]"
                  >
                    ResearchGate profile
                  </a>
                ) : (
                  <span>ResearchGate profile (URL pending)</span>
                )}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-display font-bold text-lg text-[#16212F]">
                Journal articles (27)
              </h3>
              <ol className="divide-y divide-[#DCE2E8] border-t border-b border-[#DCE2E8]">
                {featuredJournalArticles.map((paper) => (
                  <li key={paper.number} className="py-4 flex gap-4 text-[15px] leading-relaxed">
                    <span className="font-data text-xs text-[#4A5A6A] tabular-nums w-6 shrink-0 pt-1">
                      {paper.number}.
                    </span>
                    <span className="text-[#16212F]">{paper.citation}</span>
                  </li>
                ))}
              </ol>

              <details className="rounded-[6px] border border-[#DCE2E8] bg-[#F5F7FA] group">
                <summary className="px-5 py-3.5 font-data text-sm font-semibold text-[#16212F] flex items-center justify-between cursor-pointer hover:bg-[#ECEFF4] rounded-[6px] transition-colors">
                  <span>Show remaining {archivedJournalArticles.length} journal articles (6–27)</span>
                  <ChevronDown
                    className="w-4 h-4 text-[#4A5A6A] transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <ol
                  start={6}
                  className="divide-y divide-[#E3E8EE] border-t border-[#DCE2E8] bg-white px-5 rounded-b-[6px]"
                >
                  {archivedJournalArticles.map((paper) => (
                    <li key={paper.number} className="py-3.5 flex gap-4 text-[14.5px] leading-relaxed">
                      <span className="font-data text-xs text-[#4A5A6A] tabular-nums w-6 shrink-0 pt-1">
                        {paper.number}.
                      </span>
                      <span className="text-[#16212F]">{paper.citation}</span>
                    </li>
                  ))}
                </ol>
              </details>
            </div>

            <div className="space-y-4">
              <h3 className="font-display font-bold text-lg text-[#16212F]">
                Conference papers (15)
              </h3>
              <details className="rounded-[6px] border border-[#DCE2E8] bg-[#F5F7FA] group">
                <summary className="px-5 py-3.5 font-data text-sm font-semibold text-[#16212F] flex items-center justify-between cursor-pointer hover:bg-[#ECEFF4] rounded-[6px] transition-colors">
                  <span>Show all {CONFERENCE_PAPERS.length} conference papers (1–15)</span>
                  <ChevronDown
                    className="w-4 h-4 text-[#4A5A6A] transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <ol className="divide-y divide-[#E3E8EE] border-t border-[#DCE2E8] bg-white px-5 rounded-b-[6px]">
                  {CONFERENCE_PAPERS.map((paper) => (
                    <li key={paper.number} className="py-3.5 flex gap-4 text-[14.5px] leading-relaxed">
                      <span className="font-data text-xs text-[#4A5A6A] tabular-nums w-6 shrink-0 pt-1">
                        {paper.number}.
                      </span>
                      <span className="text-[#16212F]">{paper.citation}</span>
                    </li>
                  ))}
                </ol>
              </details>
            </div>
          </div>
        </section>

        {/* Section 10: Skills */}
        <section id="skills" className="bg-[#F5F7FA] border-b border-[#DCE2E8]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
            <div className="mb-10 space-y-2">
              <p className="font-data text-xs font-semibold tracking-[0.06em] accent-text-paper">
                08 · Technical capability
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#16212F]">
                Skills &amp; Platforms
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SKILL_GROUPS.map((group) => (
                <article
                  key={group.category}
                  className="rounded-[6px] border border-[#DCE2E8] bg-white p-5 space-y-2"
                >
                  <h3 className="font-data text-xs font-semibold tracking-wide text-[#4A5A6A]">
                    {group.category}
                  </h3>
                  <p className="text-[15px] font-medium text-[#16212F] leading-snug">
                    {group.items}
                  </p>
                  {group.note && (
                    <p className="text-xs leading-relaxed text-[#4A5A6A] pt-1">
                      {group.note}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 11: Education and credentials */}
        <section id="credentials" className="bg-white border-b border-[#DCE2E8]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-12">
            <div className="space-y-2">
              <p className="font-data text-xs font-semibold tracking-[0.06em] accent-text-paper">
                09 · Qualifications &amp; service
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#16212F]">
                Education &amp; Credentials
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-6 space-y-4">
                <h3 className="font-display font-bold text-lg text-[#16212F]">Education</h3>
                <ul className="divide-y divide-[#DCE2E8] border-t border-b border-[#DCE2E8]">
                  {EDUCATION.map((edu) => (
                    <li key={edu.degree} className="py-4 space-y-1">
                      <div className="flex items-baseline justify-between gap-4">
                        <p className="font-semibold text-[#16212F] leading-snug">{edu.degree}</p>
                        <span className="font-data text-xs text-[#4A5A6A] tabular-nums shrink-0">
                          {edu.year}
                        </span>
                      </div>
                      <p className="text-sm text-[#334354]">{edu.institution}</p>
                      {edu.note && <p className="text-xs text-[#4A5A6A] pt-0.5">{edu.note}</p>}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-4">
                  <h3 className="font-display font-bold text-lg text-[#16212F]">
                    Professional standing &amp; award
                  </h3>
                  <ul className="divide-y divide-[#DCE2E8] border-t border-b border-[#DCE2E8]">
                    {LICENCES_AND_AWARDS.map((item) => (
                      <li key={item.title} className="py-4 space-y-1">
                        <p className="font-semibold text-[#16212F] leading-snug">{item.title}</p>
                        <p className="text-sm text-[#334354]">{item.detail}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-bold text-lg text-[#16212F]">
                    Peer reviewer (9 journals)
                  </h3>
                  <p className="text-sm leading-relaxed text-[#334354]">
                    {PEER_REVIEW_JOURNALS.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 12: References */}
        <section id="references" className="bg-[#F5F7FA] border-b border-[#DCE2E8]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-8">
            <div className="space-y-2">
              <p className="font-data text-xs font-semibold tracking-[0.06em] text-[#4A5A6A]">
                10 · Academic referees
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#16212F]">
                References
              </h2>
              <p className="text-sm text-[#4A5A6A]">Contact details available on request.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {REFERENCES.map((ref) => (
                <article
                  key={ref.name}
                  className="rounded-[6px] border border-[#DCE2E8] bg-white p-4 space-y-1"
                >
                  <h3 className="font-sans font-bold text-[15px] text-[#16212F] leading-snug">
                    {ref.name}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#4A5A6A]">{ref.affiliation}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Compact factual FAQ (aligned with FAQPage JSON-LD for SEO & GEO) */}
        <section id="faq" className="bg-white border-b border-[#DCE2E8]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-6">
            <div className="space-y-1.5">
              <p className="font-data text-xs font-semibold tracking-[0.06em] text-[#4A5A6A]">
                Quick answers
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-[1.75rem] tracking-tight text-[#16212F]">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="divide-y divide-[#DCE2E8] border-t border-b border-[#DCE2E8] max-w-4xl">
              {PROFILE_FAQS.map((item) => (
                <details key={item.question} className="py-4 group">
                  <summary className="flex items-center justify-between gap-4 font-sans font-semibold text-[15.5px] text-[#16212F] cursor-pointer hover:text-[#145E66] transition-colors">
                    <span>{item.question}</span>
                    <ChevronDown
                      className="w-4 h-4 text-[#4A5A6A] shrink-0 transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#334354] max-w-prose">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Section 13: Contact */}
        <section id="contact" className="bg-[#0F1C2E] text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5 space-y-5">
                <p className="font-data text-xs font-semibold tracking-[0.06em] accent-text">
                  11 · Direct contact
                </p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-white">
                  Get in touch
                </h2>
                <p className="text-base leading-relaxed text-[#C2CFDC]">
                  For research collaboration, technical advisory, partnerships and academic engagement.
                </p>

                <dl className="space-y-3.5 pt-3 font-data text-sm border-t border-white/14">
                  <div>
                    <dt className="text-xs text-[#9BB0C4]">Email</dt>
                    <dd>
                      <a
                        href={`mailto:${SITE.email}`}
                        className="text-white hover:underline underline-offset-4"
                      >
                        {SITE.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#9BB0C4]">Telephone</dt>
                    <dd>
                      <a
                        href={SITE.phoneHref}
                        className="text-white hover:underline underline-offset-4 tabular-nums"
                      >
                        {SITE.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#9BB0C4]">Profiles</dt>
                    <dd className="flex flex-wrap gap-x-4 gap-y-1 pt-0.5">
                      <a
                        href={SITE.linkedInUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-white hover:underline underline-offset-4"
                      >
                        LinkedIn
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                      {SITE.researchGateUrl ? (
                        <a
                          href={SITE.researchGateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-white hover:underline underline-offset-4"
                        >
                          ResearchGate
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="text-[#9BB0C4]">ResearchGate (URL pending)</span>
                      )}
                      {SITE.googleScholarUrl ? (
                        <a
                          href={SITE.googleScholarUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-white hover:underline underline-offset-4"
                        >
                          Google Scholar
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="text-[#9BB0C4]">Google Scholar (URL pending)</span>
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#9BB0C4]">Location</dt>
                    <dd className="text-[#E3EBF2]">Muscat, Oman</dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0B1522] border-t border-white/10 text-[#A8B9CA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs font-data">
          <div className="space-y-1">
            <p className="text-[#E0E8F0]">Dr. Akbar Karimi · Muscat, Oman</p>
            <p>
              Personal identifiers (date of birth, nationality, marital status) intentionally omitted.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a href="/projects/" className="hover:text-white underline-offset-4 hover:underline">
              Projects index
            </a>
            <a href="/publications/" className="hover:text-white underline-offset-4 hover:underline">
              Publications index
            </a>
            <a href="/llms.txt" className="hover:text-white underline-offset-4 hover:underline">
              llms.txt
            </a>
            <a href="/sitemap.xml" className="hover:text-white underline-offset-4 hover:underline">
              Sitemap
            </a>
            <span className="whitespace-nowrap">
              &copy; {SITE.currentYear} Akbar Karimi · Last updated {SITE.lastUpdated}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
