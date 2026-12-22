import { useCallback, useEffect, useRef, useState } from 'react';
import {
  FileText,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { MOBILE_CHAPTERS } from '../data/mobileChapters';

export type InteractiveState =
  | 'dashboard'
  | 'dailyBrief'
  | 'clockin-success'
  | 'quickNote'
  | 'calendar'
  | 'logbook-list'
  | 'logbook-merge'
  | 'logbook-empty'
  | 'logbook-ai'
  | 'pdfExport'
  | 'pdfPreview'
  | 'chat'
  | 'profile'
  | 'memories';

interface Hotspot {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  subtle?: boolean;
  onClick: () => void;
}

interface Ripple {
  id: number;
  x: number;
  y: number;
}

interface CatatPhoneFrameProps {
  activeChapter: string;
  onChapterChange: (chapterId: string) => void;
}

const LOGBOOK_DRAFT =
  'implemented oauth2 refresh token and tested mobile sync endpoints today with Encik Farid';
const CHAT_DRAFT = 'P95 latency is down to 135ms! Week 11 ready.';

const DOCK_HIDDEN_STATES: InteractiveState[] = [
  'quickNote',
  'logbook-merge',
  'logbook-empty',
  'logbook-ai',
  'pdfExport',
  'pdfPreview',
  'profile',
  'memories',
];

export function CatatPhoneFrame({
  activeChapter,
  onChapterChange,
}: CatatPhoneFrameProps) {
  const [mode, setMode] = useState<'video' | 'interactive'>('video');
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoLightStatus, setVideoLightStatus] = useState(false);

  const [iState, setIState] = useState<InteractiveState>('dashboard');
  const [iSrc, setISrc] = useState('/screens/01-dashboard.png');
  const [caption, setCaption] = useState(
    '60fps HD demo with vector splash, live typing & tap ripples',
  );
  const [clockedIn, setClockedIn] = useState(false);
  const [iLightStatus, setILightStatus] = useState(false);
  const [typedText, setTypedText] = useState<string | null>(null);
  const [typingStyle, setTypingStyle] = useState<'logbook' | 'chat' | null>(null);
  const [showShimmer, setShowShimmer] = useState(false);
  const [showTypingPill, setShowTypingPill] = useState(false);
  const [logbookReadyForAi, setLogbookReadyForAi] = useState(false);
  const [chatReadyToSend, setChatReadyToSend] = useState(false);
  const [pdfPagePill, setPdfPagePill] = useState<'1 of 2' | '2 of 2'>('1 of 2');
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const videoRef = useRef<HTMLVideoElement>(null);
  const pdfScrollRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<number[]>([]);
  const rafRef = useRef<number | null>(null);
  const rippleIdRef = useRef(0);
  const lastChapterJumpRef = useRef<string>(activeChapter);
  const modeRef = useRef<'video' | 'interactive'>(mode);
  const iStateRef = useRef<InteractiveState>(iState);

  modeRef.current = mode;
  iStateRef.current = iState;

  const clearScheduled = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  useEffect(() => {
    return () => {
      clearScheduled();
    };
  }, [clearScheduled]);

  const spawnRipple = useCallback((x: number, y: number) => {
    rippleIdRef.current += 1;
    const id = rippleIdRef.current;
    setRipples((prev) => [...prev, { id, x, y }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 460);
  }, []);

  const playBurst = useCallback(
    (prefix: string, count: number, intervalMs: number, onDone?: () => void) => {
      clearScheduled();
      let idx = 0;
      const step = () => {
        setISrc(`/screens/${prefix}-${idx}.png`);
        if (idx < count - 1) {
          idx += 1;
          schedule(step, intervalMs);
        } else if (onDone) {
          schedule(onDone, 140);
        }
      };
      step();
    },
    [clearScheduled, schedule],
  );

  const runCalendarGlide = useCallback(() => {
    clearScheduled();
    let frame = 0;
    const step = () => {
      if (iStateRef.current !== 'calendar') {
        return;
      }
      setISrc(`/screens/05-cal-${frame}.png`);
      setILightStatus(frame < 4);
      if (frame < 7) {
        frame += 1;
        schedule(step, 75);
      }
    };
    step();
  }, [clearScheduled, schedule]);

  const runCalendarMorph = useCallback(
    (target: 'month' | 'week' | 'strip', onDone?: () => void) => {
      setILightStatus(true);
      if (target === 'month') {
        clearScheduled();
        setISrc('/screens/05-cal-0.png');
        setCaption('Month view · Tap Week or Strip for real 30fps morphs');
        if (onDone) {
          schedule(onDone, 260);
        }
        return;
      }
      if (target === 'week') {
        setCaption('Morphing Month to Week...');
        playBurst('05-m2w', 8, 42, () => {
          setCaption('Week view · Tap Strip or glide into day notes');
          if (onDone) {
            schedule(onDone, 280);
          }
        });
        return;
      }
      setCaption('Morphing Week to Strip...');
      playBurst('05-w2s', 8, 42, () => {
        setCaption('Strip view · Tap the day sheet to glide into photo & video notes');
        if (onDone) {
          schedule(onDone, 280);
        }
      });
    },
    [clearScheduled, playBurst, schedule],
  );

  const enterInteractiveState = useCallback(
    (next: InteractiveState, opts?: { clockedOverride?: boolean }) => {
      clearScheduled();
      const effectiveClocked = opts?.clockedOverride ?? clockedIn;
      setIState(next);
      setTypedText(null);
      setTypingStyle(null);
      setShowShimmer(false);
      setShowTypingPill(false);
      setLogbookReadyForAi(false);
      setChatReadyToSend(false);
      setPdfPagePill('1 of 2');

      switch (next) {
        case 'dashboard':
          onChapterChange(effectiveClocked ? 'attendance' : 'dailyBrief');
          setISrc(
            effectiveClocked
              ? '/screens/04-dashboard-clocked.png'
              : '/screens/01-dashboard.png',
          );
          setILightStatus(false);
          setCaption(
            effectiveClocked
              ? 'Tap Quick Note, Write Entry, or Haziq avatar'
              : 'Tap Daily Brief, Quick Note, or Clock In',
          );
          break;
        case 'dailyBrief':
          onChapterChange('dailyBrief');
          setISrc('/screens/02-daily-brief.png');
          setILightStatus(false);
          setCaption('Daily Brief open · Tap minimize (−) to close');
          break;
        case 'clockin-success':
          onChapterChange('attendance');
          setISrc('/screens/03-clockin-success.png');
          setILightStatus(false);
          setCaption('Clocked In! Returning to active shift timer...');
          schedule(() => enterInteractiveState('dashboard', { clockedOverride: true }), 1250);
          break;
        case 'quickNote':
          onChapterChange('quickNote');
          setILightStatus(false);
          setCaption('Opening centered Quick Note modal...');
          playBurst('04q', 6, 42, () => {
            setISrc('/screens/04q-filled.png');
            setCaption('Voice recap + photo ready · Tap Save to Calendar');
          });
          break;
        case 'calendar':
          onChapterChange('calendar');
          setISrc('/screens/05-cal-0.png');
          setILightStatus(true);
          setCaption('Tap Month, Week, or Strip for real 30fps morphs');
          break;
        case 'logbook-list':
          onChapterChange('logbook');
          setISrc('/screens/09-logbook-list.png');
          setILightStatus(false);
          setCaption('Saved Week 11 entries · Tap Export PDF or New Entry');
          break;
        case 'logbook-merge':
          onChapterChange('logbook');
          setISrc('/screens/07m-logbook-merge.png');
          setILightStatus(false);
          setCaption('Merge Calendar photo & 30s video memory · Tap Merge selected');
          break;
        case 'logbook-empty':
          onChapterChange('logbook');
          setISrc('/screens/07a-logbook-empty.png');
          setILightStatus(false);
          setCaption('Tap the description box to type a quick draft');
          break;
        case 'logbook-ai':
          onChapterChange('logbook');
          setISrc('/screens/08-logbook-ai-full.png');
          setILightStatus(false);
          setCaption('AI Help drafted a full entry · Tap Submit to view saved list');
          break;
        case 'pdfExport':
          onChapterChange('pdfExport');
          setILightStatus(false);
          setCaption('Opening UiTM University Export sheet...');
          playBurst('09p', 6, 48, () => {
            setCaption('Confirm University Teknologi MARA (UITM) · Tap Save & Export PDF');
          });
          break;
        case 'pdfPreview':
          onChapterChange('pdfExport');
          setILightStatus(false);
          setCaption('Appendix A PDF · Scroll or wait to glide from Cover to Entries');
          schedule(() => {
            const scroller = pdfScrollRef.current;
            if (!scroller || iStateRef.current !== 'pdfPreview') {
              return;
            }
            const max = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
            const t0 = performance.now();
            const dur = 1200;
            const tick = (now: number) => {
              if (iStateRef.current !== 'pdfPreview' || !pdfScrollRef.current) {
                return;
              }
              const p = Math.min(1, (now - t0) / dur);
              const eased = 1 - Math.pow(1 - p, 3);
              pdfScrollRef.current.scrollTop = max * eased;
              if (p < 1) {
                rafRef.current = window.requestAnimationFrame(tick);
              }
            };
            rafRef.current = window.requestAnimationFrame(tick);
          }, 950);
          break;
        case 'chat':
          onChapterChange('chat');
          setISrc('/screens/10a-chat-empty.png');
          setILightStatus(false);
          setCaption('Tap the message pill to type to Dr. Aina Rahman');
          break;
        case 'profile':
          onChapterChange('memories');
          setISrc('/screens/13-profile-memories.png');
          setILightStatus(true);
          setCaption('Real Haziq avatar & KL office cover · Tap Memories tab');
          break;
        case 'memories':
          onChapterChange('memories');
          setISrc('/screens/14-profile-tab-memories.png');
          setILightStatus(true);
          setCaption('Memories gallery with real photos & video badge');
          break;
      }
    },
    [clearScheduled, clockedIn, onChapterChange, playBurst, schedule],
  );

  // Sync external chapter pill click -> active video timestamp or interactive state
  useEffect(() => {
    if (activeChapter === lastChapterJumpRef.current) {
      return;
    }
    lastChapterJumpRef.current = activeChapter;
    const ch = MOBILE_CHAPTERS.find((c) => c.id === activeChapter);
    if (!ch) {
      return;
    }
    if (modeRef.current === 'video' && videoRef.current) {
      videoRef.current.currentTime = ch.start + 0.05;
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    } else if (modeRef.current === 'interactive') {
      enterInteractiveState(ch.interactiveState);
    }
  }, [activeChapter, enterInteractiveState]);

  const switchMode = (nextMode: 'video' | 'interactive') => {
    clearScheduled();
    setMode(nextMode);
    if (nextMode === 'video') {
      setCaption('60fps HD demo with vector splash, live typing & tap ripples');
      videoRef.current?.play().catch(() => {});
      setIsPlaying(true);
    } else {
      videoRef.current?.pause();
      setIsPlaying(false);
      enterInteractiveState('dashboard');
    }
  };

  const handleVideoTimeUpdate = () => {
    if (modeRef.current !== 'video' || !videoRef.current) {
      return;
    }
    const t = videoRef.current.currentTime;
    const ch =
      MOBILE_CHAPTERS.find((c) => t >= c.start && t < c.end) ??
      MOBILE_CHAPTERS[MOBILE_CHAPTERS.length - 1];
    if (ch.id !== activeChapter) {
      lastChapterJumpRef.current = ch.id;
      onChapterChange(ch.id);
    }
    setVideoLightStatus(
      (ch.id === 'calendar' && t < 17.6) || (ch.id === 'memories' && t < 39.6),
    );
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) {
      return;
    }
    if (v.paused) {
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) {
      return;
    }
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const replayVideo = () => {
    const v = videoRef.current;
    if (!v) {
      return;
    }
    v.currentTime = 0;
    v.play().catch(() => {});
    setIsPlaying(true);
  };

  const startTypewriter = (kind: 'logbook' | 'chat') => {
    clearScheduled();
    const target = kind === 'logbook' ? LOGBOOK_DRAFT : CHAT_DRAFT;
    setTypingStyle(kind);
    setTypedText('');
    setCaption(
      kind === 'logbook'
        ? 'Typing draft... then tap AI Help'
        : 'Typing reply... then tap Send',
    );
    let idx = 0;
    const tick = () => {
      idx += 1;
      setTypedText(target.slice(0, idx));
      if (idx < target.length) {
        schedule(tick, kind === 'chat' ? 28 : 22);
      } else if (kind === 'logbook') {
        setLogbookReadyForAi(true);
      } else {
        setChatReadyToSend(true);
      }
    };
    tick();
  };

  const hotspots: Hotspot[] = (() => {
    if (iState === 'dashboard') {
      const list: Hotspot[] = [
        {
          x: 3.5,
          y: 74,
          w: 15,
          h: 8,
          label: 'Open Daily Brief',
          onClick: () => enterInteractiveState('dailyBrief'),
        },
        {
          x: 51,
          y: 41.3,
          w: 40.8,
          h: 5.7,
          label: 'Open Quick Note',
          subtle: true,
          onClick: () => enterInteractiveState('quickNote'),
        },
        {
          x: 5,
          y: 36,
          w: 44,
          h: 6,
          label: 'Write Logbook entry',
          subtle: true,
          onClick: () => enterInteractiveState('logbook-empty'),
        },
        {
          x: 84,
          y: 9.2,
          w: 12,
          h: 5.5,
          label: 'Open Profile',
          subtle: true,
          onClick: () => enterInteractiveState('profile'),
        },
      ];
      if (!clockedIn) {
        list.push({
          x: 4,
          y: 67.8,
          w: 49,
          h: 6.2,
          label: 'Clock in',
          onClick: () => {
            setClockedIn(true);
            enterInteractiveState('clockin-success', { clockedOverride: true });
          },
        });
      }
      return list;
    }
    if (iState === 'dailyBrief') {
      return [
        {
          x: 86,
          y: 24,
          w: 10,
          h: 5.2,
          label: 'Close Daily Brief',
          onClick: () => enterInteractiveState('dashboard'),
        },
      ];
    }
    if (iState === 'quickNote' && iSrc === '/screens/04q-filled.png') {
      return [
        {
          x: 8,
          y: 74,
          w: 84,
          h: 7,
          label: 'Save Quick Note',
          onClick: () => {
            setISrc('/screens/04q-saved.png');
            setCaption('Saved to today’s calendar!');
            schedule(() => enterInteractiveState('dashboard'), 1250);
          },
        },
        {
          x: 82,
          y: 23,
          w: 10,
          h: 5,
          label: 'Close Quick Note',
          subtle: true,
          onClick: () => enterInteractiveState('dashboard'),
        },
      ];
    }
    if (iState === 'calendar') {
      return [
        {
          x: 5.6,
          y: 17.7,
          w: 15.5,
          h: 3.4,
          label: 'Month view',
          subtle: true,
          onClick: () => runCalendarMorph('month'),
        },
        {
          x: 21.1,
          y: 17.7,
          w: 14.3,
          h: 3.4,
          label: 'Week view',
          onClick: () => runCalendarMorph('week'),
        },
        {
          x: 35.5,
          y: 17.7,
          w: 13.1,
          h: 3.4,
          label: 'Strip view',
          onClick: () => runCalendarMorph('strip'),
        },
        {
          x: 10,
          y: 64,
          w: 80,
          h: 16,
          label: 'Glide Calendar up',
          subtle: true,
          onClick: runCalendarGlide,
        },
      ];
    }
    if (iState === 'logbook-list') {
      return [
        {
          x: 53.4,
          y: 9.3,
          w: 19.9,
          h: 3.8,
          label: 'Export PDF',
          onClick: () => enterInteractiveState('pdfExport'),
        },
        {
          x: 4,
          y: 21,
          w: 92,
          h: 8,
          label: 'Open AI Logbook composer',
          subtle: true,
          onClick: () => enterInteractiveState('logbook-merge'),
        },
      ];
    }
    if (iState === 'logbook-merge') {
      return [
        {
          x: 38,
          y: 88,
          w: 56,
          h: 6.5,
          label: 'Merge selected',
          onClick: () => enterInteractiveState('logbook-empty'),
        },
      ];
    }
    if (iState === 'logbook-empty') {
      if (logbookReadyForAi) {
        return [
          {
            x: 5.1,
            y: 62.3,
            w: 20.8,
            h: 3.8,
            label: 'Tap AI Help',
            onClick: () => {
              setShowShimmer(true);
              schedule(() => enterInteractiveState('logbook-ai'), 260);
            },
          },
        ];
      }
      if (typedText === null) {
        return [
          {
            x: 5.1,
            y: 73.3,
            w: 89.8,
            h: 15.8,
            label: 'Type rough draft',
            onClick: () => startTypewriter('logbook'),
          },
        ];
      }
    }
    if (iState === 'logbook-ai') {
      return [
        {
          x: 8,
          y: 92,
          w: 84,
          h: 6.5,
          label: 'View saved Logbook list',
          onClick: () => enterInteractiveState('logbook-list'),
        },
      ];
    }
    if (iState === 'pdfExport') {
      return [
        {
          x: 6,
          y: 88,
          w: 88,
          h: 7,
          label: 'Save & Export PDF',
          onClick: () => enterInteractiveState('pdfPreview'),
        },
        {
          x: 84,
          y: 14,
          w: 12,
          h: 5,
          label: 'Close export sheet',
          subtle: true,
          onClick: () => enterInteractiveState('logbook-list'),
        },
      ];
    }
    if (iState === 'chat') {
      if (chatReadyToSend) {
        return [
          {
            x: 81.8,
            y: 81.6,
            w: 12.3,
            h: 5.7,
            label: 'Send message',
            onClick: () => {
              setTypedText(null);
              setTypingStyle(null);
              setChatReadyToSend(false);
              setISrc('/screens/11-chat-sent.png');
              setShowTypingPill(true);
              setCaption('Dr. Aina Rahman is typing...');
              schedule(() => {
                setShowTypingPill(false);
                setISrc('/screens/12-chat-lecturer-reply.png');
                setCaption('Dr. Aina replied with a synced reply quote!');
              }, 1150);
            },
          },
        ];
      }
      if (typedText === null && !showTypingPill && iSrc === '/screens/10a-chat-empty.png') {
        return [
          {
            x: 19.7,
            y: 82.1,
            w: 41.0,
            h: 5.2,
            label: 'Type message',
            onClick: () => startTypewriter('chat'),
          },
        ];
      }
    }
    if (iState === 'profile') {
      return [
        {
          x: 67,
          y: 60.5,
          w: 30,
          h: 5.5,
          label: 'Open Memories tab',
          onClick: () => enterInteractiveState('memories'),
        },
        {
          x: 2.5,
          y: 7.5,
          w: 13,
          h: 6,
          label: 'Back to Dashboard',
          subtle: true,
          onClick: () => enterInteractiveState('dashboard'),
        },
      ];
    }
    if (iState === 'memories') {
      return [
        {
          x: 2,
          y: 60.5,
          w: 31,
          h: 5.5,
          label: 'Back to Profile tab',
          subtle: true,
          onClick: () => enterInteractiveState('profile'),
        },
        {
          x: 2.5,
          y: 7.5,
          w: 13,
          h: 6,
          label: 'Back to Dashboard',
          subtle: true,
          onClick: () => enterInteractiveState('dashboard'),
        },
      ];
    }
    return [];
  })();

  const lightStatus = mode === 'video' ? videoLightStatus : iLightStatus;
  const showDock = mode === 'interactive' && !DOCK_HIDDEN_STATES.includes(iState);

  return (
    <div className="flex flex-col items-center gap-3.5">
      {/* Mode Switcher */}
      <div
        role="tablist"
        aria-label="Phone preview mode"
        className="inline-flex rounded-full border border-[var(--line)] bg-white p-1 shadow-[0_10px_24px_-14px_rgba(15,23,42,0.16)]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'video'}
          onClick={() => switchMode('video')}
          className={`press-btn min-h-[38px] rounded-full px-4 text-[12.5px] font-semibold ${
            mode === 'video'
              ? 'bg-[var(--ink)] text-white'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          Auto Demo (60fps)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'interactive'}
          onClick={() => switchMode('interactive')}
          className={`press-btn min-h-[38px] rounded-full px-4 text-[12.5px] font-semibold ${
            mode === 'interactive'
              ? 'bg-[var(--ink)] text-white'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          Interactive Mode
        </button>
      </div>

      {/* Titanium iPhone 16 Pro Shell */}
      <div
        className="relative h-[628px] w-[300px] rounded-[48px] p-[9px] sm:h-[664px] sm:w-[318px]"
        style={{
          background:
            'linear-gradient(145deg, #27272a 0%, #52525b 18%, #18181b 50%, #3f3f46 82%, #18181b 100%)',
          boxShadow:
            '0 38px 76px -22px rgba(15, 23, 42, 0.34), 0 18px 36px -16px rgba(47, 91, 255, 0.22), inset 0 0 0 1px rgba(255, 255, 255, 0.22)',
        }}
      >
        <div className="relative h-full w-full overflow-hidden rounded-[40px] bg-[#09090b] p-[3px]">
          <div className="relative h-full w-full overflow-hidden rounded-[37px] bg-white">
            {/* Status Bar */}
            <div
              className={`pointer-events-none absolute top-0 right-0 left-0 z-30 flex h-[40px] items-center justify-between px-5 text-[11px] font-bold transition-colors ${
                lightStatus ? 'text-white' : 'text-[var(--ink)]'
              }`}
            >
              <span>9:41</span>
              <span>5G · 88%</span>
            </div>

            {/* Dynamic Island */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[8px] left-1/2 z-40 h-[24px] w-[92px] -translate-x-1/2 rounded-full bg-[#050507]"
            />

            {/* Video Mode Layer */}
            <video
              ref={videoRef}
              src="/catat-phone-screen-60fps.mp4"
              poster="/screens/01-dashboard.png"
              autoPlay
              muted={isMuted}
              loop
              playsInline
              onTimeUpdate={handleVideoTimeUpdate}
              className={`absolute inset-0 z-10 h-full w-full bg-white object-cover ${
                mode === 'video' ? 'block' : 'hidden'
              }`}
            />

            {/* Interactive Mode Layer */}
            {mode === 'interactive' ? (
              <div className="absolute inset-0 z-20 bg-[#f2f2f7]">
                <img
                  src={iSrc}
                  alt="Catat Mobile interactive screen"
                  draggable={false}
                  className="h-full w-full select-none object-cover"
                />

                {/* Hotspots */}
                {hotspots.map((spot) => (
                  <button
                    key={spot.label}
                    type="button"
                    aria-label={spot.label}
                    title={spot.label}
                    onClick={() => {
                      spawnRipple(spot.x + spot.w / 2, spot.y + spot.h / 2);
                      spot.onClick();
                    }}
                    className={`phone-hotspot ${
                      spot.subtle ? 'subtle' : ''
                    } absolute z-20 rounded-[12px] border-0 bg-transparent p-0`}
                    style={{
                      left: `${spot.x}%`,
                      top: `${spot.y}%`,
                      width: `${spot.w}%`,
                      height: `${spot.h}%`,
                    }}
                  />
                ))}

                {/* Live Typewriter Overlay */}
                {typedText !== null && typingStyle === 'logbook' ? (
                  <div
                    className="pointer-events-none absolute z-25 overflow-hidden rounded-[10px] border-[1.5px] border-[#0058bc] bg-white px-2.5 py-2 text-[10.5px] leading-[1.38] text-[var(--ink)]"
                    style={{ left: '5.1%', top: '73.3%', width: '89.8%', height: '15.8%' }}
                  >
                    {typedText}
                    <span className="typing-caret" />
                  </div>
                ) : null}

                {typedText !== null && typingStyle === 'chat' ? (
                  <div
                    className="pointer-events-none absolute z-25 flex items-center justify-end overflow-hidden whitespace-nowrap rounded-[10px] bg-white px-1.5 text-[9.5px] text-[var(--ink)]"
                    style={{ left: '19.7%', top: '82.1%', width: '41.0%', height: '4.9%' }}
                  >
                    {typedText}
                    <span className="typing-caret" />
                  </div>
                ) : null}

                {showShimmer ? <div className="ai-shimmer" /> : null}

                {showTypingPill ? (
                  <div className="pointer-events-none absolute bottom-[122px] left-3 z-26 rounded-[14px_14px_14px_4px] border border-[var(--line)] bg-white px-3 py-1.5 text-[10px] font-semibold text-[var(--ink-muted)] shadow-md">
                    Dr. Aina is typing...
                  </div>
                ) : null}

                {/* Real Scrollable Appendix A Quick Look PDF Overlay */}
                {iState === 'pdfPreview' ? (
                  <div className="absolute inset-0 z-28 flex flex-col bg-[#E5E7EB]">
                    <div className="flex h-[70px] shrink-0 items-end justify-between border-b border-slate-300 bg-white px-3 pb-2">
                      <button
                        type="button"
                        onClick={() => enterInteractiveState('logbook-list')}
                        className="press-btn text-[11px] font-bold text-[#0058BC]"
                      >
                        Done
                      </button>
                      <span className="truncate px-2 text-[9.5px] font-bold text-[var(--ink)]">
                        Week_11_Logbook_Haziq_Aiman.pdf
                      </span>
                      <span className="text-[9px] font-bold text-emerald-700">PDF</span>
                    </div>
                    <div className="relative flex-1 overflow-hidden">
                      <div
                        ref={pdfScrollRef}
                        onScroll={(e) => {
                          const el = e.currentTarget;
                          const max = Math.max(1, el.scrollHeight - el.clientHeight);
                          setPdfPagePill(el.scrollTop > max * 0.42 ? '2 of 2' : '1 of 2');
                        }}
                        className="absolute inset-0 overflow-y-auto bg-[#E5E7EB]"
                      >
                        <img
                          src="/screens/09p-pdf-pages.png"
                          alt="Appendix A Practical Training Logbook PDF"
                          className="block h-auto w-full"
                        />
                      </div>
                      <div className="pointer-events-none absolute top-2 left-2 rounded-full bg-slate-900/75 px-2.5 py-0.5 text-[9px] font-bold text-white">
                        {pdfPagePill}
                      </div>
                    </div>
                  </div>
                ) : null}

                {/* Dock Hotspots */}
                {showDock ? (
                  <div className="absolute right-[4%] bottom-[3.6%] left-[4%] z-22 grid h-[7.4%] grid-cols-5">
                    <button
                      type="button"
                      aria-label="Logbook tab"
                      onClick={() => enterInteractiveState('logbook-list')}
                    />
                    <button
                      type="button"
                      aria-label="Calendar tab"
                      onClick={() => enterInteractiveState('calendar')}
                    />
                    <button
                      type="button"
                      aria-label="Dashboard tab"
                      onClick={() => enterInteractiveState('dashboard')}
                    />
                    <button
                      type="button"
                      aria-label="Attendance tab"
                      onClick={() => enterInteractiveState('dashboard')}
                    />
                    <button
                      type="button"
                      aria-label="Messages tab"
                      onClick={() => enterInteractiveState('chat')}
                    />
                  </div>
                ) : null}
              </div>
            ) : null}

            {/* Tap Ripples */}
            {ripples.map((r) => (
              <div
                key={r.id}
                className="tap-ripple"
                style={{ left: `${r.x}%`, top: `${r.y}%` }}
              />
            ))}

            {/* Home Indicator */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[6px] left-1/2 z-40 h-[4px] w-[104px] -translate-x-1/2 rounded-full bg-slate-900/25"
            />
          </div>
        </div>
      </div>

      {/* Caption */}
      <p className="min-h-[18px] max-w-[320px] text-center text-[12.5px] font-medium text-[var(--ink-muted)]">
        {caption}
      </p>

      {/* Controls */}
      {mode === 'video' ? (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            className="press-btn inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--line)] bg-white px-3.5 text-[12px] font-semibold text-[var(--ink)] hover:bg-slate-50"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
          <button
            type="button"
            onClick={toggleMute}
            className={`press-btn inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3.5 text-[12px] font-semibold ${
              !isMuted
                ? 'border-[var(--cobalt)] bg-[var(--cobalt)] text-white'
                : 'border-[var(--line)] bg-white text-[var(--ink)] hover:bg-slate-50'
            }`}
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{isMuted ? 'Sound Off' : 'Sound On'}</span>
          </button>
          <button
            type="button"
            onClick={replayVideo}
            className="press-btn inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--line)] bg-white px-3.5 text-[12px] font-semibold text-[var(--ink)] hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Replay</span>
          </button>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setClockedIn(false);
              enterInteractiveState('dashboard', { clockedOverride: false });
            }}
            className="press-btn min-h-[36px] rounded-full border border-[var(--line)] bg-white px-3 text-[11.5px] font-semibold text-[var(--ink)] hover:bg-slate-50"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={() => enterInteractiveState('quickNote')}
            className="press-btn min-h-[36px] rounded-full border border-[var(--line)] bg-white px-3 text-[11.5px] font-semibold text-[var(--ink)] hover:bg-slate-50"
          >
            Quick Note
          </button>
          <button
            type="button"
            onClick={() => {
              enterInteractiveState('calendar');
              schedule(() => {
                runCalendarMorph('week', () => {
                  runCalendarMorph('strip', () => {
                    runCalendarGlide();
                  });
                });
              }, 260);
            }}
            className="press-btn min-h-[36px] rounded-full border border-[var(--line)] bg-white px-3 text-[11.5px] font-semibold text-[var(--ink)] hover:bg-slate-50"
          >
            Calendar Morph
          </button>
          <button
            type="button"
            onClick={() => enterInteractiveState('pdfExport')}
            className="press-btn inline-flex min-h-[36px] items-center gap-1 rounded-full border border-[var(--cobalt)]/30 bg-[var(--cobalt-soft)] px-3 text-[11.5px] font-semibold text-[var(--cobalt)] hover:bg-indigo-100"
          >
            <FileText className="h-3 w-3" aria-hidden="true" />
            <span>PDF Export</span>
          </button>
        </div>
      )}
    </div>
  );
}
