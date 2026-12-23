export const PROFILE = {
  name: 'Muhammad Haziq Aiman bin Bahari',
  shortName: 'Haziq Aiman',
  handle: 'Ziqq',
  githubHandle: 'HaziqEman',
  role: 'Full-Stack Web, Mobile & AI Engineer',
  headlineLead: 'Software Systems',
  headlineAccent: 'Built For Real Workflows',
  summary:
    'Computer Science (Netcentric Computing) student at UiTM (CGPA 3.82) shipping Laravel platforms, Flutter apps, and applied AI tools. NASA Space Apps 2026 Bronze Award winner and CPT certified.',
  location: 'Open to roles in Kuala Lumpur & Selangor',
  email: 'aziqa252@gmail.com',
  githubUrl: 'https://github.com/HaziqEman',
  resumeUrl: '/Haziq-Aiman-Resume.pdf',
  avatarUrl: '/photos/me-portrait.jpg',
  aresUrl: '/photos/nasa.jpg',
  deskPhotoUrl: '/photos/work-coding.jpg',
  standupPhotoUrl: '/photos/work-standup.jpg',
  mobileTestPhotoUrl: '/photos/work-mobile-test.jpg',
  campusPhotoUrl: '/photos/campus-uitm.jpg',
  uitmLogoUrl: '/photos/uitm-logo.png',
  catatIconUrl: '/catat-icon.png',
  laravelPreviewUrl: '/web-screens/student-dashboard.png',
  mindvaultUrl: '/photos/mv.png',
  androidApkUrl: '/downloads/catat-android.apk',
  androidApkSize: '84.3 MB',
  livePwaUrl: 'https://elogbooksystem-5mov.onrender.com',
} as const;

export const TICKER_ITEMS = [
  'Laravel 13',
  'Flutter Mobile',
  'React',
  'Livewire',
  'FastAPI',
  'PyTorch',
  'Gemini API',
  'Ollama RAG',
  'Neon PostgreSQL',
  'Tailwind CSS',
  'TypeScript',
  'Web Push & PWA',
] as const;

export interface CapabilityItem {
  id: string;
  icon: 'server' | 'smartphone' | 'cpu';
  title: string;
  description: string;
  stackNote: string;
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'web',
    icon: 'server',
    title: 'Full-Stack Web Systems',
    description:
      'Role-protected Laravel portals, Livewire workflows, REST APIs, real-time messaging, and automated Appendix A PDF and Excel reports.',
    stackNote: 'Laravel · Livewire · React · PostgreSQL',
  },
  {
    id: 'mobile',
    icon: 'smartphone',
    title: 'Cross-Platform Mobile & PWA',
    description:
      'Flutter internship apps paired with installable PWAs, local-first media caching, smooth calendar morphs, and VAPID Web Push alerts.',
    stackNote: 'Flutter · Kotlin · PWA · Web Push',
  },
  {
    id: 'ai-security',
    icon: 'cpu',
    title: 'Applied AI & Security',
    description:
      'Python FastAPI microservices running fine-tuned multilingual transformers, local Ollama Qwen RAG pipelines, and CPT-informed testing.',
    stackNote: 'FastAPI · PyTorch · Ollama · CPT',
  },
];

