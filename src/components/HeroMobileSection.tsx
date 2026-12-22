import { useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowDownRight,
  Award,
  BrainCircuit,
  Download,
  LayoutDashboard,
} from 'lucide-react';
import { MOBILE_CHAPTERS } from '../data/mobileChapters';
import { PROFILE } from '../data/portfolioData';
import { REDUCED_MOTION_QUERY, gsap, useGSAP } from '../lib/gsap';
import { CatatPhoneFrame } from './CatatPhoneFrame';

export function HeroMobileSection() {
  const [activeChapter, setActiveChapter] = useState<string>('splash');
  const [connectorSvg, setConnectorSvg] = useState<{
    width: number;
    height: number;
    paths: string[];
  }>({ width: 1100, height: 680, paths: [] });
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const cardTopLeftRef = useRef<HTMLAnchorElement>(null);
  const cardBottomLeftRef = useRef<HTMLAnchorElement>(null);
  const cardTopRightRef = useRef<HTMLAnchorElement>(null);
  const cardBottomRightRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const phone = phoneRef.current;
    if (!stage || !phone) return;

    const updatePaths = () => {
      const width = stage.clientWidth;
      const height = stage.clientHeight;
      if (width < 100 || height < 100) return;

      const phoneLeftX = phone.offsetLeft + 24;
      const phoneRightX = phone.offsetLeft + phone.offsetWidth - 24;
      const phoneUpperY = phone.offsetTop + phone.offsetHeight * 0.34;
      const phoneLowerY = phone.offsetTop + phone.offsetHeight * 0.68;

      const specs: Array<{
        el: HTMLElement | null;
        endX: number;
        endY: number;
        curveDir: number;
      }> = [
        { el: cardTopLeftRef.current, endX: phoneLeftX, endY: phoneUpperY, curveDir: -1 },
        { el: cardBottomLeftRef.current, endX: phoneLeftX, endY: phoneLowerY, curveDir: 1 },
        { el: cardTopRightRef.current, endX: phoneRightX, endY: phoneUpperY, curveDir: -1 },
        { el: cardBottomRightRef.current, endX: phoneRightX, endY: phoneLowerY, curveDir: 1 },
      ];

      const paths: string[] = [];
      for (const { el, endX, endY, curveDir } of specs) {
        if (!el || el.offsetWidth === 0) continue;
        const startX = el.offsetLeft + el.offsetWidth / 2;
        const startY = el.offsetTop + el.offsetHeight / 2;
        const dx = endX - startX;
        const cp1x = startX + dx * 0.45;
        const cp1y = startY + curveDir * 26;
        const cp2x = startX + dx * 0.72;
        const cp2y = endY + curveDir * 12;
        paths.push(
          `M ${startX} ${startY} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${endX} ${endY}`,
        );
      }

      setConnectorSvg({ width, height, paths });
    };

    updatePaths();
    const observer = new ResizeObserver(updatePaths);
    observer.observe(stage);
    observer.observe(phone);
    window.addEventListener('resize', updatePaths);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updatePaths);
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(REDUCED_MOTION_QUERY, () => {
        const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
        tl.from('[data-hero-copy]', {
          opacity: 0,
          y: 18,
          duration: 0.55,
          stagger: 0.08,
          clearProps: 'transform,opacity',
        })
          .from(
            '[data-hero-phone]',
            {
              opacity: 0,
              scale: 0.96,
              y: 22,
              duration: 0.65,
              clearProps: 'transform,opacity',
            },
            '-=0.35',
          )
          .from(
            '[data-orbit-card]',
            {
              opacity: 0,
              y: 18,
              scale: 0.94,
              duration: 0.5,
              stagger: 0.07,
              ease: 'back.out(1.25)',
              clearProps: 'opacity',
            },
            '-=0.38',
          );
      });

      return () => mm.revert();
    },
    { scope: heroRef },
  );

  const chapterMeta =
    MOBILE_CHAPTERS.find((c) => c.id === activeChapter) ?? MOBILE_CHAPTERS[0];

  return (
    <section
      id="top"
      ref={heroRef}
      className="mx-auto mt-4 max-w-[1320px] px-4 sm:px-6"
    >
      <div
        id="mobile-showcase"
        className="relative overflow-hidden rounded-[32px] border border-[var(--line)] bg-[var(--canvas)] px-5 pt-10 pb-12 sm:rounded-[40px] sm:px-10 sm:pt-14 sm:pb-16"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 62%, rgba(47, 91, 255, 0.09) 0%, rgba(250, 250, 247, 0.85) 48%, #fafaf7 100%)',
        }}
      >
        {/* Opening Copy */}
        <div className="mx-auto max-w-[780px] text-center">
          <p
            data-hero-copy
            className="text-[14px] font-semibold text-[var(--cobalt)]"
          >
            {PROFILE.name} · UiTM Netcentric Computing
          </p>

          <h1
            data-hero-copy
            className="font-display mt-3 text-[clamp(36px,5.6vw,64px)] font-bold leading-[1.03] tracking-[-0.03em] text-[var(--ink)]"
          >
            {PROFILE.headlineLead}{' '}
            <span className="font-light text-[var(--ink-muted)]">
              {PROFILE.headlineAccent}
            </span>
          </h1>

          <p
            data-hero-copy
            className="mx-auto mt-5 max-w-[600px] text-[16.5px] leading-[1.6] text-[var(--ink-muted)]"
          >
            {PROFILE.summary}
          </p>

          <div
            data-hero-copy
            className="mt-7 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="#laravel-portal"
              className="press-btn inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--nav-dark)] px-6 text-[14.5px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(15,23,42,0.55)] hover:bg-slate-800"
            >
              <span>Explore Laravel Portal</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              download="Haziq-Aiman-Resume.pdf"
              className="press-btn inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[var(--line)] bg-white px-6 text-[14.5px] font-semibold text-[var(--ink)] hover:border-slate-300 hover:bg-slate-50"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>
        </div>

        {/* Centerpiece Titanium iPhone + 4 Flanking Tilted Showcase Cards */}
        <div
          ref={stageRef}
          className="relative mx-auto mt-10 flex max-w-[1100px] items-center justify-center sm:mt-12"
        >
          {/* Dynamic dashed orbit SVG curves locked to card & phone geometry (desktop only) */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full lg:block"
            viewBox={`0 0 ${connectorSvg.width} ${connectorSvg.height}`}
            fill="none"
          >
            {connectorSvg.paths.map((d, idx) => (
              <path
                key={idx}
                d={d}
                stroke="#CBD5E1"
                strokeWidth="1.75"
                strokeDasharray="6 6"
                strokeLinecap="round"
              />
            ))}
          </svg>

          {/* Left Top Card: Laravel 4-Role Portal */}
          <a
            ref={cardTopLeftRef}
            href="#laravel-portal"
            data-orbit-card
            className="hover-lift absolute top-[72px] left-2 z-10 hidden w-[216px] -rotate-6 rounded-2xl border border-[var(--line)] bg-white p-2.5 shadow-[0_20px_42px_-20px_rgba(15,23,42,0.22)] lg:block xl:left-8"
          >
            <img
              src={PROFILE.laravelPreviewUrl}
              alt="Catat 4-role Laravel web dashboard"
              className="h-[118px] w-full rounded-xl object-cover object-top"
            />
            <div className="mt-2.5 flex items-center gap-2 px-1 pb-0.5">
              <LayoutDashboard className="h-4 w-4 shrink-0 text-[var(--cobalt)]" aria-hidden="true" />
              <div className="min-w-0">
                <p className="truncate text-[12.5px] font-bold text-[var(--ink)]">
                  Laravel 4-Role Portal
                </p>
                <p className="truncate text-[11px] text-[var(--ink-muted)]">
                  Student · SV · Lecturer · Admin
                </p>
              </div>
            </div>
          </a>

          {/* Left Bottom Card: NASA Bronze */}
          <a
            ref={cardBottomLeftRef}
            href="#projects"
            data-orbit-card
            className="hover-lift absolute bottom-[120px] left-4 z-10 hidden w-[210px] rotate-4 rounded-2xl border border-[var(--line)] bg-white p-2.5 shadow-[0_20px_42px_-20px_rgba(15,23,42,0.22)] lg:block xl:left-12"
          >
            <img
              src={PROFILE.aresUrl}
              alt="A.R.E.S. Tactical EVA Navigator Mars map"
              className="h-[112px] w-full rounded-xl object-cover"
            />
            <div className="mt-2.5 flex items-center gap-2 px-1 pb-0.5">
              <Award className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
              <div className="min-w-0">
                <p className="truncate text-[12.5px] font-bold text-[var(--ink)]">
                  A.R.E.S. Navigator
                </p>
                <p className="truncate text-[11px] text-[var(--ink-muted)]">
                  NASA Space Apps · Bronze
                </p>
              </div>
            </div>
          </a>

          {/* Centerpiece Titanium iPhone */}
          <div ref={phoneRef} data-hero-phone className="relative z-10">
            <CatatPhoneFrame
              activeChapter={activeChapter}
              onChapterChange={setActiveChapter}
            />
          </div>

          {/* Right Top Card: MindVault AI RAG */}
          <a
            ref={cardTopRightRef}
            href="#projects"
            data-orbit-card
            className="hover-lift absolute top-[64px] right-2 z-10 hidden w-[216px] rotate-6 rounded-2xl border border-[var(--line)] bg-white p-2.5 shadow-[0_20px_42px_-20px_rgba(15,23,42,0.22)] lg:block xl:right-8"
          >
            <img
              src={PROFILE.mindvaultUrl}
              alt="MindVault Hybrid GraphRAG knowledge graph"
              className="h-[118px] w-full rounded-xl object-cover object-top"
            />
            <div className="mt-2.5 flex items-center gap-2 px-1 pb-0.5">
              <BrainCircuit className="h-4 w-4 shrink-0 text-[var(--cobalt)]" aria-hidden="true" />
              <div className="min-w-0">
                <p className="truncate text-[12.5px] font-bold text-[var(--ink)]">
                  MindVault AI RAG
                </p>
                <p className="truncate text-[11px] text-[var(--ink-muted)]">
                  Ollama Qwen · Graph Retrieval
                </p>
              </div>
            </div>
          </a>

          {/* Right Bottom Card: Get Catat Mobile (Android APK + iOS Note) */}
          <div
            ref={cardBottomRightRef}
            data-orbit-card
            className="hover-lift absolute right-4 bottom-[106px] z-10 hidden w-[228px] -rotate-4 rounded-2xl border border-[var(--line)] bg-white p-3.5 shadow-[0_20px_42px_-20px_rgba(15,23,42,0.22)] lg:block xl:right-10"
          >
            <div className="flex items-center gap-2.5">
              <img
                src={PROFILE.catatIconUrl}
                alt="Catat mobile app icon"
                className="h-10 w-10 shrink-0 rounded-xl border border-slate-200/70 object-cover shadow-sm"
              />
              <div className="min-w-0">
                <p className="truncate text-[13px] font-bold text-[var(--ink)]">
                  Get Catat Mobile
                </p>
                <p className="truncate text-[11px] font-medium text-[var(--ink-muted)]">
                  Android APK · {PROFILE.androidApkSize}
                </p>
              </div>
            </div>

            <a
              href={PROFILE.androidApkUrl}
              download="Catat-Android.apk"
              className="press-btn mt-3 flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--cobalt)] px-3 text-[12px] font-semibold text-white shadow-[0_10px_22px_-12px_rgba(47,91,255,0.7)] hover:bg-blue-700"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Android APK</span>
            </a>

            <p className="mt-2.5 rounded-xl border border-slate-200/80 bg-slate-50 px-2.5 py-2 text-[10.5px] leading-[1.45] text-[var(--ink-muted)]">
              <strong className="font-semibold text-[var(--ink)]">iOS:</strong>{' '}
              App Store upload pending (Apple Developer limit). Use the{' '}
              <a
                href={PROFILE.livePwaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--cobalt)] underline underline-offset-2 hover:text-blue-700"
              >
                Safari PWA
              </a>
              .
            </p>
          </div>
        </div>

        {/* Mobile Chapter Switcher Pills */}
        <div className="mx-auto mt-7 max-w-[780px] text-center">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {MOBILE_CHAPTERS.map((ch) => {
              const isActive = ch.id === activeChapter;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setActiveChapter(ch.id)}
                  className={`press-btn min-h-[36px] rounded-full px-3.5 text-[12.5px] font-semibold ${
                    isActive
                      ? 'bg-[var(--cobalt)] text-white shadow-[0_8px_20px_-10px_rgba(47,91,255,0.6)]'
                      : 'border border-[var(--line)] bg-white text-[var(--ink-muted)] hover:border-slate-300 hover:text-[var(--ink)]'
                  }`}
                >
                  {ch.label}
                </button>
              );
            })}
          </div>
          <p className="mx-auto mt-3 max-w-[540px] text-[13.5px] leading-relaxed text-[var(--ink-muted)]">
            <strong className="font-semibold text-[var(--ink)]">
              {chapterMeta.headline}:
            </strong>{' '}
            {chapterMeta.description}
          </p>
        </div>

        {/* Compact 2x2 Spotlight Strip on Mobile/Tablet (below lg) */}
        <div className="mx-auto mt-8 grid max-w-[560px] grid-cols-2 gap-3 lg:hidden">
          <a
            href="#laravel-portal"
            className="press-btn rounded-2xl border border-[var(--line)] bg-white p-2.5 shadow-sm"
          >
            <img
              src={PROFILE.laravelPreviewUrl}
              alt="Laravel 4-Role Portal"
              className="h-24 w-full rounded-xl object-cover object-top"
            />
            <p className="mt-2 truncate text-[12px] font-bold text-[var(--ink)]">
              Laravel Portal
            </p>
            <p className="truncate text-[11px] text-[var(--ink-muted)]">4-Role Web UI</p>
          </a>
          <a
            href="#projects"
            className="press-btn rounded-2xl border border-[var(--line)] bg-white p-2.5 shadow-sm"
          >
            <img
              src={PROFILE.aresUrl}
              alt="A.R.E.S. NASA Bronze"
              className="h-24 w-full rounded-xl object-cover"
            />
            <p className="mt-2 truncate text-[12px] font-bold text-[var(--ink)]">
              A.R.E.S. EVA
            </p>
            <p className="truncate text-[11px] text-[var(--ink-muted)]">NASA Bronze</p>
          </a>
          <div
            id="mobile-apk-card"
            className="col-span-2 rounded-2xl border border-[var(--line)] bg-white p-3.5 shadow-sm"
          >
            <div className="flex items-center gap-2.5">
              <img
                src={PROFILE.catatIconUrl}
                alt="Catat mobile app icon"
                className="h-10 w-10 shrink-0 rounded-xl border border-slate-200/70 object-cover shadow-sm"
              />
              <div className="min-w-0">
                <p className="text-[13.5px] font-bold text-[var(--ink)]">
                  Get Catat Mobile
                </p>
                <p className="text-[11.5px] font-medium text-[var(--ink-muted)]">
                  Android APK · {PROFILE.androidApkSize}
                </p>
              </div>
            </div>
            <a
              href={PROFILE.androidApkUrl}
              download="Catat-Android.apk"
              className="press-btn mt-3 flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--cobalt)] px-3.5 text-[12.5px] font-semibold text-white shadow-[0_8px_18px_-10px_rgba(47,91,255,0.7)] hover:bg-blue-700"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Android APK</span>
            </a>
            <p className="mt-2.5 border-t border-slate-100 pt-2 text-[11px] leading-[1.45] text-[var(--ink-muted)]">
              <strong className="font-semibold text-[var(--ink)]">iOS:</strong>{' '}
              App Store upload pending (Apple Developer limit) — use the{' '}
              <a
                href={PROFILE.livePwaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--cobalt)] underline underline-offset-2 hover:text-blue-700"
              >
                Safari PWA
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
