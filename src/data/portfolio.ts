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
  id: "mitra" | "chess" | "ludo" | "algo";
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tags: string[];
  href?: string;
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
  photo: "", // Drop /public/images/profile.jpg to display a photo instead of the 3D animated VA emblem
  taglines: [
    "IIIT Bhagalpur • MnC '30",
    "Full-Stack & Motion Developer",
    "Game Engine & AI Builder",
    "Creator of IIITBH Mitra",
  ],
  summary:
    "Mathematics & Computing undergraduate ('30) at IIIT Bhagalpur crafting high-motion web experiences, campus-first software like IIITBH Mitra, and algorithmic board-game engines for Chess and Ludo.",
  longBio:
    "I'm Vinayak Agarwal, a Mathematics & Computing (MnC '30) student at the Indian Institute of Information Technology (IIIT) Bhagalpur. Sitting at the intersection of rigorous mathematical thinking and expressive frontend engineering, I love turning abstract algorithms and everyday student pain points into tactile, fluid digital products. Whether it's unifying campus life inside IIITBH Mitra, engineering complete FIDE rules and Alpha-Beta pruning for Chess, or designing smooth multiplayer state machines and dice physics for Ludo, I obsess over clean logic, vibrant aesthetics, and silky-smooth animations.",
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
    label: "Signature Builds",
    value: "Mitra · Chess · Ludo",
    sub: "Campus Tech & Interactive Engines",
    color: "from-[#ff2e93] to-[#ffb703]",
  },
  {
    label: "Design Ethos",
    value: "Motion First",
    sub: "Vibrant Color, Texture & Clean Logic",
    color: "from-[#ffb703] to-[#00f5d4]",
  },
];

export const roles: Role[] = [
  {
    key: "campus-tech",
    title: "Campus Tech Builder",
    blurb:
      "Designing student-centric digital utilities like IIITBH Mitra that organize schedules, mess menus, academic resources, and campus life in one cohesive hub.",
    icon: "sparkles",
    accent: "text-[#00f5d4]",
    glow: "rgba(0, 245, 212, 0.24)",
  },
  {
    key: "game-engines",
    title: "Game Logic & AI",
    blurb:
      "Architecting deterministic state machines, legal-move validators, pathfinding animations, and Minimax / Alpha-Beta search bots for Chess and Ludo.",
    icon: "gamepad",
    accent: "text-[#ff2e93]",
    glow: "rgba(255, 46, 147, 0.24)",
  },
  {
    key: "mnc-core",
    title: "Math & Computing",
    blurb:
      "Applying discrete mathematics, probability, linear algebra, and data structures from my MnC '30 curriculum to write fast, provably sound algorithms.",
    icon: "math",
    accent: "text-[#8b5cf6]",
    glow: "rgba(139, 92, 246, 0.25)",
  },
  {
    key: "fullstack-motion",
    title: "Web & Motion UI",
    blurb:
      "Building responsive interfaces with React, Next.js, Tailwind CSS, and Framer Motion — pairing layered textures and bold color with crisp micro-interactions.",
    icon: "code",
    accent: "text-[#ffb703]",
    glow: "rgba(255, 183, 3, 0.22)",
  },
];

