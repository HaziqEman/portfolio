import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Building2,
  Calendar,
  Clock,
  ExternalLink,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Lock,
  Maximize2,
  MessageSquare,
  ShieldCheck,
  X,
} from 'lucide-react';
import { LARAVEL_ARCHITECTURE } from '../data/portfolioData';
import { useSectionReveal } from '../lib/gsap';

const LIVE_BASE_URL = 'https://elogbooksystem-5mov.onrender.com';

type PortalRole = 'student' | 'lecturer' | 'supervisor' | 'admin';
type StudentScreenId =
  | 'dashboard'
  | 'logbooks'
  | 'calendar'
  | 'attendance'
  | 'messages'
  | 'pdf';

interface ScreenEntry {
  id: string;
  label: string;
  path: string;
  image?: string;
  isPdf?: boolean;
  caption: string;
  icon: typeof LayoutDashboard;
}

const STUDENT_SCREENS: Record<StudentScreenId, ScreenEntry> = {
  dashboard: {
    id: 'dashboard',
    label: 'Dashboard',
    path: '/student/dashboard',
    image: '/web-screens/student-dashboard.png',
    caption:
      'Live Student Dashboard showing Week 11 progress, attendance timer, assigned Dr. Aina Rahman & Encik Farid Hakim, and collapsible Daily Brief.',
    icon: LayoutDashboard,
  },
  logbooks: {
    id: 'logbooks',
    label: 'Logbook',
    path: '/student/logbooks',
    image: '/web-screens/student-logbooks.png',
    caption:
      'Weekly logbook planner with customizable working days, supervisor status badges, AI writing assistant, and PyTorch quality checks.',
    icon: BookOpen,
  },
  calendar: {
    id: 'calendar',
    label: 'Calendar',
    path: '/student/calendar',
    image: '/web-screens/student-calendar.png',
    caption:
      'Full-month internship calendar tracking attendance, logbook entries, daily notes, tasks, and custom drag-and-drop stickers.',
    icon: Calendar,
  },
  attendance: {
    id: 'attendance',
    label: 'Attendance',
    path: '/student/attendance',
    image: '/web-screens/student-attendance.png',
    caption:
      'Real-time Malaysia-time clock-in tracker with monthly totals, workplace mode, leave/MC tracking, and weekly history table.',
    icon: Clock,
  },
  messages: {
    id: 'messages',
    label: 'Messages',
    path: '/student/messages',
    image: '/web-screens/student-messages.png',
    caption:
      'Scoped two-partner messaging between the student, assigned lecturer, and company supervisor with real-time delivery.',
    icon: MessageSquare,
  },
  pdf: {
    id: 'pdf',
    label: 'Appendix A PDF',
    path: '/student/logbooks/pdf',
    isPdf: true,
    caption:
      'Exact DomPDF Appendix A export with retrieved UiTM crest, cover metadata tables, embedded work photos, and supervisor-only verification.',
    icon: FileText,
  },
};

const ROLE_SCREENS: Record<Exclude<PortalRole, 'student'>, ScreenEntry> = {
  lecturer: {
    id: 'lecturer',
    label: 'Lecturer Panel',
    path: '/lecturer/dashboard',
    image: '/web-screens/lecturer-dashboard.png',
    caption:
      'Faculty Evaluator dashboard tracking assigned student progress, overdue logbooks, attendance alerts, and supervisor marks.',
    icon: GraduationCap,
  },
  supervisor: {
    id: 'supervisor',
    label: 'Supervisor Queue',
    path: '/supervisor/dashboard',
    image: '/web-screens/supervisor-dashboard.png',
    caption:
      'Industry Supervisor workspace for Encik Farid Hakim to review submitted weeks, validate entries, assign tasks, and score evaluations.',
    icon: ShieldCheck,
  },
  admin: {
    id: 'admin',
    label: 'Admin Universities',
    path: '/admin/universities',
    image: '/web-screens/admin-universities.png',
    caption:
      'Admin console managing verified universities (real UiTM crest), user accounts, profile change requests, rubrics, and reports.',
    icon: Building2,
  },
};

const ROLE_LABELS: Record<PortalRole, string> = {
  student: 'Student',
  lecturer: 'Lecturer',
  supervisor: 'Supervisor',
  admin: 'Admin',
};

