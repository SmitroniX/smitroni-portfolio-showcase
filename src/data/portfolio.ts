export interface ArchNode {
  stage: string;
  title: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  jpMark: string;
  category: 'Systems' | 'Full Stack' | 'Cloud & API' | 'Dev Tools';
  featuredSpan?: 'wide' | 'half' | 'normal';
  metric: string;
  status: string;
  tagline: string;
  description: string;
  highlights: string[];
  architecture: {
    summary: string;
    latencyOrSla: string;
    footprint: string;
    nodes: ArchNode[];
  };
  tech: string[];
  githubUrl?: string;
  githubLabel?: string;
  liveUrl?: string;
}

export interface CapabilitySpec {
  id: string;
  title: string;
  jpMark: string;
  tag: string;
  summary: string;
  capabilities: {
    area: string;
    stack: string;
    proof: string;
  }[];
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
  subRole: 'Offensive Security Captain · Cloud & Low-Level Graphics',
  headline:
    'Forging high-throughput microservices, 138 FPS native C++/Java graphics bridges, and zero-telemetry web architectures.',
  bio: 'Computer Engineering undergraduate at Ramrao Adik Institute of Technology (RAIT), DY Patil University, Mumbai (8.65 CGPA). Founding Captain of Hack The Box syndicate sudo Unknown (#331386), building battle-tested distributed systems, browser virtual runtimes, and native ARM64 engines.',
  location: 'Mumbai, India',
  email: 'jogdandasmit@gmail.com',
  resumeUrl: '/resume.pdf',
  websiteUrl: 'https://smitronix.tech',
  availability: 'Open to SWE Internships & Systems Engineering Roles',
  socials: {
    github: 'https://github.com/SmitroniX',
    linkedin: 'https://www.linkedin.com/in/asmit-jogdand',
    leetcode: 'https://leetcode.com/u/SmitroniX/',
    hackerrank: 'https://www.hackerrank.com/jogdandasmit',
    hackthebox: 'https://app.hackthebox.com/teams/overview/331386',
  },
  stats: [
    { label: 'Native Engine', value: '138 FPS', detail: 'GL4ES ARM64 bridge', kanji: '影' },
    { label: 'Cloud & API SLA', value: '99.9%', detail: '<150ms p95 · 50K+ users', kanji: '迅' },
    { label: 'HTB Captain', value: '#331386', detail: 'sudo Unknown CTF Squad', kanji: '守' },
    { label: 'Academic CGPA', value: '8.65', detail: 'RAIT · 60+ Public Repos', kanji: '語' },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'shadowlauncher',
    title: 'ShadowLauncher',
    jpMark: '影',
    category: 'Systems',
    featuredSpan: 'wide',
    metric: '138 FPS • <8ms Touch',
    status: 'Active Engine',
    tagline: 'Native Android ARM64 C/C++ gaming runtime with custom GL4ES & LWJGL3 bridges',
    description:
      'Delivers desktop-class Minecraft Java Edition performance on ARM64 mobile silicon by bypassing JNI bottlenecks with direct OpenGL ES shader translation, dynamic heap guards, and zero-copy multi-touch input pipelines.',
    highlights: [
      'GL4ES + LWJGL3 native C/C++ graphics bridge sustaining 138 FPS on 120Hz mobile displays',
      'Sub-8ms touch-to-photon input dispatch with custom raw pointer gesture bindings',
      'Adaptive JVM + native NDK heap allocator eliminating OOM crashes on constrained RAM devices',
    ],
    architecture: {
      summary: 'Zero-copy JNI pointer bridge linking embedded Java 21 runtime to ARM64 OpenGL ES / Vulkan drivers.',
      latencyOrSla: '138 FPS Peak · <8ms Touch-to-Photon',
      footprint: 'ARM64 NDK · Custom JVM Flags',
      nodes: [
        { stage: '01 // INPUT', title: 'Raw Android MotionEvents', detail: 'Lock-free ring buffer bypassing UI thread jitter' },
        { stage: '02 // RUNTIME', title: 'Embedded Java 21 + LWJGL3', detail: 'Tuned ZGC/G1GC heap bounds & native pointer hooks' },
        { stage: '03 // BRIDGE', title: 'GL4ES C/C++ Shader Translator', detail: 'Desktop GLSL -> OpenGL ES 3.2 pipeline caching' },
        { stage: '04 // GPU', title: 'ARM64 SurfaceFlinger Output', detail: '120Hz/138 FPS frame pacing with thermal throttling guard' },
      ],
    },
    tech: ['C / C++', 'Java 21', 'Android NDK', 'GL4ES', 'LWJGL3', 'OpenGL ES'],
    githubUrl: 'https://github.com/SmitroniX/ShadowLauncher',
  },
  {
    id: 'ghostcli',
    title: 'GhostCLI',
    jpMark: '幽',
    category: 'Dev Tools',
    featuredSpan: 'normal',
    metric: 'Zero-Plaintext Vault',
    status: 'Open Source CLI',
    tagline: 'Unified local credential vault and multi-agent orchestrator for AI & cloud CLIs',
    description:
      'Command-line security vault and workflow router unifying API credentials, profile switching, and environment injection across Gemini, Claude, Codex, and cloud infrastructure toolchains.',
    highlights: [
      'Encrypted local secret storage eliminating plaintext API keys in shell dotfiles and `.env` sprawl',
      'Instant context & provider switching across AI coding agents and cloud deployment profiles',
      'Zero-dependency ergonomic terminal UX with scoped subprocess token injection',
    ],
    architecture: {
      summary: 'Encrypted keyring vault injecting ephemeral scoped secrets directly into child CLI processes.',
      latencyOrSla: '<12ms Subprocess Spawn',
      footprint: 'Node CLI · Encrypted Keyring',
      nodes: [
        { stage: '01 // CLI', title: 'Ghost Command Parser', detail: 'Profile resolution & strict argument validation' },
        { stage: '02 // VAULT', title: 'AEAD Encrypted Secret Store', detail: 'Zero-plaintext disk persistence for API tokens' },
        { stage: '03 // INJECT', title: 'Ephemeral Env Scoper', detail: 'In-memory token injection into spawned child process' },
        { stage: '04 // AUDIT', title: 'Redacted Output Stream', detail: 'Prevents accidental secret leakage in terminal logs' },
      ],
    },
    tech: ['Node.js', 'CLI', 'Cryptography', 'Security', 'Linux'],
    githubUrl: 'https://github.com/SmitroniX/GhostCLI',
  },
  {
    id: 'smitrix',
    title: 'SmiTriX PWA',
    jpMark: '鍛',
    category: 'Full Stack',
    featuredSpan: 'normal',
    metric: '1,324 Routines • 0 Telemetry',
    status: 'Production PWA',
    tagline: 'Local-first biometric fitness & progressive overload PWA with WebAuthn passkeys',
    description:
      'Zero-tracking, offline-capable progressive web platform combining hardware-backed WebAuthn passkey authentication, automated 1RM periodization matrices, and single-command Docker Compose self-hosting.',
    highlights: [
      'Cryptographic WebAuthn biometric passkeys paired with encrypted local-first IndexedDB storage',
      '1,324 indexed strength movements with automated 1RM & volume progression analytics',
      '100% offline Service Worker runtime emitting zero external telemetry or third-party analytics',
    ],
    architecture: {
      summary: 'Offline-first IndexedDB storage engine gated by hardware FIDO2/WebAuthn passkeys.',
      latencyOrSla: '0ms Local Reads · 0 Telemetry',
      footprint: 'Service Worker · Docker Compose',
      nodes: [
        { stage: '01 // AUTH', title: 'FIDO2 / WebAuthn Passkeys', detail: 'Hardware enclave biometric verification' },
        { stage: '02 // STORE', title: 'IndexedDB Transaction Engine', detail: '1,324 movements & offline workout ledger' },
        { stage: '03 // COMPUTE', title: '1RM & Periodization Matrix', detail: 'Client-side progressive overload & fatigue modeling' },
        { stage: '04 // SYNC', title: 'Self-Hosted Docker Node', detail: 'Optional encrypted backup container with zero SaaS lock-in' },
      ],
    },
    tech: ['React 19', 'TypeScript', 'WebAuthn', 'IndexedDB', 'Docker Compose'],
    githubUrl: 'https://github.com/SmitroniX/SmiTriX',
  },
  {
    id: 'cloud-ide',
    title: 'Code With SmitroniX',
    jpMark: '剣',
    category: 'Dev Tools',
    featuredSpan: 'wide',
    metric: '9 Live Runtimes',
    status: 'Live Platform',
    tagline: 'Browser Cloud IDE with virtual Windows 11 Java Swing/AWT desktop window manager',
    description:
      'Zero-setup engineering workbench executing interactive Java Swing/AWT GUI apps, Python, C++, Rust, Go, and TypeScript directly in the browser with one-click academic lab report PDF generation.',
    highlights: [
      'Draggable virtual window manager rendering live interactive Java Swing & AWT GUI frames',
      'Sandboxed multi-language execution across 9 compilers and runtimes with live stdin/stdout',
      'Automated university lab report PDF exporter bundling source code and captured runtime output',
    ],
    architecture: {
      summary: 'Browser virtual window manager paired with isolated multi-language container execution sandboxes.',
      latencyOrSla: '9 Languages · Instant Cold Boot',
      footprint: 'Virtual Desktop WM · PDF Engine',
      nodes: [
        { stage: '01 // EDITOR', title: 'React + Typed AST Workbench', detail: 'Multi-buffer code workspace with syntax diagnostics' },
        { stage: '02 // SANDBOX', title: 'Isolated Polyglot Runners', detail: 'Java 21, C++, Python, Rust, Go, TS execution workers' },
        { stage: '03 // GUI STREAM', title: 'Virtual Swing/AWT Compositor', detail: 'Renders Java desktop windows inside draggable browser frames' },
        { stage: '04 // EXPORT', title: 'Deterministic PDF Generator', detail: 'Compiles formatted engineering lab reports in one click' },
      ],
    },
    tech: ['React', 'TypeScript', 'Virtual WM', 'Java Swing/AWT', 'Tailwind CSS'],
    githubUrl: 'https://github.com/SmitroniX/Code-With-SmitroniX',
  },
  {
    id: 'dypu-connect',
    title: 'DYPU Connect',
    jpMark: '結',
    category: 'Full Stack',
    featuredSpan: 'half',
    metric: 'Campus-Wide Production',
    status: 'Production',
    tagline: 'Real-time university social network, WebSocket chat & P2P campus marketplace',
    description:
      'End-to-end digital campus ecosystem built for DY Patil University featuring verified student identities, bi-directional WebSocket messaging, moderated community boards, and cross-platform Android/Windows clients.',
    highlights: [
      'Bi-directional WebSocket chat rooms with live presence indicators and push notifications',
      'Peer-to-peer student marketplace for engineering textbooks, notes, and lab hardware',
      'Shipped across Web, Android APK, and Windows Desktop installers with automated moderation',
    ],
    architecture: {
      summary: 'Event-driven WebSocket hub and RBAC-hardened REST API serving Web, Android, and Desktop clients.',
      latencyOrSla: '<45ms Socket Fanout · RBAC Auth',
      footprint: 'Web + Android APK + Windows',
      nodes: [
        { stage: '01 // CLIENTS', title: 'React Web + Native Wrappers', detail: 'Unified SPA, Android APK, and Windows Desktop builds' },
        { stage: '02 // GATEWAY', title: 'JWT + Domain-Verified Auth', detail: 'University student verification & role-based permissions' },
        { stage: '03 // REALTIME', title: 'WebSocket Presence & Chat', detail: 'Room multiplexing, typing state, and moderation filters' },
        { stage: '04 // DATA', title: 'MongoDB Indexed Collections', detail: 'Feeds, P2P marketplace listings, and club RSVP graphs' },
      ],
    },
    tech: ['React', 'TypeScript', 'Node.js', 'WebSockets', 'MongoDB', 'Tailwind'],
    githubUrl: 'https://github.com/SmitroniX/DYPU-Connect-Releases',
    githubLabel: 'Releases',
    liveUrl: 'https://dypu-connect.netlify.app',
  },
  {
    id: 'shadow-api',
    title: 'Shadow_API',
    jpMark: '迅',
    category: 'Cloud & API',
    featuredSpan: 'half',
    metric: '<150ms p95 • <20ms Redis',
    status: 'Production API',
    tagline: 'High-throughput media indexing microservice backed by Redis edge caching',
    description:
      'Resilient REST aggregation microservice indexing and sanitizing distributed media metadata with sliding-window rate limiters, circuit breakers, and sub-20ms warm Redis cache hits.',
    highlights: [
      'Distributed multi-provider scraping & normalization pipeline backed by Redis TTL caching',
      'Sliding-window rate limiting, strict schema sanitization, and automatic upstream circuit breaking',
      'Sub-150ms cold p95 response SLA deployable across serverless edge nodes or Docker clusters',
    ],
    architecture: {
      summary: 'Circuit-broken multi-provider aggregator fronted by sliding-window rate limits and Redis edge cache.',
      latencyOrSla: '<20ms Warm · <150ms Cold p95',
      footprint: 'Stateless Node · Redis Edge',
      nodes: [
        { stage: '01 // GUARD', title: 'Sliding-Window Rate Limiter', detail: 'IP + token bucket throttling & request sanitization' },
        { stage: '02 // CACHE', title: 'Redis Edge Read-Through', detail: '<20ms warm payload delivery with stale-while-revalidate' },
        { stage: '03 // BROKER', title: 'Circuit-Broken Scrapers', detail: 'Parallel upstream fanout with automatic timeout failover' },
        { stage: '04 // SCHEMA', title: 'Typed JSON Normalizer', detail: 'Deterministic response contracts & CORS headers' },
      ],
    },
    tech: ['TypeScript', 'Node.js', 'Express', 'Redis', 'Cheerio', 'Vercel'],
    githubUrl: 'https://github.com/SmitroniX/shadow_api',
    liveUrl: 'https://shadowapi-bice.vercel.app',
  },
  {
    id: 'novaplex',
    title: 'NovaPlex Media Engine',
    jpMark: '映',
    category: 'Systems',
    featuredSpan: 'wide',
    metric: '4K UHD • HDR Tonemapping',
    status: 'Active Engine',
    tagline: 'Self-hosted Liquid Glass media server & cinema PWA with real-time 4K transcoding',
    description:
      'High-bitrate self-hosted cinema platform engineered with an Apple Liquid Glass spatial UI, adaptive HLS/DASH streaming pipelines, real-time HDR-to-SDR tonemapping, and multi-device watch-state synchronization.',
    highlights: [
      'Adaptive HLS transcoding pipeline supporting 4K UHD bitstreams and real-time HDR tonemapping',
      'Tactile spatial glass interface with hardware-accelerated backdrop compositing at 60 FPS',
      'Resilient multi-mirror stream failover, subtitle synchronization, and offline PWA caching',
    ],
    architecture: {
      summary: 'Hardware-accelerated HLS segmenter and metadata indexer streaming to a spatial PWA client.',
      latencyOrSla: '4K UHD 60fps · Sub-Second Seek',
      footprint: 'HLS Transcoder · Spatial PWA',
      nodes: [
        { stage: '01 // INGEST', title: 'Media Scanner & Probe', detail: 'Codec/HDR stream inspection & artwork indexing' },
        { stage: '02 // TRANSCODE', title: 'Adaptive HLS + Tonemapper', detail: 'On-demand 4K/1080p segmenting & HDR->SDR color matrix' },
        { stage: '03 // EDGE', title: 'Range-Request Stream Router', detail: 'Zero-buffering byte-range chunks & fallback mirrors' },
        { stage: '04 // CLIENT', title: 'Liquid Glass Cinema PWA', detail: 'Custom HTML5/HLS player with gesture seek & sync' },
      ],
    },
    tech: ['React', 'TypeScript', 'Node.js', 'HLS / 4K', 'PWA', 'Tailwind'],
    githubUrl: 'https://github.com/SmitroniX/NovaPlex',
  },
  {
    id: 'anipixel',
    title: 'Anipixel & SmitCloud',
    jpMark: '雲',
    category: 'Cloud & API',
    featuredSpan: 'normal',
    metric: '98 Lighthouse • Bare-Metal Ops',
    status: 'Open Source',
    tagline: 'Privacy-first streaming frontend & automated Pterodactyl bare-metal cloud installer',
    description:
      'Pairs Anipixel (98-Lighthouse zero-ad TypeScript streaming portal with predictive preloading) alongside SmitCloud-Hosting (automated Linux bare-metal provisioning for Pterodactyl Panel, Wings & Docker).',
    highlights: [
      '98 Lighthouse performance score with predictive route prefetching and adaptive proxy failover',
      'Idempotent Ubuntu/Debian provisioning scripts automating NGINX, SSL, MariaDB & Docker Wings',
      'Zero third-party ad trackers with clean keyboard-first playback navigation',
    ],
    architecture: {
      summary: 'Edge-cached Vite/TypeScript SPA paired with automated Linux container orchestration scripts.',
      latencyOrSla: '98 Lighthouse · Automated TLS',
      footprint: 'Vite SPA + Docker Wings',
      nodes: [
        { stage: '01 // UI', title: 'Vite + TypeScript SPA', detail: 'Instant keyboard navigation & predictive preloading' },
        { stage: '02 // PROXY', title: 'Multi-Mirror Stream Resolver', detail: 'Automatic upstream health checks & clean CORS proxy' },
        { stage: '03 // INFRA', title: 'SmitCloud Bash Provisioner', detail: 'Automated NGINX, Certbot TLS, Docker & Wings setup' },
      ],
    },
    tech: ['TypeScript', 'React', 'Bash', 'Docker', 'NGINX', 'Tailwind'],
    githubUrl: 'https://github.com/SmitroniX/anipixel',
  },
];

