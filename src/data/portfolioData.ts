export type CraftCategory = 'Functional' | 'UI/UX' | 'Fun';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: CraftCategory;
  year: string;
  featured: boolean;
  image: string;
  galleryImages: string[];
  interactivePlayground: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  sortOrder?: number;
}

export interface TechPillar {
  category: CraftCategory;
  tagline: string;
  headline: string;
  description: string;
  groups: {
    label: string;
    items: string[];
  }[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  scoreLabel: string;
  scoreValue: string;
  note: string;
}

export const WORKSPACE_ASSET_PRESETS = [
  {
    label: 'PETALFALL 3D World',
    url: '/src/assets/images/project_petalfall_game_1797422437126.jpg',
  },
  {
    label: 'Cinema Desk Live UI',
    url: '/src/assets/images/project_cinema_desk_1797422053713.jpg',
  },
  {
    label: 'SheShield AI Dashboard',
    url: '/src/assets/images/project_sheshield_ai_1797420589459.jpg',
  },
  {
    label: 'TransitOps Fleet Ops',
    url: '/src/assets/images/project_transitops_fleet_1797420994497.jpg',
  },
  {
    label: 'GlobeTrotter Planner',
    url: '/src/assets/images/project_globetrotter_travel_1797420992279.jpg',
  },
  {
    label: 'Aria AI Dashboard',
    url: '/src/assets/images/project_aria_ai_1797406936587.jpg',
  },
  {
    label: 'Portfolio CMS Blocks',
    url: '/src/assets/images/project_portfolio_cms_1797406939656.jpg',
  },
  {
    label: 'UI/UX Design System',
    url: '/src/assets/images/project_uiux_system_1797406939017.jpg',
  },
  {
    label: 'Glass Manipulation Art',
    url: '/assets/aistudio/glass_manipulation_design_89fa0981.jpg',
  },
  {
    label: 'Engineering Workspace',
    url: '/src/assets/images/project_hackorbit_proto_1797406941331.jpg',
  },
];

export const PROFILE = {
  name: 'Dhaval Bodar',
  role: 'Full-Stack Developer & UI/UX Creator',
  location: 'Mehsana, Gujarat, India',
  phone: '+91 7990579098',
  email: 'bodardhaval86@gmail.com',
  github: 'https://github.com/Dhaval1409',
  linkedin: 'https://www.linkedin.com/in/dhaval-bodar-a183b0356/',
  resumePdf: '/assets/aistudio/DMAIN_RESUME1_eb89d8b6.pdf',
  portraitCutout: '/assets/aistudio/Young_Man_in_Navy_Jacket_Cutout_7412285e.png',
  posterArtwork: '/assets/aistudio/glass_manipulation_design_89fa0981.jpg',
  summary:
    'Computer Engineering student building full-stack web applications with Next.js, React, JavaScript, and Node.js. Comfortable crafting both bold, high-converting user interfaces and dependable backend architecture.',
};

export const HERO_METRICS = [
  { value: '7.56', label: 'B.Tech Computer Eng. CGPA' },
  { value: '8.71', label: 'Diploma Computer Eng. CGPA' },
  { value: 'Full-Stack', label: 'Next.js · Node.js · MongoDB' },
  { value: '3 Pillars', label: 'Functional · UI/UX · Fun' },
];

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'cinema-desk',
    title: 'Cinema Desk — Editorial & OTT Studio',
    subtitle: '7 Vertical Desks, OTT Tools & Gemini AI Publishing',
    category: 'Functional',
    year: '2026',
    featured: true,
    image: '/src/assets/images/project_cinema_desk_1797422053713.jpg',
    galleryImages: [],
    interactivePlayground: false,
    summary:
      'Live full-stack digital editorial publication, interactive cinema/OTT utility suite, and multi-editor AI publishing platform built with Next.js 16, Firebase, and Google Gemini—serving readers across 7 vertical channels and interactive tools.',
    highlights: [
      'Launched 7 dedicated vertical desks (Gujarati, Marathi, Anime, K-Drama, C-Drama, MCU, DCU) alongside an on-demand translation API for English, Hindi, Gujarati, and Marathi.',
      'Built interactive reader utilities including Movie Picker, OTT Release Calendar, Binge & Box Office Calculators, Daily Movie Quiz, Doomsday Tracker, and Watchlist.',
      'Engineered an AI Trend Finder & Auto-Blog Studio powered by @google/genai with search grounding, Instagram Post Studio, and zero-PR section-editor RBAC in Firestore.',
      'Shipped automated XML & Google News sitemaps, RSS feeds, JSON-LD NewsArticle / FAQPage schemas, llms.txt, and PWA manifest support.',
    ],
    stack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS 4',
      'Firebase Auth & Firestore',
      'Google Gemini (@google/genai)',
      'Playfair Display',
      'Technical SEO & PWA',
    ],
    githubUrl: '',
    liveUrl: 'https://www.cinemadesk.in/',
  },
  {
    id: 'editorial-uiux-system',
    title: 'Cobalt & Paper — UI/UX System',
    subtitle: 'High-Contrast Editorial Interface Architecture',
    category: 'UI/UX',
    year: '2025',
    featured: false,
    image: '/src/assets/images/project_uiux_system_1797406939017.jpg',
    galleryImages: [
      '/src/assets/images/project_aria_ai_1797406936587.jpg',
    ],
    interactivePlayground: false,
    summary:
      'A bold editorial interface system built on crisp off-white paper surfaces, high-energy electric cobalt containers, punchy Bricolage Grotesque typography, and WCAG AA accessible controls.',
    highlights: [
      'Crafted portrait-breaking hero cards and balanced 2-column Bento showcase grids.',
      'Maintained strict zero-pill metadata clarity with clean typographic separators.',
      'Engineered responsive keyboard-accessible modal lightboxes settling within 150ms.',
    ],
    stack: ['React.js', 'Next.js', 'Tailwind CSS', 'Design Tokens', 'WCAG AA Contrast', 'Responsive Grid'],
    githubUrl: 'https://github.com/Dhaval1409',
  },
  {
    id: 'petalfall',
    title: 'PETALFALL — 3D Multiplayer Browser World',
    subtitle: 'WebGL Sakura Village, Cashier Sim & /DEAD TDM',
    category: 'Fun',
    year: '2026',
    featured: true,
    image: '/src/assets/images/project_petalfall_game_1797422437126.jpg',
    galleryImages: [],
    interactivePlayground: false,
    summary:
      'Free-to-play 3D multiplayer browser game and virtual world running directly in desktop and mobile browsers with zero downloads—spanning Sakura Village open-world hangouts, 3D driving, a ₹ Cashier Simulator, and 40-kill FPP/TPP shooters.',
    highlights: [
      'Built custom Three.js WebGL worlds including Sakura Village, 6-car elevated Sakura Metro, Shibuya Crossing, Matsuri Mela, and Mt. Fuji day/sunset/starlight cycles.',
      'Engineered customizable R15 skeletal avatars, street cycles, drift scooters, hoverboards, and sports coupes with real-time WebSocket multiplayer sync.',
      'Created Sakura Grand Mall & a first-person 3D Cashier Simulator with drag-to-scan laser barcode checkout, Rupee (₹1–₹500) change counting, and UPI QR Soundbox checks.',
      'Shipped live 15-player Hospital PVP, standalone Red vs. Blue /DEAD 40-Kill TDM with instant FPP/TPP switching, and Firebase Auth + Firestore real-time social pipelines.',
    ],
    stack: [
      'React 19',
      'TypeScript',
      'Three.js (WebGL)',
      'Node.js & Express',
      'WebSockets (ws)',
      'Firebase Auth & Firestore',
      'Tailwind CSS 4',
      'Web Audio Synth',
    ],
    githubUrl: '',
    liveUrl: 'https://petalfall-indol.vercel.app/',
  },
  {
    id: 'transitops-odoo-2026',
    title: 'TransitOps — Fleet Management System',
    subtitle: 'Modular Logistics, Trip Dispatch & Fleet Analytics',
    category: 'Functional',
    year: '2026',
    featured: false,
    image: '/src/assets/images/project_transitops_fleet_1797420994497.jpg',
    galleryImages: [],
    interactivePlayground: false,
    summary:
      'Full-stack fleet operations platform built for Odoo Hackathon 2026, uniting vehicle lifecycles, driver safety tracking, trip dispatch, fuel and maintenance logs, and financial KPIs in a modular TypeScript architecture.',
    highlights: [
      'Engineered role-based JWT authentication for Fleet Managers, Dispatchers, Safety Officers, and Financial Analysts.',
      'Built modular Express 5 domain services backed by Prisma ORM and MySQL/MariaDB across vehicles, drivers, trips, fuel, and maintenance.',
      'Implemented trip dispatch workflows tracking cargo weight, planned vs. actual distance, fuel consumption, and vehicle status transitions.',
      'Created an aggregated financial analytics dashboard surfacing operating costs, maintenance expenses, and fleet utilization.',
    ],
    stack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Node.js',
      'Express 5',
      'Prisma ORM',
      'MySQL / MariaDB',
      'Tailwind CSS',
      'JWT & bcryptjs',
    ],
    githubUrl: 'https://github.com/Dhaval1409/odoo-2026',
  },
  {
    id: 'sheshield-ai',
    title: 'SheShield AI — Safety & Wellness Ecosystem',
    subtitle: 'Triple-Tap SOS, LangChain Safe Chat & Live Map',
    category: 'Functional',
    year: '2026',
    featured: true,
    image: '/src/assets/images/project_sheshield_ai_1797420589459.jpg',
    galleryImages: [],
    interactivePlayground: false,
    summary:
      'AI-powered women’s safety and wellness platform combining triple-tap instant SOS alerts, a LangChain + Google Gemini safety companion with distress detection, real-time Leaflet GPS mapping, community hotspot intelligence, and daily mood tracking.',
    highlights: [
      'Engineered an instant triple-tap SOS trigger sharing live GPS coordinates via Socket.IO and dispatching real emergency email alerts through Nodemailer.',
      'Built the SheShield AI Safe Chat companion using LangChain and Google Gemini to detect distress messages and surface nearby safe zones automatically.',
      'Integrated a real-time Leaflet + OpenStreetMap safety map showing live tracking, safe hubs, nearby Shield members, and community-reported hotspots.',
      'Added live city safety briefings powered by Tavily Search API alongside a mood and cycle wellness tracker backed by MongoDB & Prisma ORM.',
    ],
    stack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'LangChain',
      'Google Gemini',
      'Socket.IO',
      'MongoDB & Prisma',
      'Leaflet.js',
      'Tailwind CSS',
      'Nodemailer',
    ],
    githubUrl: 'https://github.com/Dhaval1409/sheshield-ai',
    liveUrl: 'https://sheshield-ai-one.vercel.app/',
  },
  {
    id: 'portfolio-cms-engine',
    title: 'Personal Portfolio CMS & Admin Engine',
    subtitle: 'Decoupled Frontend, API & Owner Dashboard',
    category: 'Functional',
    year: '2025',
    featured: false,
    image: '/src/assets/images/project_portfolio_cms_1797406939656.jpg',
    galleryImages: [
      '/src/assets/images/project_hackorbit_proto_1797406941331.jpg',
    ],
    interactivePlayground: false,
    summary:
      'Full-stack publishing platform with separate frontend and backend layers where projects and blog posts are managed through an admin-only control panel.',
    highlights: [
      'Implemented admin-only authentication protecting create, update, and delete workflows.',
      'Built a contact pipeline saving visitor messages directly to the database for review.',
      'Created dedicated project and blog routes loading dynamic database content online.',
    ],
    stack: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    githubUrl: 'https://github.com/Dhaval1409',
  },
  {
    id: 'aria-ai-employee',
    title: 'Aria — AI Employee for Small Businesses',
    subtitle: 'Telegram AI Booking & Multi-Tenant Operations',
    category: 'Functional',
    year: '2026',
    featured: true,
    image: '/src/assets/images/project_aria_ai_1797406936587.jpg',
    galleryImages: [
      '/src/assets/images/project_uiux_system_1797406939017.jpg',
      '/src/assets/images/project_portfolio_cms_1797406939656.jpg',
    ],
    interactivePlayground: false,
    summary:
      'AI-powered virtual front-desk employee helping small businesses automate appointment booking over Telegram with swappable Gemini, OpenRouter, and Groq conversational engines plus a multi-tenant owner dashboard.',
    highlights: [
      'Built a multi-turn AI conversation engine with Gemini, OpenRouter, and Groq to extract service, date, and time intent with automatic rate-limit retry queueing.',
      'Integrated per-business Telegram bots connected to a real Appointments and shared slot availability database engine.',
      'Implemented guided business onboarding with multi-tenant JWT authentication isolating appointments and services per business.',
      'Created a separate Platform Admin panel surfacing registered businesses and aggregate operational metrics.',
    ],
    stack: [
      'Next.js',
      'TypeScript',
      'Node.js',
      'Express',
      'MongoDB',
      'Telegram Bot API',
      'Gemini / OpenRouter / Groq',
      'JWT & bcrypt',
    ],
    githubUrl: 'https://github.com/Dhaval1409/Minor-Project',
    liveUrl: 'https://minor-project-fronted.vercel.app/',
  },
  {
    id: 'glass-manipulation-art',
    title: 'Infernal Blaze — Glass Manipulation Art',
    subtitle: 'Poster Compositing & Visual Direction',
    category: 'Fun',
    year: '2025',
    featured: false,
    image: '/assets/aistudio/glass_manipulation_design_89fa0981.jpg',
    galleryImages: [],
    interactivePlayground: false,
    summary:
      'Original composite poster artwork blending shattered glass reflections, bold halftone typography, layered depth, and high-contrast color grading.',
    highlights: [
      'Hand-crafted glass fracture geometry with depth-of-field edge highlights and shard reflections.',
      'Combined bold halftone-textured condensed display type with directional motion lighting.',
      'Demonstrates hands-on visual composition alongside software engineering.',
    ],
    stack: ['Glass Manipulation', 'Halftone Typography', 'Picsart', 'PixelLab', 'Color Grading'],
    githubUrl: 'https://github.com/Dhaval1409',
  },
  {
    id: 'globetrotter-odoo-ldce',
    title: 'GlobeTrotter — Multi-City Travel Planner',
    subtitle: 'Itinerary Stops, Day Calendar & Budget Tracker',
    category: 'Functional',
    year: '2026',
    featured: false,
    image: '/src/assets/images/project_globetrotter_travel_1797420992279.jpg',
    galleryImages: [],
    interactivePlayground: false,
    summary:
      'Full-stack multi-city travel planning application built for Odoo x LDCE Hackathon, featuring stop-by-stop itinerary building, day-by-day scheduling, live cost tracking, and shareable trip links.',
    highlights: [
      'Built an interactive Trip Builder allowing travelers to add, reorder, and schedule city stops and categorized activities.',
      'Engineered an auto-generated day-by-day Calendar View and live Budget Breakdown with per-day costs and over-budget alerts.',
      'Added public trip sharing (/share/[slug]) where any visitor can inspect an itinerary and logged-in users can copy it to their account.',
      'Implemented a serverless-safe Express + Mongoose API with JWT auth, city/activity search, and an admin analytics panel.',
    ],
    stack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS 4',
      'Node.js',
      'Express',
      'MongoDB',
      'Mongoose',
      'JWT & bcryptjs',
    ],
    githubUrl: 'https://github.com/Dhaval1409/Odoo-x-LDCE',
    liveUrl: 'https://glob-fronted.vercel.app/',
  },
  {
    id: 'kinetic-geometry-lab',
    title: 'Geometric Vibe Studio — Interactive Toy',
    subtitle: 'Playable Graphic Composition Canvas',
    category: 'Fun',
    year: '2026',
    featured: true,
    image: '/src/assets/images/project_uiux_system_1797406939017.jpg',
    galleryImages: [],
    interactivePlayground: true,
    summary:
      'An interactive graphic playground inspired by modern geometric streetwear art. Move your cursor to tilt kinetic polygon layers, cycle bold color palettes, and shuffle fresh geometric compositions.',
    highlights: [
      'Cursor-reactive geometric shapes animated strictly via GPU compositor transforms.',
      'Instant palette switcher (Cobalt Pulse, Emerald Mint, Sunburst Coral) and shuffle generator.',
      'Built cleanly in React + TypeScript with zero heavy canvas library dependencies.',
    ],
    stack: ['TypeScript', 'React Hooks', 'CSS Transforms', 'Tailwind CSS', 'Interactive UX'],
    githubUrl: 'https://github.com/Dhaval1409',
  },
];

