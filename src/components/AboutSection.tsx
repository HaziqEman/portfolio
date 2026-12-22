import { useRef } from 'react';
import { Download } from 'lucide-react';
import { ABOUT_METRICS, PROFILE } from '../data/portfolioData';
import { useGridStagger, useSectionReveal } from '../lib/gsap';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);
  useGridStagger(sectionRef, '[data-metric]');

  return (
    <section
      id="about"
      ref={sectionRef}
      className="my-8 bg-[#0F172A] py-16 text-slate-100 sm:py-22"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-14">
        <div data-reveal className="flex justify-center lg:justify-start">
          <div className="relative h-[232px] w-[232px] overflow-hidden rounded-full ring-4 ring-white/15 sm:h-[260px] sm:w-[260px]">
            <img
              src={PROFILE.avatarUrl}
              alt="Muhammad Haziq Aiman bin Bahari"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div>
          <p data-reveal className="text-[13.5px] font-semibold text-blue-300">
            About Me · {PROFILE.handle}
          </p>
          <h2
            data-reveal
            className="font-display mt-2 text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.08] tracking-[-0.025em] text-white"
          >
            {PROFILE.name}
          </h2>
          <p
            data-reveal
            className="mt-4 max-w-2xl text-[16px] leading-[1.68] text-slate-300"
          >
            I am a Netcentric Computing undergraduate at Universiti Teknologi MARA (UiTM)
            focused on building practical software across web, mobile, and applied AI.
            From fine-tuned multilingual logbook checkers to local Ollama RAG pipelines
            and Flutter mobile sync, I care about systems that feel crisp, reliable, and
            genuinely useful.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {ABOUT_METRICS.map((metric) => (
              <div
                key={metric.label}
                data-metric
                className="rounded-2xl border border-white/10 bg-white/5 p-4"
              >
                <p className="font-display text-[28px] font-bold tracking-[-0.02em] text-white">
                  {metric.value}
                </p>
                <p className="mt-1 text-[12.5px] text-slate-300">{metric.label}</p>
              </div>
            ))}
          </div>

          <div data-reveal className="mt-8">
            <a
              href={PROFILE.resumeUrl}
              download="Haziq-Aiman-Resume.pdf"
              className="press-btn inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--cobalt)] px-6 text-[14.5px] font-semibold text-white hover:bg-[var(--cobalt-dark)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume PDF</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
