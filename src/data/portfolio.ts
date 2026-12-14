export type Role = {
  key: string;
  title: string;
  blurb: string;
  icon: "code" | "gamepad" | "math" | "sparkles";
  accent: string;
  glow: string;
};

export type Skill = {
  category: string;
  accent: string;
  pillHover: string;
  items: string[];
};

export type Project = {
  id: "mitra" | "chess" | "ludo";
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tags: string[];
  href?: string;
  demoLabel?: string;
  repo?: string;
  year: string;
  featured?: boolean;
  accentColor: string;
  glowColor: string;
  badge: string;
};

export type TimelineItem = {
  period: string;
  title: string;
  org: string;
  description: string;
  type: "education" | "project" | "milestone";
};

export type HighlightStat = {
  label: string;
  value: string;
  sub: string;
  color: string;
};

export const personal = {
  name: "Vinayak Agarwal",
  firstName: "Vinayak",
  initials: "VA",
  college: "IIIT Bhagalpur",
  branch: "Mathematics & Computing (MnC '30)",
  rollHint: "260104064",
  location: "IIIT Bhagalpur • Sabour, Bihar, India",
  photo: "/images/profile.jpg",
  taglines: [
    "IIIT Bhagalpur • MnC '30",
    "Creator of IIITBH Mitra",
    "Full-Stack TypeScript Builder",
    "Pure C11 Systems & Game Dev",
  ],
  summary:
    "Mathematics & Computing ('30) student at IIIT Bhagalpur. Built IIITBH Mitra—a privacy-preserving full-stack campus community platform—alongside pure C11 Chess and Ludo engines with native POSIX HTTP servers.",
  longBio:
    "I'm Vinayak Agarwal, an undergraduate pursuing B.Tech in Mathematics & Computing (MnC '30) at IIIT Bhagalpur. I build practical software end-to-end—from full-stack campus platforms like IIITBH Mitra (with domain-whitelisted @iiitbh.ac.in auth, Socket.IO career rooms, academic vaults, and conflict-prevented facility bookings) to zero-dependency pure C11 game engines for Chess and Ludo powered by custom POSIX socket HTTP servers, Minimax Alpha-Beta AI, and responsive web frontends.",
  email: "vinayakagarwalitis@gmail.com",
  collegeEmail: "vinayak.260104064@iiitbh.ac.in",
  phone: "+919696528700",
  phoneFormatted: "+91 96965 28700",
};

export const highlightStats: HighlightStat[] = [
  {
    label: "Institute",
    value: "IIIT Bhagalpur",
    sub: "Indian Institute of Information Technology",
    color: "from-[#00f5d4] to-[#38bdf8]",
  },
  {
    label: "Discipline",
    value: "MnC '30",
    sub: "B.Tech Mathematics & Computing",
    color: "from-[#8b5cf6] to-[#c084fc]",
  },
  {
    label: "Live Product",
    value: "IIITBH Mitra",
    sub: "mitra-iiitbh.onrender.com",
    color: "from-[#ff2e93] to-[#ffb703]",
  },
  {
    label: "Systems Builds",
    value: "C11 Chess & Ludo",
    sub: "POSIX HTTP Servers + AI Engines",
    color: "from-[#ffb703] to-[#00f5d4]",
  },
];