export function LaravelBrowserSection() {
  const [role, setRole] = useState<PortalRole>('student');
  const [studentView, setStudentView] = useState<StudentScreenId>('dashboard');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  const activeScreen: ScreenEntry =
    role === 'student' ? STUDENT_SCREENS[studentView] : ROLE_SCREENS[role];

  useEffect(() => {
    if (!lightboxOpen) {
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  return (
    <section
      id="laravel-portal"
      ref={sectionRef}
      className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20"
    >
      <div data-reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-[13.5px] font-semibold text-[var(--cobalt)]">
            Catat Web Platform · Real Laravel Screens
          </p>
          <h2 className="font-display mt-2 text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.06] tracking-[-0.025em] text-[var(--ink)]">
            Real Laravel{' '}
            <span className="font-light text-[var(--ink-muted)]">
              Four-Role Web Portal
            </span>
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-[var(--ink-muted)]">
            Genuine 2× Retina screenshots captured directly from the Catat Laravel Blade
            and Livewire app across Student, Lecturer, Supervisor, and Admin workspaces.
          </p>
        </div>

        {/* Role Switcher */}
        <div
          role="tablist"
          aria-label="Portal role switcher"
          className="inline-flex flex-wrap rounded-2xl border border-[var(--line)] bg-white p-1 shadow-sm"
        >
          {(['student', 'lecturer', 'supervisor', 'admin'] as PortalRole[]).map((r) => (
            <button
              key={r}
              type="button"
              role="tab"
              aria-selected={role === r}
              onClick={() => setRole(r)}
              className={`press-btn min-h-[40px] rounded-xl px-3.5 text-[13px] font-semibold ${
                role === r
                  ? 'bg-[var(--cobalt)] text-white shadow-sm'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {ROLE_LABELS[r]}
            </button>
          ))}
        </div>
      </div>

      {/* Student Module Tabs */}
      {role === 'student' ? (
        <div
          data-reveal
          role="tablist"
          aria-label="Student portal pages"
          className="mt-5 flex flex-wrap gap-2"
        >
          {(Object.keys(STUDENT_SCREENS) as StudentScreenId[]).map((id) => {
            const tab = STUDENT_SCREENS[id];
            const Icon = tab.icon;
            const active = studentView === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStudentView(id)}
                className={`press-btn inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 text-[13px] font-semibold ${
                  active
                    ? 'border-[var(--ink)] bg-[var(--ink)] text-white shadow-sm'
                    : 'border-[var(--line)] bg-white text-[var(--ink-muted)] hover:border-slate-300 hover:text-[var(--ink)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      ) : null}

      {/* macOS-style Desktop Browser Frame */}
      <div
        data-reveal
        className="mt-5 overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-[0_32px_70px_-28px_rgba(15,23,42,0.24)]"
      >
        {/* Browser Chrome */}
        <div className="flex flex-wrap items-center gap-3 border-b border-[var(--line)] bg-slate-100/90 px-4 py-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-rose-400" />
            <span className="h-3 w-3 rounded-full bg-amber-400" />
            <span className="h-3 w-3 rounded-full bg-emerald-400" />
          </div>

          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[12px] text-[var(--ink-muted)]">
            <Lock className="h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
            <span className="font-mono-code truncate">
              {LIVE_BASE_URL}
              {activeScreen.path}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {!activeScreen.isPdf && activeScreen.image ? (
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Inspect screenshot fullscreen"
                className="press-btn inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 text-[12px] font-semibold text-[var(--ink)] hover:bg-slate-50"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Zoom</span>
              </button>
            ) : null}

            <a
              href={LIVE_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="press-btn inline-flex min-h-[34px] items-center gap-1.5 rounded-full bg-[var(--nav-dark)] px-3.5 text-[12px] font-semibold text-white hover:bg-slate-800"
            >
              <span>Open Live App</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Real 2x Retina Laravel Screen OR Scrollable Appendix A PDF */}
        {activeScreen.isPdf ? (
          <div className="bg-[#E5E7EB]">
            <div className="flex items-center justify-between border-b border-slate-300 bg-white px-4 py-2.5 text-[12px]">
              <span className="font-bold text-[var(--ink)]">
                Week_11_Logbook_Haziq_Aiman.pdf
              </span>
              <span className="rounded-full bg-[var(--emerald-soft)] px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                Appendix A · UiTM
              </span>
            </div>
            <div className="max-h-[620px] overflow-y-auto p-4 sm:p-6">
              <img
                src="/screens/09p-pdf-pages.png"
                alt="Exported Appendix A Practical Training Logbook PDF"
                className="mx-auto block w-full max-w-[480px] rounded-lg shadow-lg"
              />
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Zoom ${activeScreen.label} screenshot`}
            className="group relative block w-full overflow-hidden bg-slate-50 text-left"
          >
            <img
              src={activeScreen.image}
              alt={`Real Catat Laravel ${ROLE_LABELS[role]} ${activeScreen.label} screen`}
              className="block h-auto w-full object-cover object-top"
            />
            <span className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-slate-900/80 px-3 py-1.5 text-[12px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Click to zoom</span>
            </span>
          </button>
        )}

        {/* Caption Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] bg-white px-5 py-3.5 text-[13px] text-[var(--ink-muted)]">
          <p className="max-w-3xl">{activeScreen.caption}</p>
          <span className="rounded-full bg-[var(--cobalt-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--cobalt)]">
            Real 2× Laravel UI
          </span>
        </div>
      </div>

      {/* Architecture Strip */}
      <div
        data-reveal
        className="mt-5 flex flex-wrap items-center justify-center gap-2"
        aria-label="Catat Laravel architecture stack"
      >
        {LARAVEL_ARCHITECTURE.map((tech) => (
          <span
            key={tech}
            className="font-mono-code rounded-full border border-[var(--line)] bg-white px-3.5 py-1.5 text-[12px] font-medium text-[var(--ink-muted)]"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && activeScreen.image ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeScreen.label} fullscreen preview`}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] max-w-[1360px] overflow-auto rounded-2xl bg-white shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--line)] bg-white px-4 py-3">
              <div className="min-w-0">
                <p className="truncate font-display text-[16px] font-bold text-[var(--ink)]">
                  {ROLE_LABELS[role]} · {activeScreen.label}
                </p>
                <p className="font-mono-code truncate text-[11.5px] text-[var(--ink-muted)]">
                  {LIVE_BASE_URL}
                  {activeScreen.path}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close fullscreen preview"
                className="press-btn inline-flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-white text-[var(--ink)] hover:bg-slate-50"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <img
              src={activeScreen.image}
              alt={`Catat Laravel ${ROLE_LABELS[role]} ${activeScreen.label} fullscreen`}
              className="block h-auto w-full"
            />
          </div>
        </div>
      ) : null}
    </section>
  );
}
