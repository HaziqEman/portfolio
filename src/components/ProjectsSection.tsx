import { useRef } from 'react';
import { Award, ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { useGridStagger, useSectionReveal } from '../lib/gsap';

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);
  useGridStagger(sectionRef, '[data-project-card]');

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20"
    >
      <div data-reveal className="max-w-2xl">
        <p className="text-[13.5px] font-semibold text-[var(--cobalt)]">
          Selected Engineering Work
        </p>
        <h2 className="font-display mt-2 text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.06] tracking-[-0.025em] text-[var(--ink)]">
          More Shipped{' '}
          <span className="font-light text-[var(--ink-muted)]">
            Web, Mobile &amp; AI Projects
          </span>
        </h2>
      </div>

      <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2">
        {PROJECTS.map((project) => (
          <article
            key={project.id}
            data-project-card
            className="hover-lift flex flex-col overflow-hidden rounded-[26px] border border-[var(--line)] bg-white"
          >
            <div className="relative h-56 overflow-hidden bg-slate-900/5">
              <img
                src={project.image}
                alt={project.imageAlt}
                className={`h-full w-full object-cover ${
                  project.id === 'mindvault' || project.id === 'ares'
                    ? 'object-top'
                    : 'object-center'
                }`}
                loading="lazy"
              />
              {project.badge ? (
                <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-[12px] font-bold text-amber-800 shadow-sm ring-1 ring-amber-200">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{project.badge}</span>
                </span>
              ) : null}
            </div>

            <div className="flex flex-1 flex-col p-6">
              <p className="text-[12px] font-semibold text-[var(--cobalt)]">
                {project.category}
              </p>
              <h3 className="font-display mt-1.5 text-[22px] font-bold leading-snug tracking-[-0.02em] text-[var(--ink)]">
                {project.title}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--ink-muted)]">
                {project.summary}
              </p>

              <ul className="mt-4 space-y-1.5 text-[13.5px] text-[var(--ink)]">
                {project.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cobalt)]"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-code rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-[var(--ink-muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.liveUrl || project.repoUrl ? (
                <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[var(--line)] pt-4">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="press-btn inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[var(--nav-dark)] px-4 text-[13px] font-semibold text-white hover:bg-slate-800"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  ) : null}
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="press-btn inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--line)] bg-white px-4 text-[13px] font-semibold text-[var(--ink)] hover:bg-slate-50"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{project.repoLabel ?? 'GitHub'}</span>
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