export const LARAVEL_ARCHITECTURE = [
  'Laravel 13',
  'Livewire',
  'Neon PostgreSQL',
  'FastAPI + PyTorch',
  'Gemini API',
  'DomPDF',
] as const;

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  badge?: string;
  summary: string;
  highlights: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  liveUrl?: string;
  repoUrl?: string;
  repoLabel?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'mindvault',
    title: 'MindVault — AI Personal Knowledge Assistant',
    category: 'Personal AI Project',
    summary:
      'Document assistant that ingests uploads, generates semantic embeddings, and answers grounded questions with a local Qwen model and knowledge graph.',
    highlights: [
      'Semantic search powered by Sentence Transformers and FastAPI',
      'Local Ollama Qwen RAG pipeline grounded in uploaded source files',
      'Entity and concept knowledge graph for graph-enhanced retrieval',
    ],
    stack: ['Laravel', 'React', 'Python', 'FastAPI', 'Sentence Transformers', 'Ollama', 'MySQL'],
    image: '/photos/mv.png',
    imageAlt: 'Structured planning whiteboard representing MindVault knowledge graph workflows',
    liveUrl: 'https://mindvault-l6y2.onrender.com',
    repoUrl: 'https://github.com/HaziqEman/mindvault',
    repoLabel: 'GitHub Repo',
  },
  {
    id: 'ares',
    title: 'A.R.E.S. Tactical EVA Navigator',
    category: 'NASA Space Apps Challenge 2026',
    badge: 'Bronze Award',
    summary:
      'Mars spacewalk map and safety planner for a 1 km square of Jezero Crater using USGS HiRISE terrain slope hazards and dynamic route planning.',
    highlights: [
      'A* route planning avoiding steep terrain hazards derived from HiRISE data',
      'Simulated oxygen budgeting, emergency rerouting, and rover image feed',
      'Built in a team during the 14–15 Nov 2026 NASA Space Apps hackathon',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'JavaScript', 'Leaflet', 'Python', 'Vercel'],
    image: '/photos/nasa.jpg',
    imageAlt: 'Modern engineering workspace representing A.R.E.S. mission planning interface',
    liveUrl: 'https://mars-bar.vercel.app',
    repoUrl: 'https://github.com/Ac-Ey/mars_bar',
    repoLabel: 'GitHub Repo',
  },
  {
    id: 'hazard-reporter',
    title: 'Hazard Reporter',
    category: 'Group Project',
    summary:
      'Community hazard reporting Android app paired with a Laravel 12 admin dashboard and map-based incident triage.',
    highlights: [
      'Native Kotlin (MVVM) mobile reporting client with geolocation capture',
      'Laravel 12 admin dashboard displaying mapped hazard pins',
      'Google Maps SDK and Geocoding API integration for accurate addressing',
    ],
    stack: ['Kotlin (MVVM)', 'Laravel 12', 'Google Maps SDK', 'Geocoding API'],
    image: '/photos/hz.png',
    imageAlt: 'Testing a mobile mapping dashboard on a smartphone at a developer desk',
    repoUrl: 'https://github.com/HaziqEman/HazardApp',
    repoLabel: 'GitHub Repo',
  },
  {
    id: 'zakat-calc',
    title: 'Zakat Gold Calculator',
    category: 'Android Utility',
    summary:
      'Lightweight Java Android application helping users calculate gold Zakat obligations quickly with clear input guidance.',
    highlights: [
      'Straightforward weight and gold type input workflow',
      'Instant payable calculation built cleanly for mobile use',
      'Open-source repository on GitHub',
    ],
    stack: ['Java', 'Android'],
    image: '/photos/zakat.png',
    imageAlt: 'University academic environment where Android coursework project was built',
    repoUrl: 'https://github.com/HaziqEman/Zakat-Gold-Calculator-App',
    repoLabel: 'GitHub Repo',
  },
];

export const ABOUT_METRICS = [
  { value: '3.82', label: 'Current CGPA (UiTM)' },
  { value: 'CPT', label: 'CyberSecurity Malaysia' },
  { value: '5', label: 'Featured Shipped Systems' },
] as const;

export interface ToolkitGroup {
  title: string;
  items: string[];
}

