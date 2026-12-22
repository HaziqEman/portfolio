export interface MobileChapter {
  id: string;
  label: string;
  start: number;
  end: number;
  headline: string;
  description: string;
  interactiveState:
    | 'dashboard'
    | 'dailyBrief'
    | 'clockin-success'
    | 'quickNote'
    | 'calendar'
    | 'logbook-merge'
    | 'pdfExport'
    | 'chat'
    | 'memories';
}

export const MOBILE_CHAPTERS: MobileChapter[] = [
  {
    id: 'splash',
    label: 'Splash',
    start: 0,
    end: 3.7,
    headline: 'Catat Mobile — 3× Retina Flutter UI',
    description:
      'HD vector splash introducing Haziq Aiman’s real-world internship companion built for UiTM Kampus Perlis, Arau.',
    interactiveState: 'dashboard',
  },
  {
    id: 'dailyBrief',
    label: 'Daily Brief',
    start: 3.7,
    end: 6.7,
    headline: 'Draggable Daily Brief Icon',
    description:
      'Edge-snapping floating shortcut keeping logbook reminders and Encik Farid Hakim’s deadlines one tap away.',
    interactiveState: 'dailyBrief',
  },
  {
    id: 'attendance',
    label: 'Attendance',
    start: 6.7,
    end: 10.1,
    headline: 'One-Tap Clock In & Live Shift Timer',
    description:
      'Workplace check-in triggers animated success feedback and runs a live shift timer across the workday.',
    interactiveState: 'clockin-success',
  },
  {
    id: 'quickNote',
    label: 'Quick Note',
    start: 10.1,
    end: 13.7,
    headline: 'Centered Voice & Photo Quick Note',
    description:
      'Capture desk photos and voice recaps with auto-timestamping, pinned straight into today’s calendar strip.',
    interactiveState: 'quickNote',
  },
  {
    id: 'calendar',
    label: 'Calendar',
    start: 13.7,
    end: 19.9,
    headline: 'Month, Week & Strip Morphs',
    description:
      'Smooth 30fps Flutter transitions between Month, Week, and Strip views gliding into workspace photos and 30s video memory previews.',
    interactiveState: 'calendar',
  },
  {
    id: 'logbook',
    label: 'AI Logbook',
    start: 19.9,
    end: 25.7,
    headline: 'Merge Calendar Notes & AI Draft',
    description:
      'Merge daily photos into the composer, type rough bullets, and let Gemini draft a polished Netcentric Computing entry.',
    interactiveState: 'logbook-merge',
  },
  {
    id: 'pdfExport',
    label: 'PDF Export',
    start: 25.7,
    end: 31.2,
    headline: 'Appendix A UiTM PDF Export',
    description:
      'Select University Teknologi MARA (UITM) with real logo retrieval and export a supervisor-verified Appendix A PDF report.',
    interactiveState: 'pdfExport',
  },
  {
    id: 'chat',
    label: 'Chat',
    start: 31.2,
    end: 36.2,
    headline: 'Real-Time Lecturer Messaging',
    description:
      'Share real testing photos, type updates live, and receive reply-quoted feedback directly from Dr. Aina Rahman.',
    interactiveState: 'chat',
  },
  {
    id: 'memories',
    label: 'Memories',
    start: 36.2,
    end: 41.0,
    headline: 'Profile & Internship Memories Grid',
    description:
      'Northstar Digital profile paired with a smooth gallery of real office photos and video clip thumbnails.',
    interactiveState: 'memories',
  },
];