export const roles: Role[] = [
  {
    key: "campus-tech",
    title: "Full-Stack Campus Tech",
    blurb:
      "Built IIITBH Mitra with React, Express, TypeScript, Socket.IO, and PostgreSQL/SQLite—solving real student workflows from anonymous career rooms to facility slot bookings.",
    icon: "sparkles",
    accent: "text-[#00f5d4]",
    glow: "rgba(0, 245, 212, 0.24)",
  },
  {
    key: "systems-c",
    title: "Pure C11 & POSIX Servers",
    blurb:
      "Engineered zero-dependency Chess and Ludo servers directly over POSIX sockets (sys/socket.h) serving static web UIs and REST JSON endpoints.",
    icon: "code",
    accent: "text-[#ffb703]",
    glow: "rgba(255, 183, 3, 0.22)",
  },
  {
    key: "game-ai",
    title: "Game Logic & Search AI",
    blurb:
      "Implemented Minimax with Alpha-Beta pruning, MVV-LVA move ordering, and piece-square tables for Chess, plus tactical capture/safety heuristics for Ludo.",
    icon: "gamepad",
    accent: "text-[#ff2e93]",
    glow: "rgba(255, 46, 147, 0.24)",
  },
  {
    key: "mnc-core",
    title: "Math & Computing",
    blurb:
      "Grounded in IIIT Bhagalpur's MnC '30 curriculum—combining discrete math, probability, and algorithmic rigor with clean, tested implementations.",
    icon: "math",
    accent: "text-[#8b5cf6]",
    glow: "rgba(139, 92, 246, 0.25)",
  },
];