export const TOOLKIT: ToolkitGroup[] = [
  {
    title: 'Languages',
    items: ['PHP', 'Python', 'C#', 'JavaScript', 'Kotlin', 'Java', 'C++', 'SQL', 'HTML', 'CSS'],
  },
  {
    title: 'Frameworks & Libraries',
    items: [
      'Laravel',
      'Livewire',
      'Flutter',
      '.NET 8',
      'Entity Framework Core',
      'React',
      'Tailwind CSS',
      'Vite',
      'FastAPI',
    ],
  },
  {
    title: 'AI / Machine Learning',
    items: [
      'PyTorch',
      'scikit-learn',
      'Hugging Face',
      'sentence-transformers',
      'pandas',
      'Gemini API',
      'Ollama',
      'RAG',
    ],
  },
  {
    title: 'Tools & Databases',
    items: [
      'Git',
      'GitLab',
      'Docker',
      'PostgreSQL (Neon)',
      'MySQL',
      'SQL Server',
      'SQLite',
      'Postman',
      'Swagger',
      'Google Maps SDK',
    ],
  },
];

export const EDUCATION = [
  {
    period: 'Sep 2025 – Present',
    title: 'Bachelor of Computer Science (Hons.) in Netcentric Computing',
    institution: 'Universiti Teknologi MARA (UiTM)',
    detail: 'Current CGPA: 3.82',
  },
  {
    period: 'Oct 2022 – Mar 2025',
    title: 'Diploma in Computer Science',
    institution: 'UiTM Cawangan Perak, Kampus Tapah',
    detail: 'CGPA: 3.60',
  },
] as const;

export const EXPERIENCE = [
  {
    period: 'Sep 2024 – Feb 2025',
    title: 'Web Developer Intern',
    company: '2en Apps Sdn. Bhd., Cyberjaya',
    tech: 'C# · .NET 8 · Entity Framework Core · SQL Server · Open XML SDK · Swagger · Postman · GitLab',
    bullets: [
      'Generated EF Core data models from SQL Server with EF Core Power Tools and validated keys, types, and seed data.',
      'Built a C# Open XML SDK tool to extract Business Requirement Specification tables from Word into Excel.',
      'Tested REST APIs in Swagger, bulk-updated GitLab issues via Postman, and supported system design and scheduling.',
    ],
  },
] as const;

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  meta: string;
  category: 'Certification' | 'Award' | 'Hackathon';
  previewUrl: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cpt',
    title: 'Certified Penetration Tester (CPT)',
    issuer: 'CyberSecurity Malaysia (Global ACE)',
    meta: 'No. GAS-CPT-480 · 02 Apr 2026 – 02 Apr 2029',
    category: 'Certification',
    previewUrl: '/certs/cpt-cybersecurity-malaysia.jpg',
  },
  {
    id: 'nasa-bronze',
    title: 'NASA Space Apps Kuala Lumpur 2026 — Bronze Award',
    issuer: 'NASA International Space Apps Challenge',
    meta: '14 – 15 Nov 2026',
    category: 'Award',
    previewUrl: '/certs/nasa-space-apps-bronze-2026.jpg',
  },
  {
    id: 'nasa-galactic',
    title: 'NASA Space Apps Challenge — Galactic Problem Solver',
    issuer: 'NASA Space Apps Challenge',
    meta: '14 – 15 Nov 2026',
    category: 'Hackathon',
    previewUrl: '/certs/nasa-galactic-problem-solver-2026.jpg',
  },
  {
    id: 'krifth',
    title: 'Krifth Hackathon 2026 — Storefront Themes & AI Agents',
    issuer: 'Krifth Hackathon (Team Lobster Snipers)',
    meta: 'No. KRF-HK26-84046 · 31 Oct – 3 Nov 2026',
    category: 'Hackathon',
    previewUrl: '/certs/krifth-hackathon-2026.png',
  },
  {
    id: 'cisco-iot',
    title: 'Introduction to IoT and Digital Transformation',
    issuer: 'Cisco Networking Academy (UiTM Perlis)',
    meta: '15 Feb 2026',
    category: 'Certification',
    previewUrl: '/certs/cisco-iot-digital-transformation.jpg',
  },
  {
    id: 'cisco-ccna',
    title: 'CCNA: Introduction to Networks',
    issuer: 'Cisco Networking Academy (UiTM Perlis)',
    meta: '14 Oct 2025',
    category: 'Certification',
    previewUrl: '/certs/cisco-ccna-networks.jpg',
  },
];
