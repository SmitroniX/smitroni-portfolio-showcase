export interface ProjectItem {
  id: string;
  title: string;
  jpMark: string;
  category: 'Systems' | 'Full Stack' | 'Cloud & API' | 'Dev Tools';
  metric: string;
  status: string;
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface SkillDomain {
  id: string;
  title: string;
  jpMark: string;
  score: number;
  summary: string;
  skills: { name: string; level: number; note: string }[];
}

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  location: string;
  badge: string;
  summary: string;
  points: string[];
  tags: string[];
}

export const IDENTITY = {
  firstName: 'ASMIT',
  fullName: 'Asmit Jogdand',
  handle: 'SMITRONIX',
  kanji: '侍',
  kanjiMeaning: 'Code Ronin // Systems Architect',
  role: 'Full-Stack Software Engineer & Native Systems Builder',
  headline:
    'Forging high-throughput microservices, 138 FPS native C++/Java graphics bridges, and zero-telemetry web architectures.',
  bio: 'Computer Engineering undergraduate at Ramrao Adik Institute of Technology (RAIT), Mumbai University (8.65 CGPA). Founding captain of Hack The Box syndicate sudo Unknown (#331386), building battle-tested distributed systems and low-level engines.',
  location: 'Mumbai, India',
  email: 'jogdandasmit@gmail.com',
  resumeUrl: '/resume.pdf',
  availability: 'Available for SWE Internships & Systems Roles',
  socials: {
    github: 'https://github.com/SmitroniX',
    linkedin: 'https://www.linkedin.com/in/asmit-jogdand',
    leetcode: 'https://leetcode.com/u/SmitroniX/',
    hackthebox: 'https://app.hackthebox.com/teams/overview/331386',
  },
  stats: [
    { label: 'Public Repos', value: '52+', detail: 'Open-source GitHub' },
    { label: 'Native Engine', value: '138 FPS', detail: '120Hz GL4ES bridge' },
    { label: 'Cloud Uptime', value: '99.9%', detail: '50K+ active users' },
    { label: 'Academic CGPA', value: '8.65', detail: 'RAIT Mumbai Univ.' },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'shadowlauncher',
    title: 'ShadowLauncher',
    jpMark: '影',
    category: 'Systems',
    metric: '138 FPS • <8ms Touch',
    status: 'Active Engine',
    tagline: 'Native Android C/C++ gaming engine core with GL4ES & LWJGL3 bridges',
    description:
      'Desktop-class game runtime on ARM64 mobile hardware by bypassing JNI overhead with custom OpenGL ES translation pipelines, dynamic heap guards, and raw multi-touch HUDs.',
    highlights: [
      'GL4ES + LWJGL3 native C/C++ graphics bridge hitting 138 FPS on 120Hz panels',
      'Sub-8ms touch-to-photon pipeline with custom gesture bindings',
      'Dynamic RAM allocator eliminating OOM crashes on constrained devices',
    ],
    tech: ['C / C++', 'Java 21', 'Android NDK', 'GL4ES', 'LWJGL3', 'OpenGL ES'],
    githubUrl: 'https://github.com/SmitroniX/ShadowLauncher',
  },
  {
    id: 'dypu-connect',
    title: 'DYPU Connect',
    jpMark: '結',
    category: 'Full Stack',
    metric: 'Campus-Wide Hub',
    status: 'Production',
    tagline: 'Real-time university social network, P2P marketplace & club ecosystem',
    description:
      'End-to-end digital campus platform built for DY Patil University featuring verified student accounts, WebSocket chat, moderated anonymous boards, and peer resource trading.',
    highlights: [
      'Bi-directional WebSocket chat with real-time presence & notifications',
      'Peer-to-peer marketplace for academic notes, books, and hardware',
      'Automated community moderation heuristics & club RSVP workflows',
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'WebSockets', 'MongoDB', 'Tailwind'],
    githubUrl: 'https://github.com/SmitroniX/DYPU-Connect',
    liveUrl: 'https://dypu-connect.netlify.app',
  },
  {
    id: 'smitrix',
    title: 'SmiTriX PWA',
    jpMark: '鍛',
    category: 'Full Stack',
    metric: '1,324 Routines • 0 Telemetry',
    status: 'Production PWA',
    tagline: 'Privacy-first local fitness PWA with biometric WebAuthn passkeys',
    description:
      'Zero-tracking offline-capable progressive web application featuring cryptographic passkey auth, automated 1RM progression matrices, and single-command Docker Compose hosting.',
    highlights: [
      'Hardware-backed WebAuthn biometric passkeys with local-first IndexedDB',
      '1,324 indexed strength movements & automated periodization calculators',
      '100% offline service worker runtime with zero external analytics calls',
    ],
    tech: ['React 19', 'TypeScript', 'WebAuthn', 'IndexedDB', 'Docker Compose'],
    githubUrl: 'https://github.com/SmitroniX/SmiTriX',
  },
  {
    id: 'shadow-api',
    title: 'Shadow_API',
    jpMark: '迅',
    category: 'Cloud & API',
    metric: '<150ms p95 Latency',
    status: 'Production API',
    tagline: 'High-throughput media indexing microservice with Redis edge caching',
    description:
      'Resilient REST aggregation engine scraping and sanitizing multimedia streams across distributed providers with sliding-window rate limits and warm Redis hits under 20ms.',
    highlights: [
      'Multi-provider indexing pipeline backed by Redis cluster caching',
      'Strict payload sanitization and automatic circuit-breaking rate limits',
      'Sub-150ms cold response SLA deployable on serverless or Docker nodes',
    ],
    tech: ['TypeScript', 'Node.js', 'Express', 'Redis', 'Cheerio', 'Vercel'],
    githubUrl: 'https://github.com/SmitroniX/shadow_api',
    liveUrl: 'https://shadowapi-bice.vercel.app',
  },
  {
    id: 'cloud-ide',
    title: 'Code With SmitroniX',
    jpMark: '剣',
    category: 'Dev Tools',
    metric: '9 Live Runtimes',
    status: 'Live Platform',
    tagline: 'Browser Cloud IDE with virtual Windows 11 Java Swing/AWT desktop runner',
    description:
      'Zero-setup engineering workbench executing Java GUI apps, Python, C++, Rust, Go, and TypeScript directly in browser with automated academic lab report PDF generation.',
    highlights: [
      'Draggable virtual window manager rendering live Java Swing/AWT apps',
      'Instant multi-language execution across 9 programming environments',
      'One-click formatted lab report PDF export with captured terminal output',
    ],
    tech: ['React', 'TypeScript', 'PrismJS', 'Virtual WM', 'Tailwind CSS'],
    githubUrl: 'https://github.com/SmitroniX/Code-With-SmitroniX',
  },
  {
    id: 'aniplex',
    title: 'AniDex & AniPlex',
    jpMark: '映',
    category: 'Full Stack',
    metric: '98 Lighthouse',
    status: 'Active Deployment',
    tagline: 'Ad-light OTT anime streaming & manga discovery platform',
    description:
      'Engineered for instant navigation and silky chapter preloading, combining adaptive multi-source streaming proxies with synced Firebase watchlists.',
    highlights: [
      'Adaptive video proxy fallback ensuring uninterrupted playback',
      'Zero-jank manga reader with predictive next-page preloading',
      'Real-time watchlist sync and sub-second Consumet catalog search',
    ],
    tech: ['React', 'Node.js', 'Firebase', 'Consumet API', 'Tailwind CSS'],
    githubUrl: 'https://github.com/SmitroniX/AniPlex',
    liveUrl: 'https://ani-plex.vercel.app',
  },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'languages',
    title: 'Core Languages',
    jpMark: '語',
    score: 94,
    summary: 'Systems, backend, and algorithmic daily drivers.',
    skills: [
      { name: 'Java 21 LTS', level: 96, note: 'JVM tuning, OOP, high-concurrency servers' },
      { name: 'TypeScript / ES6+', level: 94, note: 'Strict full-stack React & Node systems' },
      { name: 'C / C++', level: 90, note: 'Android NDK, JNI bridges, memory control' },
      { name: 'Python & Bash', level: 91, note: 'Security scripting, scrapers, Linux ops' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend & 3D WebGL',
    jpMark: '画',
    score: 92,
    summary: '60 FPS interactive shaders, PWAs, and tactile interfaces.',
    skills: [
      { name: 'React 19 / Next.js', level: 95, note: 'Concurrent UI, 35% fewer re-renders' },
      { name: 'Three.js / GLSL', level: 88, note: 'Custom particle shaders & 3D depth scenes' },
      { name: 'Tailwind CSS', level: 95, note: 'Design systems & responsive layouts' },
      { name: 'PWA & WebAuthn', level: 89, note: 'Biometric passkeys & offline IndexedDB' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Systems',
    jpMark: '核',
    score: 90,
    summary: 'Low-latency APIs, real-time sockets, and native graphics.',
    skills: [
      { name: 'Node.js & Express', level: 93, note: 'REST microservices, 28% latency cut' },
      { name: 'WebSockets & Sharding', level: 92, note: 'Real-time infra serving 50K+ users' },
      { name: 'GL4ES / LWJGL3 / NDK', level: 88, note: '138 FPS ARM64 graphics bridges' },
      { name: 'Spring Boot', level: 83, note: 'Enterprise Java APIs & persistence' },
    ],
  },
  {
    id: 'cloud-sec',
    title: 'Cloud, DevOps & Security',
    jpMark: '守',
    score: 88,
    summary: 'Offensive security captaincy meets 99.9% cloud reliability.',
    skills: [
      { name: 'Docker & AWS EC2/S3', level: 88, note: 'Multi-stage builds & 99.9% uptime' },
      { name: 'Redis, MongoDB & SQL', level: 90, note: 'Sub-150ms caching & indexed schemas' },
      { name: 'Binary Pwn & GLIBC Heap', level: 87, note: 'HTB Captain #331386 • ROP & RE' },
      { name: 'Burp Suite & AppSec', level: 89, note: 'JWT hardening, RBAC & cache audits' },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Web Development Intern',
    org: 'Naviotech Solution Pvt. Ltd.',
    period: 'Jun 2026 — Aug 2026',
    location: 'Remote',
    badge: 'ID: NTSCS2234',
    summary: 'Shipped high-velocity React & Node production modules with measurable performance gains.',
    points: [
      'Slashed unnecessary React 18 & TypeScript UI re-renders by 35% through memoized state boundaries.',
      'Optimized backend REST pipelines, cutting median endpoint latency by 28%.',
      'Hardened JWT authentication, RBAC policies, and strict schema validation across API routes.',
    ],
    tags: ['React 18', 'TypeScript', 'Node.js', 'JWT / RBAC'],
  },
  {
    role: 'Founder & Team Captain',
    org: 'sudo Unknown (HTB Squad #331386)',
    period: 'Sep 2024 — Present',
    location: 'Global / Remote',
    badge: 'HTB #331386',
    summary: 'Leading a multidisciplinary offensive security & competitive CTF syndicate across 7 domains.',
    points: [
      'Captaining seasonal Hack The Box tournaments across Pwn, Web, Crypto, Reverse, Forensics & Cloud.',
      'Published research on GLIBC heap exploitation, safe-linking bypasses, and web cache deception.',
      'Mentored collegiate teammates in binary debugging, exploit scripting, and forensic triage.',
    ],
    tags: ['Binary Pwn', 'GLIBC Heap', 'Reverse Engg', 'Web AppSec'],
  },
  {
    role: 'Plugin Developer & JVM Optimizer',
    org: 'Hypixel Ecosystem',
    period: 'Jan 2024 — Sep 2025',
    location: 'Remote',
    badge: '20.0 TPS',
    summary: 'Engineered low-latency Java server extensions under heavy multiplayer concurrency.',
    points: [
      'Profiled JVM garbage collection and Netty packet batching to sustain locked 20.0 TPS under peak load.',
      'Built custom anti-cheat telemetry listeners and zero-copy event dispatch pipelines.',
    ],
    tags: ['Java 21', 'JVM Tuning', 'Netty', 'Concurrency'],
  },
  {
    role: 'Freelance Systems Engineer',
    org: 'Independent',
    period: '2024 — 2025',
    location: 'Remote',
    badge: '50K+ Users',
    summary: 'Architected sharded automation platforms and cloud scrapers for global clients.',
    points: [
      'Deployed gateway-sharded Discord & automation clusters on AWS EC2 + Redis at 99.9% uptime.',
      'Delivered resilient API aggregators and custom telemetry dashboards.',
    ],
    tags: ['AWS EC2', 'Redis', 'Node.js', 'Python'],
  },
  {
    role: 'B.E. Computer Engineering & Social Wing Lead',
    org: 'RAIT — DY Patil University, Mumbai',
    period: '2025 — 2029',
    location: 'Navi Mumbai, IN',
    badge: 'CGPA 8.65',
    summary: 'Pursuing Computer Engineering while leading technical community operations for 2,500+ students.',
    points: [
      'Maintaining 8.65 CGPA (Sem 1: 8.80, Sem 2: 8.50) alongside open-source systems research.',
      'Coordinated campus engineering workshops, hackathons, and competitive programming circles.',
    ],
    tags: ['Computer Engg', 'Leadership', 'Community'],
  },
];