export const skills: Skill[] = [
  {
    category: "Systems & Languages",
    accent: "border-[#00f5d4]/40 text-[#00f5d4]",
    pillHover: "hover:border-[#00f5d4]/60 hover:text-[#00f5d4] hover:bg-[#00f5d4]/10",
    items: [
      "C (C11)",
      "C++",
      "TypeScript",
      "JavaScript (ES6+)",
      "Python",
      "POSIX Sockets (sys/socket.h)",
      "Makefile & GCC",
      "Data Structures & Algorithms",
      "Discrete Mathematics",
    ],
  },
  {
    category: "Frontend & Real-Time UI",
    accent: "border-[#8b5cf6]/40 text-[#c084fc]",
    pillHover: "hover:border-[#8b5cf6]/60 hover:text-[#c084fc] hover:bg-[#8b5cf6]/10",
    items: [
      "React 18 / 19",
      "Next.js",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Socket.IO Client",
      "HTML5 / SVG / Web Audio API",
    ],
  },
  {
    category: "Backend, Auth & Data",
    accent: "border-[#ff2e93]/40 text-[#ff66b2]",
    pillHover: "hover:border-[#ff2e93]/60 hover:text-[#ff66b2] hover:bg-[#ff2e93]/10",
    items: [
      "Node.js & Express",
      "Socket.IO",
      "Knex.js",
      "PostgreSQL 16 & SQLite3",
      "JWT & Bcrypt / OTP Auth",
      "Zod & Multer",
      "REST API Design",
    ],
  },
  {
    category: "AI Logic, Testing & DevOps",
    accent: "border-[#ffb703]/40 text-[#ffb703]",
    pillHover: "hover:border-[#ffb703]/60 hover:text-[#ffb703] hover:bg-[#ffb703]/10",
    items: [
      "Minimax & Alpha-Beta Pruning",
      "MVV-LVA Move Ordering",
      "Heuristic Game Bots",
      "Vitest & Supertest",
      "Docker & Compose",
      "Git & GitHub",
      "Render & Vercel",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "mitra",
    title: "IIITBH Mitra (College Connect)",
    subtitle: "Full-Stack Campus Community & Student Portal for IIIT Bhagalpur",
    badge: "Live Product · Full-Stack",
    description:
      "A centralized, privacy-preserving digital community built exclusively for IIIT Bhagalpur students, faculty, and administration. Restricts sign-ups to verified @iiitbh.ac.in college emails with OTP verification, enabling anonymous career discussions, peer academic material sharing, conflict-free facility slot bookings, campus event calendars, and confidential issue tracking.",
    highlights: [
      "12+ Career Path Rooms with Socket.IO anonymous chat, 2-room & 10-msg/day server quotas",
      "Study Materials Vault filtered by department & semester (1–8) with Multer file downloads",
      "Conflict-prevented Campus Facility Slot Booking & .ICS / Google Calendar event exports",
      "Anonymous Student Connect feed, Official Contacts Directory, Issue Tracking & Admin Panel",
    ],
    tags: [
      "React 18",
      "TypeScript",
      "Node.js & Express",
      "Socket.IO",
      "PostgreSQL / SQLite",
      "Docker",
      "Vitest",
    ],
    href: "https://mitra-iiitbh.onrender.com",
    demoLabel: "Live Demo",
    repo: "https://github.com/VinayakAgarwal05/Mitra-iiitbh",
    year: "2026",
    featured: true,
    accentColor: "#00f5d4",
    glowColor: "rgba(0, 245, 212, 0.22)",
  },
  {
    id: "chess",
    title: "C11 Chess Engine & Web Frontend",
    subtitle: "Pure C Chess Engine, Alpha-Beta AI & Native POSIX HTTP Server",
    badge: "Pure C11 · AI & POSIX HTTP",
    description:
      "A full-featured chess game engineered in pure C (C11) with zero external dependencies. Combines a complete rules engine, a 3-level Minimax AI with Alpha-Beta pruning, and a custom POSIX socket HTTP micro-server that powers both a responsive drag-and-drop web UI with Web Audio synth and an ANSI Unicode terminal CLI mode.",
    highlights: [
      "Full FIDE rules: Castling, En Passant, Promotion, Check/Mate/Stalemate, 50-move, SAN & FEN",
      "Minimax + Alpha-Beta AI with MVV-LVA move ordering & Piece-Square Tables (Depth 1, 3, 4)",
      "Zero-dependency POSIX HTTP server (port 8080) with JSON endpoints (/api/state, /api/move, /api/ai)",
      "Responsive Staunton SVG board, Web Audio API move/capture synth, CLI mode & unit test suite",
    ],
    tags: ["C11", "POSIX Sockets", "Minimax + Alpha-Beta", "HTML/CSS/JS", "Web Audio API", "Makefile"],
    year: "2026",
    featured: true,
    accentColor: "#8b5cf6",
    glowColor: "rgba(139, 92, 246, 0.24)",
  },
  {
    id: "ludo",
    title: "C11 Ludo Game & Web Frontend",
    subtitle: "Pure C 4-Player Ludo Engine, Heuristic AI & POSIX HTTP Server",
    badge: "Pure C11 · Multiplayer & Bots",
    description:
      "A classic 4-player Ludo board game implemented from scratch in pure C (C11) with zero external libraries. Runs a custom POSIX socket HTTP server (port 8081) serving a 15×15 interactive web board with tumbling 3D dice animations, Web Audio sound effects, heuristic bot players, and an ANSI terminal CLI mode.",
    highlights: [
      "52-tile perimeter & 5-square home corridors, 8 safe squares (4 starts + 4 stars), captures & 3-sixes forfeit",
      "Heuristic C AI prioritizing opponent captures, home entry, token release on 6 & star safety",
      "Configurable 1v3 AI, 2v2, 4-Human Pass & Play, and 4-AI Spectator modes via REST JSON API",
      "15×15 board grid, legal-move token glow, Web Audio fanfare, CLI mode & unit test suite",
    ],
    tags: ["C11", "POSIX Sockets", "Heuristic Bot AI", "HTML/CSS/JS", "Web Audio API", "Makefile"],
    year: "2026",
    accentColor: "#ff2e93",
    glowColor: "rgba(255, 46, 147, 0.22)",
  },
];

export const timeline: TimelineItem[] = [
  {
    period: "2026 — 2030",
    title: "B.Tech in Mathematics & Computing (MnC '30)",
    org: "Indian Institute of Information Technology (IIIT) Bhagalpur",
    description:
      "Studying Mathematics & Computing at IIIT Bhagalpur while building systems-level software in C and full-stack web products for the campus community.",
    type: "education",
  },
  {
    period: "Nov 2026",
    title: "Built Pure C11 Chess & Ludo Engines with POSIX HTTP Servers",
    org: "First-Semester Systems & Game Engineering",
    description:
      "Implemented complete rule-validated Chess and Ludo engines in zero-dependency C11—each featuring a native POSIX socket HTTP micro-server, AI opponents, terminal CLI mode, unit tests, and interactive web frontends.",
    type: "project",
  },
  {
    period: "2026",
    title: "SIH 2026 College-Level Qualifier — Technical Lead",
    org: "Smart India Hackathon Internal Round • IIIT Bhagalpur",
    description:
      "Qualified at the college-level internal hackathon as Technical Lead of the team among 50+ participating teams with the SAARTHI AI welfare monitoring prototype.",
    type: "milestone",
  },
  {
    period: "2026",
    title: "Launched IIITBH Mitra (College Connect)",
    org: "Live Campus Portal • mitra-iiitbh.onrender.com",
    description:
      "Shipped a full-stack community platform for IIIT Bhagalpur featuring @iiitbh.ac.in OTP verification, real-time Socket.IO career rooms, academic vault, facility slot booking, .ICS calendar exports, and private issue tracking backed by 20 automated tests.",
    type: "project",
  },
];

export type SocialProfile = {
  id: "github" | "linkedin" | "codechef" | "codeforces" | "leetcode";
  label: string;
  handle: string;
  href: string;
  accent: string;
  borderHover: string;
};

export const profiles: SocialProfile[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "@VinayakAgarwal05",
    href: "https://github.com/VinayakAgarwal05",
    accent: "text-[#00f5d4]",
    borderHover: "hover:border-[#00f5d4]/60 hover:bg-[#00f5d4]/10",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "vinayak-agarwal",
    href: "https://www.linkedin.com/in/vinayak-agarwal-4155a442b",
    accent: "text-[#38bdf8]",
    borderHover: "hover:border-[#38bdf8]/60 hover:bg-[#38bdf8]/10",
  },
  {
    id: "codechef",
    label: "CodeChef",
    handle: "vinayak_0503",
    href: "https://www.codechef.com/users/vinayak_0503",
    accent: "text-[#ffb703]",
    borderHover: "hover:border-[#ffb703]/60 hover:bg-[#ffb703]/10",
  },
  {
    id: "codeforces",
    label: "Codeforces",
    handle: "vinayakagarwalitis",
    href: "https://codeforces.com/profile/vinayakagarwalitis",
    accent: "text-[#ff66b2]",
    borderHover: "hover:border-[#ff2e93]/60 hover:bg-[#ff2e93]/10",
  },
  {
    id: "leetcode",
    label: "LeetCode",
    handle: "VinayakAgarwal0503",
    href: "https://leetcode.com/u/VinayakAgarwal0503/",
    accent: "text-[#c084fc]",
    borderHover: "hover:border-[#8b5cf6]/60 hover:bg-[#8b5cf6]/10",
  },
];

