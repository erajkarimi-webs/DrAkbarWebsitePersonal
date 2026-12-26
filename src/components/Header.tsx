import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LENS_LABELS, SITE, type Lens } from '../data/profile';

interface HeaderProps {
  lens: Lens;
  onChangeLens: (next: Lens) => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#leadership', label: 'Leadership' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#research', label: 'Research' },
  { href: '#publications', label: 'Publications' },
  { href: '#contact', label: 'Contact' },
];

export function Header({ lens, onChangeLens }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#0F1C2E]/96 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-6">
        {/* Left: Wordmark */}
        <a
          href="#top"
          className="font-display font-bold text-base sm:text-[17px] tracking-tight text-white whitespace-nowrap shrink-0 hover:opacity-85 transition-opacity"
        >
          {SITE.brandMark}
        </a>

        {/* Center: Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-5 text-[13.5px] font-data tracking-[0.02em] text-[#CBD6E2]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-white underline-offset-8 hover:underline decoration-1 transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Two profile lens buttons + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label="Select profile focus"
            className="hidden md:inline-flex items-center rounded-[5px] border border-white/20 bg-[#16263B] p-0.5 font-data text-xs"
          >
            <button
              type="button"
              onClick={() => onChangeLens('research')}
              aria-pressed={lens === 'research'}
              className={`px-3.5 py-1.5 rounded-[3px] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                lens === 'research'
                  ? 'bg-[#5CC4C9] text-[#0F1C2E] font-semibold'
                  : 'text-[#C2CFDC] hover:text-white'
              }`}
            >
              {LENS_LABELS.research}
            </button>
            <button
              type="button"
              onClick={() => onChangeLens('practice')}
              aria-pressed={lens === 'practice'}
              className={`px-3.5 py-1.5 rounded-[3px] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                lens === 'practice'
                  ? 'bg-[#D7A86E] text-[#0F1C2E] font-semibold'
                  : 'text-[#C2CFDC] hover:text-white'
              }`}
            >
              {LENS_LABELS.practice}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-white/18 text-white hover:bg-white/5 transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile & tablet navigation drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="xl:hidden border-t border-white/10 bg-[#0F1C2E] px-4 py-4"
        >
          <div className="mb-4 md:hidden grid grid-cols-1 sm:grid-cols-2 gap-1.5 rounded-[5px] border border-white/18 bg-[#16263B] p-1 font-data text-sm">
            <button
              type="button"
              onClick={() => {
                onChangeLens('research');
                setMenuOpen(false);
              }}
              aria-pressed={lens === 'research'}
              className={`py-2 px-3 rounded-[3px] transition-colors cursor-pointer whitespace-nowrap ${
                lens === 'research'
                  ? 'bg-[#5CC4C9] text-[#0F1C2E] font-semibold'
                  : 'text-[#C2CFDC]'
              }`}
            >
              {LENS_LABELS.research}
            </button>
            <button
              type="button"
              onClick={() => {
                onChangeLens('practice');
                setMenuOpen(false);
              }}
              aria-pressed={lens === 'practice'}
              className={`py-2 px-3 rounded-[3px] transition-colors cursor-pointer whitespace-nowrap ${
                lens === 'practice'
                  ? 'bg-[#D7A86E] text-[#0F1C2E] font-semibold'
                  : 'text-[#C2CFDC]'
              }`}
            >
              {LENS_LABELS.practice}
            </button>
          </div>
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/10 font-data text-sm">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-[#DCE4EC] hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