export const CAPABILITY_DOMAINS: CapabilitySpec[] = [
  {
    id: 'systems',
    title: 'Native Systems & JVM Engines',
    jpMark: '核',
    tag: 'LOW-LEVEL // ARM64 & JVM',
    summary: 'Bridging managed runtimes to native C/C++ graphics, NDK memory guards, and lock-free pipelines.',
    capabilities: [
      {
        area: 'ARM64 NDK & Graphics Bridges',
        stack: 'C, C++, GL4ES, LWJGL3, OpenGL ES, JNI',
        proof: '138 FPS on 120Hz mobile silicon in ShadowLauncher (<8ms touch latency)',
      },
      {
        area: 'High-Concurrency Java & JVM Tuning',
        stack: 'Java 21 LTS, Netty, G1GC / ZGC, Spring Boot',
        proof: 'Sustained locked 20.0 TPS under peak multiplayer load in Hypixel plugins',
      },
      {
        area: 'Browser Virtualization & Runtimes',
        stack: 'Virtual Window Managers, Swing/AWT Stream, ASTs',
        proof: '9 live programming runtimes + interactive Java GUI desktop in browser',
      },
    ],
  },
  {
    id: 'fullstack',
    title: 'Frontend Architecture & 3D WebGL',
    jpMark: '画',
    tag: 'INTERFACE // 60FPS & LOCAL-FIRST',
    summary: 'Tactile interfaces, custom GLSL particle shaders, and zero-telemetry offline-first PWAs.',
    capabilities: [
      {
        area: 'Modern React & Performance Engineering',
        stack: 'React 19, Next.js, TypeScript, Vite, Tailwind CSS',
        proof: 'Cut production UI re-renders by 35% during Naviotech engineering internship',
      },
      {
        area: 'Offline-First PWAs & Biometric Auth',
        stack: 'WebAuthn (FIDO2), IndexedDB, Service Workers',
        proof: '1,324-routine local-first SmiTriX PWA with zero external analytics',
      },
      {
        area: 'Procedural 3D WebGL & Shaders',
        stack: 'Three.js, Custom GLSL Vertex/Fragment Shaders',
        proof: '50,000-particle real-time morphing sculpture & Web Audio synthesis',
      },
    ],
  },
  {
    id: 'cloud',
    title: 'Distributed Cloud & Microservices',
    jpMark: '迅',
    tag: 'INFRA // HIGH-THROUGHPUT',
    summary: 'Low-latency REST & WebSocket topologies engineered for 99.9% uptime and graceful degradation.',
    capabilities: [
      {
        area: 'Edge-Cached APIs & Rate Limiting',
        stack: 'Node.js, Express, Redis, Circuit Breakers',
        proof: '<20ms warm Redis hits & -28% median REST latency across production APIs',
      },
      {
        area: 'Real-Time Sharding & WebSockets',
        stack: 'WebSockets, MongoDB, PostgreSQL, Sharded Gateways',
        proof: 'Served 50,000+ active users across sharded automation & campus networks',
      },
      {
        area: 'Bare-Metal Linux & Container Ops',
        stack: 'Docker Compose, AWS EC2/S3, NGINX, Cloudflare, Bash',
        proof: 'Automated TLS, reverse-proxy & Pterodactyl Wings server provisioning',
      },
    ],
  },
  {
    id: 'security',
    title: 'Offensive Security & Binary Research',
    jpMark: '守',
    tag: 'APPSEC // HTB CAPTAIN #331386',
    summary: 'Adversarial mindset applied to binary exploitation, reverse engineering, and production API hardening.',
    capabilities: [
      {
        area: 'Binary Exploitation & Reverse Engineering',
        stack: 'GLIBC Heap, ROP Chains, GDB, Ghidra, Radare2',
        proof: 'Founding Captain of Hack The Box syndicate sudo Unknown (#331386)',
      },
      {
        area: 'Web AppSec & API Hardening',
        stack: 'JWT / RBAC Audits, Cache Deception, Burp Suite',
        proof: 'Hardened production RBAC, schema validation & secret vaults (GhostCLI)',
      },
      {
        area: 'Competitive CTF Operations',
        stack: 'Pwn, Web, Crypto, Forensics, Cloud & Active Directory',
        proof: 'Leading collegiate CTF research & exploit development workshops at RAIT',
      },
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
    summary: 'Shipped high-velocity React & Node.js production modules with verified latency and render wins.',
    points: [
      'Slashed unnecessary React 18 & TypeScript UI re-renders by 35% via memoized state boundaries.',
      'Optimized backend REST query and serialization pipelines, cutting median endpoint latency by 28%.',
      'Hardened JWT session flows, RBAC authorization middleware, and strict payload schema validation.',
    ],
    tags: ['React 18', 'TypeScript', 'Node.js', 'JWT / RBAC'],
  },
  {
    role: 'Founder & Team Captain',
    org: 'sudo Unknown (Hack The Box #331386)',
    period: 'Sep 2024 — Present',
    location: 'Global / Remote',
    badge: 'HTB #331386',
    summary: 'Leading a multidisciplinary offensive security & competitive CTF syndicate across 7 domains.',
    points: [
      'Captaining seasonal Hack The Box operations across Binary Pwn, Web, Crypto, Reverse, Forensics & Cloud.',
      'Authored internal research on GLIBC heap exploitation, safe-linking bypasses, and web cache deception.',
      'Mentoring collegiate engineers in binary debugging, exploit automation, and defensive hardening.',
    ],
    tags: ['Binary Pwn', 'GLIBC Heap', 'Reverse Engg', 'Web AppSec'],
  },
  {
    role: 'Plugin Developer & JVM Optimizer',
    org: 'Hypixel Ecosystem',
    period: 'Jan 2024 — Sep 2025',
    location: 'Remote',
    badge: '20.0 TPS LOCKED',
    summary: 'Engineered low-latency Java server extensions sustaining heavy multiplayer concurrency.',
    points: [
      'Profiled JVM garbage collection and Netty packet batching to hold locked 20.0 TPS under peak load.',
      'Built custom anti-cheat telemetry listeners and zero-copy asynchronous event dispatch pipelines.',
    ],
    tags: ['Java 21', 'JVM Tuning', 'Netty', 'Concurrency'],
  },
  {
    role: 'Freelance Systems Engineer',
    org: 'Independent Cloud & Automation',
    period: '2024 — 2025',
    location: 'Remote',
    badge: '50K+ USERS',
    summary: 'Architected sharded automation clusters, API aggregators, and bare-metal Linux deployments.',
    points: [
      'Deployed gateway-sharded Discord & automation clusters on AWS EC2 + Redis sustaining 99.9% uptime.',
      'Delivered resilient scraping microservices, Pterodactyl server automation, and telemetry dashboards.',
    ],
    tags: ['AWS EC2', 'Redis', 'Docker', 'Node.js', 'Python'],
  },
  {
    role: 'B.E. Computer Engineering & Social Wing Lead',
    org: 'RAIT — DY Patil University, Mumbai',
    period: '2025 — 2029',
    location: 'Navi Mumbai, IN',
    badge: '8.65 CGPA',
    summary: 'Pursuing Computer Engineering while leading technical workshops and hackathons for 2,500+ students.',
    points: [
      'Maintaining 8.65 CGPA (Sem 1: 8.80, Sem 2: 8.50) alongside systems and security engineering.',
      'Organizing campus hackathons, Linux/cloud bootcamps, and competitive programming circles.',
    ],
    tags: ['Computer Engg', 'Systems Research', 'Leadership'],
  },
];