export const TECH_PILLARS: TechPillar[] = [
  {
    category: 'Functional',
    tagline: 'Backend, APIs & Logic',
    headline: 'Scalable Systems, Databases & AI Workflows',
    description:
      'Everything required to ship real products—from MongoDB and SQL data modeling to JWT authentication, Express APIs, and AI-powered Telegram automation.',
    groups: [
      {
        label: 'Languages & Runtime',
        items: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'Java', 'Node.js'],
      },
      {
        label: 'Frameworks & Backend',
        items: ['Next.js', 'Express.js', 'REST APIs', 'JWT & bcrypt Auth', 'Multi-Tenant Logic'],
      },
      {
        label: 'Databases & AI Workflows',
        items: ['MongoDB', 'SQL', 'Telegram Bot API', 'Gemini & Groq AI', 'Git & GitHub'],
      },
    ],
  },
  {
    category: 'UI/UX',
    tagline: 'Interfaces & Clarity',
    headline: 'Sharp Typography, Layouts & Responsive Craft',
    description:
      'Clean, fast, high-contrast web experiences built with React and Next.js—balancing expressive display headlines with effortless usability.',
    groups: [
      {
        label: 'Frontend Architecture',
        items: ['React.js', 'Next.js App Router', 'HTML5', 'CSS3', 'Tailwind CSS'],
      },
      {
        label: 'Design Systems & Layout',
        items: ['Responsive Bento Grids', 'Editorial Typography', 'Design Tokens', 'Accessible Contrast'],
      },
      {
        label: 'User Experience',
        items: ['Owner Dashboards', 'Booking Flows', 'Keyboard Navigation', 'VS Code Tooling'],
      },
    ],
  },
  {
    category: 'Fun',
    tagline: 'Visuals & Play',
    headline: 'Poster Art, Motion & Creative Coding',
    description:
      'Creative visual play beyond standard dashboards—shattered glass compositing, interactive geometric toys, and kinetic web experiments.',
    groups: [
      {
        label: 'Visual Compositing',
        items: ['Glass Manipulation', 'Geometric Layouts', 'Picsart', 'PixelLab', 'Color Grading'],
      },
      {
        label: 'Interactive Motion',
        items: ['Pointer Parallax', 'GPU 3D Transforms', 'Kinetic Marquees', 'Playable Sandboxes'],
      },
      {
        label: 'Creative & 3D Coding',
        items: ['Three.js (WebGL)', 'WebSockets & Web Audio', 'Interactive Web Toys', 'Custom SVG Craft'],
      },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Ganpat University',
    degree: 'Bachelor of Technology in Computer Engineering',
    scoreLabel: 'CGPA',
    scoreValue: '7.56',
    note: 'Core software engineering, full-stack systems, databases, and applied algorithms.',
  },
  {
    institution: 'Ganpat University',
    degree: 'Diploma in Computer Engineering',
    scoreLabel: 'CGPA',
    scoreValue: '8.71',
    note: 'Strong foundational grounding in programming, web technologies, and computer architecture.',
  },
  {
    institution: 'S.V. Shah Vidhyavihar (GSEB)',
    degree: 'Secondary School Certificate (SSC)',
    scoreLabel: 'Score',
    scoreValue: '83.5%',
    note: 'Mathematics and science distinction.',
  },
];
