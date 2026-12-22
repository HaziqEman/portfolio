import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { href: '#mobile-showcase', label: 'Mobile' },
  { href: '#laravel-portal', label: 'Laravel Portal' },
  { href: '#projects', label: 'Projects' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-3 z-50 px-4 sm:px-6">
      <div className="mx-auto max-w-[1160px] rounded-full bg-[var(--nav-dark)]/95 px-3 py-2 text-white shadow-[0_18px_40px_-18px_rgba(15,23,42,0.55)] backdrop-blur-md">
        <div className="flex items-center justify-between gap-3">
          <a
            href="#top"
            className="press-btn inline-flex min-h-[40px] items-center gap-2.5 rounded-full pl-1.5 pr-3 text-white no-underline"
          >
            <img
              src={PROFILE.catatIconUrl}
              alt=""
              className="h-7 w-7 rounded-lg object-cover"
            />
            <span className="font-display text-[17px] font-bold tracking-[-0.02em]">
              {PROFILE.handle}
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="press-btn rounded-full px-3.5 py-2 text-[13.5px] font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.resumeUrl}
              download="Haziq-Aiman-Resume.pdf"
              className="press-btn hidden min-h-[40px] items-center gap-2 rounded-full bg-[var(--cobalt)] px-4 text-[13.5px] font-semibold text-white hover:bg-[var(--cobalt-dark)] md:inline-flex"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="press-btn inline-flex h-[44px] w-[44px] items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/15 md:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {menuOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="mx-auto mt-2 max-w-[1160px] rounded-3xl border border-slate-800 bg-[var(--nav-dark)] p-3 text-white shadow-2xl md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="press-btn flex min-h-[44px] items-center rounded-2xl px-4 text-[15px] font-medium text-slate-100 hover:bg-white/10"
              >
                {link.label}
              </a>
            ))}
            <a
              href={PROFILE.resumeUrl}
              download="Haziq-Aiman-Resume.pdf"
              onClick={() => setMenuOpen(false)}
              className="press-btn mt-1 flex min-h-[44px] items-center justify-center gap-2 rounded-2xl bg-[var(--cobalt)] px-4 text-[15px] font-semibold text-white hover:bg-[var(--cobalt-dark)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
