import { useRef, useState } from 'react';
import { Check, Copy, Download, Github, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useSectionReveal } from '../lib/gsap';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="mx-auto max-w-[1200px] px-5 pt-4 pb-12 sm:px-8"
    >
      <div
        data-reveal
        className="rounded-[32px] border border-[var(--line)] bg-white px-6 py-12 text-center shadow-[0_24px_60px_-30px_rgba(15,23,42,0.16)] sm:px-12 sm:py-16"
      >
        <p className="inline-flex items-center gap-1.5 rounded-full bg-[var(--cobalt-soft)] px-3.5 py-1 text-[12.5px] font-semibold text-[var(--cobalt)]">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{PROFILE.location}</span>
        </p>

        <h2 className="font-display mx-auto mt-5 max-w-2xl text-[clamp(30px,4vw,48px)] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--ink)]">
          Let’s Build Something{' '}
          <span className="font-light text-[var(--ink-muted)]">
            Useful Together
          </span>
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-[15.5px] leading-relaxed text-[var(--ink-muted)]">
          Seeking software engineering, full-stack Laravel/React, Flutter mobile, or
          applied AI roles in Kuala Lumpur and Selangor.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={copyEmail}
            className="press-btn inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--nav-dark)] px-6 text-[14.5px] font-semibold text-white hover:bg-slate-800"
          >
            {copied ? (
              <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{copied ? 'Copied Email!' : PROFILE.email}</span>
          </button>

          <a
            href={`mailto:${PROFILE.email}`}
            className="press-btn inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[var(--line)] bg-white px-5 text-[14.5px] font-semibold text-[var(--ink)] hover:bg-slate-50"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Send Email</span>
          </a>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="press-btn inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[var(--line)] bg-white px-5 text-[14.5px] font-semibold text-[var(--ink)] hover:bg-slate-50"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <a
            href={PROFILE.resumeUrl}
            download="Haziq-Aiman-Resume.pdf"
            className="press-btn inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--cobalt)] px-5 text-[14.5px] font-semibold text-white hover:bg-[var(--cobalt-dark)]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download CV</span>
          </a>
        </div>
      </div>

      <p className="mt-8 text-center text-[13px] text-[var(--ink-muted)]">
        © 2026 {PROFILE.name} · Built with React, Vite, Tailwind CSS &amp; GSAP
      </p>
    </footer>
  );
}