export const skills: Skill[] = [
  {
    category: "Languages & Core CS",
    accent: "border-[#00f5d4]/40 text-[#00f5d4]",
    pillHover: "hover:border-[#00f5d4]/60 hover:text-[#00f5d4] hover:bg-[#00f5d4]/10",
    items: [
      "C / C++",
      "Python",
      "TypeScript",
      "JavaScript (ES6+)",
      "Data Structures",
      "Algorithms",
      "Discrete Mathematics",
      "Probability & Linear Algebra",
    ],
  },
  {
    category: "Web & Motion Stack",
    accent: "border-[#8b5cf6]/40 text-[#c084fc]",
    pillHover: "hover:border-[#8b5cf6]/60 hover:text-[#c084fc] hover:bg-[#8b5cf6]/10",
    items: [
      "React 19",
      "Next.js (App Router)",
      "Tailwind CSS",
      "Framer Motion",
      "HTML5 & CSS3",
      "Glassmorphism & SVG",
      "Responsive Design",
      "REST APIs",
    ],
  },
  {
    category: "Game & Simulation Logic",
    accent: "border-[#ff2e93]/40 text-[#ff66b2]",
    pillHover: "hover:border-[#ff2e93]/60 hover:text-[#ff66b2] hover:bg-[#ff2e93]/10",
    items: [
      "Minimax & Alpha-Beta Pruning",
      "Board Evaluation Heuristics",
      "Turn-Based State Machines",
      "Legal Move Generation",
      "Path Traversal & Dice RNG",
      "Bot AI Decision Trees",
      "Collision & Safe-Zone Rules",
    ],
  },
  {
    category: "Tools & Campus Ecosystem",
    accent: "border-[#ffb703]/40 text-[#ffb703]",
    pillHover: "hover:border-[#ffb703]/60 hover:text-[#ffb703] hover:bg-[#ffb703]/10",
    items: [
      "Git & GitHub",
      "VS Code",
      "Node.js & npm",
      "UI Prototyping",
      "Vercel Deployment",
      "Problem Solving",
      "Technical Writing",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "mitra",
    title: "IIITBH Mitra",
    subtitle: "Smart All-in-One Campus Companion for IIIT Bhagalpur",
    badge: "Featured Campus Platform",
    description:
      "A unified digital companion built specifically for IIIT Bhagalpur students to navigate daily campus life effortlessly. IIITBH Mitra brings together class timetables, hostel mess menus, semester-wise syllabus & previous year question papers (PYQs), SGPA/CGPA calculators, campus announcements, and quick faculty/club directories inside a fast, mobile-first interface.",
    highlights: [
      "Live Daily Mess Menu & Class Timetable Explorer with branch/semester filters",
      "Curated PYQ, Notes & Academic Resource Vault tailored for MnC, CSE & ECE",
      "Interactive SGPA / CGPA Calculator with IIITBH credit-weight presets",
      "Campus Notices, Academic Calendar & Essential Student Contacts hub",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Campus Utility", "Framer Motion"],
    year: "2026",
    featured: true,
    accentColor: "#00f5d4",
    glowColor: "rgba(0, 245, 212, 0.22)",
  },
  {
    id: "chess",
    title: "Chess Arena & Minimax AI",
    subtitle: "Full FIDE-Compliant Chess Engine with Alpha-Beta Bot",
    badge: "Strategy & AI Engine",
    description:
      "An interactive 8×8 web Chess engine engineered from first principles with complete rule enforcement and an intelligent computer opponent. Features legal-move highlighting, king safety checks, special moves, algebraic move history, captured piece material balance, and a configurable AI powered by Minimax search with Alpha-Beta pruning and piece-square positional tables.",
    highlights: [
      "Complete FIDE ruleset: Castling (K/Q-side), En Passant & Pawn Promotion modal",
      "Accurate Check, Checkmate, Stalemate & Insufficient Material detection",
      "Minimax + Alpha-Beta Pruning AI with positional piece-square heuristics",
      "Smooth piece animations, last-move indicators, undo stack & PGN-style notation",
    ],
    tags: ["TypeScript", "Minimax AI", "Alpha-Beta Pruning", "Game State", "React"],
    year: "2026",
    featured: true,
    accentColor: "#8b5cf6",
    glowColor: "rgba(139, 92, 246, 0.24)",
  },
  {
    id: "ludo",
    title: "Ludo Tactix Engine",
    subtitle: "Animated 4-Player Ludo with Dice Physics & Smart Bots",
    badge: "Multiplayer Board Engine",
    description:
      "A vibrant, tactile Ludo board game built around a strict turn-based state machine and smooth step-by-step token traversal animations. Supports 2-to-4 player local pass-and-play or solo matches against tactical AI bots that weigh token safety, capture opportunities, and home-stretch sprints.",
    highlights: [
      "52-tile outer loop + colored home-stretch coordinate mapping with hop animations",
      "Classic rules: Roll-6 yard exit, bonus turn on 6/capture, & triple-6 turn forfeit",
      "Star safe-zones, multi-token stacking, and knock-back capture animations",
      "Tactical Bot AI evaluating capture threats, star safety & home entry priority",
    ],
    tags: ["State Machine", "Framer Motion", "Bot AI", "SVG Board", "JavaScript"],
    year: "2026",
    accentColor: "#ff2e93",
    glowColor: "rgba(255, 46, 147, 0.22)",
  },
  {
    id: "algo",
    title: "MnC Math & Algorithm Sandbox",
    subtitle: "Interactive Visualizers for Graph Theory & Discrete Math",
    badge: "Academic Exploration",
    description:
      "An interactive playground connecting Mathematics & Computing coursework at IIIT Bhagalpur with visual intuition. Lets learners step through shortest-path graph traversals (BFS, DFS, Dijkstra), sorting race comparisons, and matrix transformations in real time.",
    highlights: [
      "Step-by-step animated BFS, DFS & Dijkstra grid/graph pathfinding",
      "Real-time Sorting Visualizer comparing time & swap complexity",
      "Clean interactive controls for speed, obstacle painting & matrix presets",
    ],
    tags: ["Algorithms", "Graph Theory", "C++ / TS", "Visualization", "MnC"],
    year: "2026",
    accentColor: "#ffb703",
    glowColor: "rgba(255, 183, 3, 0.20)",
  },
];

export const timeline: TimelineItem[] = [
  {
    period: "2026 — 2030",
    title: "B.Tech in Mathematics & Computing (MnC '30)",
    org: "Indian Institute of Information Technology (IIIT) Bhagalpur",
    description:
      "Pursuing undergraduate studies in Mathematics & Computing — blending higher mathematics, linear algebra, probability, and core computer science with hands-on software engineering.",
    type: "education",
  },
  {
    period: "2026",
    title: "Built IIITBH Mitra — Campus Companion",
    org: "Student Initiative • IIIT Bhagalpur",
    description:
      "Designed and engineered IIITBH Mitra to solve everyday student friction around timetables, mess menus, PYQs, CGPA tracking, and campus announcements.",
    type: "project",
  },
  {
    period: "2026",
    title: "Engineered Chess AI & Ludo Tactix",
    org: "Interactive Game Engines",
    description:
      "Implemented complete rule-validated board game engines from scratch — combining Minimax Alpha-Beta search in Chess with animated path-mapped state machines and tactical bots in Ludo.",
    type: "project",
  },
  {
    period: "Ongoing",
    title: "Competitive Coding, Motion UI & Open Building",
    org: "DSA, Full-Stack Web & Creative Coding",
    description:
      "Continuously sharpening algorithmic problem solving in C++/Python while crafting vibrant, animated web applications with modern React, Next.js, and Framer Motion.",
    type: "milestone",
  },
];

export const socials = [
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
