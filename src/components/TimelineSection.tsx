import { useEffect, useRef, useState } from 'react';
import {
  Award,
  Briefcase,
  Eye,
  GraduationCap,
  ShieldCheck,
  Trophy,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  type CertificationItem,
} from '../data/portfolioData';
import { useGridStagger, useSectionReveal } from '../lib/gsap';

function CategoryIcon({ category }: { category: CertificationItem['category'] }) {
  if (category === 'Award') {
    return <Trophy className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />;
  }
  if (category === 'Hackathon') {
    return <Award className="h-4 w-4 shrink-0 text-[var(--cobalt)]" aria-hidden="true" />;
  }
  return <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />;
}

function categoryBadgeClass(category: CertificationItem['category']) {
  if (category === 'Award') {
    return 'bg-amber-50 text-amber-800';
  }
  if (category === 'Hackathon') {
    return 'bg-[var(--cobalt-soft)] text-[var(--cobalt)]';
  }
  return 'bg-[var(--emerald-soft)] text-emerald-700';
}

export function TimelineSection() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);
  useGridStagger(sectionRef, '[data-cert-card]');

  useEffect(() => {
    if (!selectedCert) {
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  return (
    <section
      ref={sectionRef}
      className="mx-auto max-w-[1200px] px-5 pb-16 sm:px-8 sm:pb-20"
    >
      <div data-reveal className="max-w-2xl">
        <p className="text-[13.5px] font-semibold text-[var(--cobalt)]">
          Background &amp; Credentials
        </p>
        <h2 className="font-display mt-2 text-[clamp(28px,3.5vw,42px)] font-bold leading-[1.08] tracking-[-0.025em] text-[var(--ink)]">
          Education, Experience &amp;{' '}
          <span className="font-light text-[var(--ink-muted)]">Certifications</span>
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Education */}
        <div
          data-reveal
          className="rounded-3xl border border-[var(--line)] bg-white p-6 sm:p-7"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--cobalt-soft)] text-[var(--cobalt)]">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="font-display text-[21px] font-bold text-[var(--ink)]">
              Education
            </h3>
          </div>
          <div className="mt-6 space-y-6">
            {EDUCATION.map((edu) => (
              <div key={edu.title} className="border-l-2 border-[var(--cobalt)]/30 pl-4">
                <p className="font-mono-code text-[12px] font-medium text-[var(--ink-muted)]">
                  {edu.period}
                </p>
                <p className="mt-1 text-[16px] font-bold text-[var(--ink)]">{edu.title}</p>
                <p className="text-[14px] text-[var(--ink-muted)]">{edu.institution}</p>
                <p className="mt-1 inline-flex rounded-full bg-[var(--emerald-soft)] px-2.5 py-0.5 text-[12px] font-bold text-emerald-700">
                  {edu.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Work Experience */}
        <div
          data-reveal
          className="rounded-3xl border border-[var(--line)] bg-white p-6 sm:p-7"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--cobalt-soft)] text-[var(--cobalt)]">
              <Briefcase className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="font-display text-[21px] font-bold text-[var(--ink)]">
              Work Experience
            </h3>
          </div>
          <div className="mt-6 space-y-5">
            {EXPERIENCE.map((exp) => (
              <div key={exp.title} className="border-l-2 border-[var(--cobalt)]/30 pl-4">
                <p className="font-mono-code text-[12px] font-medium text-[var(--ink-muted)]">
                  {exp.period}
                </p>
                <p className="mt-1 text-[16px] font-bold text-[var(--ink)]">{exp.title}</p>
                <p className="text-[14px] font-medium text-[var(--ink-muted)]">
                  {exp.company}
                </p>
                <p className="font-mono-code mt-2 text-[11.5px] text-[var(--cobalt)]">
                  {exp.tech}
                </p>
                <ul className="mt-3 space-y-1.5 text-[13.5px] leading-relaxed text-[var(--ink-muted)]">
                  {exp.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cobalt)]"
                        aria-hidden="true"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certificates & Awards Gallery (6 view-only previews, zero raw PDFs) */}
      <div className="mt-10">
        <div data-reveal className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-[22px] font-bold text-[var(--ink)]">
            Certificates &amp; Awards
          </h3>
          <span className="text-[13px] font-medium text-[var(--ink-muted)]">
            View-only previews · Originals available upon request
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              data-cert-card
              className="hover-lift flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-white"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(cert)}
                aria-label={`Preview ${cert.title}`}
                onContextMenu={(e) => e.preventDefault()}
                className={`block h-44 w-full overflow-hidden border-b border-[var(--line)] p-2 ${
                  cert.id === 'krifth' ? 'bg-black' : 'bg-slate-50'
                }`}
              >
                <img
                  src={cert.previewUrl}
                  alt={cert.title}
                  draggable={false}
                  onContextMenu={(e) => e.preventDefault()}
                  className="h-full w-full select-none object-contain"
                  loading="lazy"
                />
              </button>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2">
                  <CategoryIcon category={cert.category} />
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${categoryBadgeClass(
                      cert.category,
                    )}`}
                  >
                    {cert.category}
                  </span>
                </div>

                <p className="mt-2.5 text-[14.5px] font-bold leading-snug text-[var(--ink)]">
                  {cert.title}
                </p>
                <p className="mt-1 text-[13px] text-[var(--ink-muted)]">{cert.issuer}</p>
                <p className="font-mono-code mt-2 text-[11.5px] text-[var(--ink-muted)]">
                  {cert.meta}
                </p>

                <div className="mt-auto pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="press-btn inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-full bg-[var(--nav-dark)] px-4 text-[12px] font-semibold text-white hover:bg-slate-800"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View Preview</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* View-Only Certificate Lightbox */}
      {selectedCert ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-[1040px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <p className="truncate font-display text-[16px] font-bold text-[var(--ink)]">
                  {selectedCert.title}
                </p>
                <p className="truncate text-[12px] text-[var(--ink-muted)]">
                  {selectedCert.issuer} · View-only preview · Original available on request
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="press-btn inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-white text-[var(--ink)] hover:bg-slate-50"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div
              onContextMenu={(e) => e.preventDefault()}
              className="flex flex-1 items-center justify-center overflow-auto bg-slate-100 p-3 sm:p-5"
            >
              <img
                src={selectedCert.previewUrl}
                alt={selectedCert.title}
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                className="block max-h-[78vh] w-auto max-w-full select-none rounded-lg shadow-md"
              />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
