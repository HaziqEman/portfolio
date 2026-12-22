import type { RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: no-preference)';

export function useSectionReveal(scopeRef: RefObject<HTMLElement | null>): void {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(REDUCED_MOTION_QUERY, () => {
        const targets = gsap.utils.toArray<HTMLElement>('[data-reveal]');
        targets.forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y: 18,
            duration: 0.52,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: scopeRef },
  );
}

export function useGridStagger(
  scopeRef: RefObject<HTMLElement | null>,
  itemSelector: string,
): void {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(REDUCED_MOTION_QUERY, () => {
        const items = gsap.utils.toArray<HTMLElement>(itemSelector);
        if (!items.length) {
          return;
        }
        gsap.from(items, {
          opacity: 0,
          y: 16,
          scale: 0.96,
          duration: 0.44,
          stagger: { each: 0.06, from: 'start', grid: 'auto' },
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: items[0].parentElement ?? items[0],
            start: 'top 86%',
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: scopeRef },
  );
}

export { gsap, ScrollTrigger, useGSAP };