export const socials = [
  { label: "Mitra Live Demo", value: "mitra-iiitbh.onrender.com", href: "https://mitra-iiitbh.onrender.com" },
  { label: "GitHub", value: "github.com/VinayakAgarwal05", href: "https://github.com/VinayakAgarwal05" },
  { label: "LinkedIn", value: "linkedin.com/in/vinayak-agarwal-4155a442b", href: "https://www.linkedin.com/in/vinayak-agarwal-4155a442b" },
  { label: "CodeChef", value: "codechef.com/users/vinayak_0503", href: "https://www.codechef.com/users/vinayak_0503" },
  { label: "Codeforces", value: "codeforces.com/profile/vinayakagarwalitis", href: "https://codeforces.com/profile/vinayakagarwalitis" },
  { label: "LeetCode", value: "leetcode.com/u/VinayakAgarwal0503", href: "https://leetcode.com/u/VinayakAgarwal0503/" },
  { label: "Personal Email", value: personal.email, href: `mailto:${personal.email}` },
  { label: "IIITBH Email", value: personal.collegeEmail, href: `mailto:${personal.collegeEmail}` },
  { label: "Phone", value: personal.phoneFormatted, href: `tel:${personal.phone}` },
];

export const navSections = [
  { id: "hero", label: "Intro" },
  { id: "roles", label: "Focus" },
  { id: "about", label: "About" },
  { id: "skills", label: "Toolkit" },
  { id: "projects", label: "Projects" },
  { id: "timeline", label: "Journey" },
  { id: "contact", label: "Contact" },
] as const;
