import { useRef } from 'react';
import { TOOLKIT } from '../data/portfolioData';
import { useGridStagger, useSectionReveal } from '../lib/gsap';

export function ToolkitSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);
  useGridStagger(sectionRef, '[data-toolkit-card]');

  return (
    <section
      ref={sectionRef}
      className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20"
    >
      <div data-reveal className="max-w-2xl">
        <p className="text-[13.5px] font-semibold text-[var(--cobalt)]">
          Technical Toolkit
        </p>
        <h2 className="font-display mt-2 text-[clamp(28px,3.5vw,42px)] font-bold leading-[1.08] tracking-[-0.025em] text-[var(--ink)]">
          Languages, Frameworks &amp;{' '}
          <span className="font-light text-[var(--ink-muted)]">AI Stack</span>
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {TOOLKIT.map((group) => (
          <div
            key={group.title}
            data-toolkit-card
            className="rounded-3xl border border-[var(--line)] bg-white p-6"
          >
            <h3 className="font-display text-[17px] font-bold text-[var(--ink)]">
              {group.title}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="font-mono-code rounded-full bg-slate-100 px-3 py-1 text-[12px] font-medium text-[var(--ink)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
