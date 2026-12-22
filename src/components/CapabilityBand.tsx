import { useRef } from 'react';
import { Cpu, Server, Smartphone } from 'lucide-react';
import { CAPABILITIES, TICKER_ITEMS, type CapabilityItem } from '../data/portfolioData';
import { useGridStagger, useSectionReveal } from '../lib/gsap';

function CapabilityIcon({ kind }: { kind: CapabilityItem['icon'] }) {
  if (kind === 'server') {
    return <Server className="h-5 w-5 text-[var(--cobalt)]" aria-hidden="true" />;
  }
  if (kind === 'smartphone') {
    return <Smartphone className="h-5 w-5 text-[var(--cobalt)]" aria-hidden="true" />;
  }
  return <Cpu className="h-5 w-5 text-[var(--cobalt)]" aria-hidden="true" />;
}

export function CapabilityBand() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);
  useGridStagger(sectionRef, '[data-cap-card]');

  const loopItems = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <section ref={sectionRef} className="mt-14 sm:mt-20">
      {/* Subtle capability ticker */}
      <div
        className="marquee-viewport overflow-hidden border-y border-[var(--line)] bg-[#0F172A] py-3.5 text-slate-100"
        aria-label="Core technologies"
      >
        <div className="marquee-track items-center gap-8 pr-8">
          {loopItems.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-8 whitespace-nowrap font-display text-[15px] font-semibold tracking-[-0.01em] text-slate-100"
            >
              <span>{item}</span>
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--cobalt)]"
                aria-hidden="true"
              />
            </span>
          ))}
        </div>
      </div>

      {/* What I Build */}
      <div className="mx-auto max-w-[1200px] px-5 pt-16 pb-8 sm:px-8 sm:pt-20">
        <div data-reveal className="max-w-2xl">
          <h2 className="font-display text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.08] tracking-[-0.025em] text-[var(--ink)]">
            What I Build{' '}
            <span className="font-light text-[var(--ink-muted)]">End To End</span>
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-[var(--ink-muted)]">
            From database schema and API architecture to native mobile screens and AI
            pipelines that stay fast under real student and team usage.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {CAPABILITIES.map((cap) => (
            <article
              key={cap.id}
              data-cap-card
              className="hover-lift flex flex-col justify-between rounded-3xl border border-[var(--line)] bg-white p-6"
            >
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--cobalt-soft)]">
                  <CapabilityIcon kind={cap.icon} />
                </div>
                <h3 className="mt-5 font-display text-[21px] font-bold tracking-[-0.02em] text-[var(--ink)]">
                  {cap.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--ink-muted)]">
                  {cap.description}
                </p>
              </div>
              <p className="font-mono-code mt-6 border-t border-[var(--line)] pt-4 text-[12px] font-medium text-[var(--ink-muted)]">
                {cap.stackNote}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
