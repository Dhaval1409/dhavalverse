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
    id: 'aria-ai-employee',
    title: 'Aria — AI Employee for Small Businesses',
    subtitle: 'Telegram NLP Booking & Owner Command Platform',
    category: 'Functional',
    year: '2025',
    featured: true,
    image: '/src/assets/images/project_aria_ai_1797406936587.jpg',
    galleryImages: [
      '/src/assets/images/project_uiux_system_1797406939017.jpg',
      '/src/assets/images/project_portfolio_cms_1797406939656.jpg',
    ],
    interactivePlayground: false,
    summary:
      'Full-stack AI booking automation platform where customers chat naturally on Telegram to schedule, view, or cancel appointments while business owners manage slots, leads, and broadcast messaging from one dashboard.',
    highlights: [
      'Built an AI chat engine with Gemini and Groq that extracts service, date, and time from free-text Telegram messages.',
      'Engineered a shared slot engine across businesses, services, and appointments in MongoDB to prevent double-bookings.',
      'Implemented a 0–100 lead tracking score ranking customers by recency, engagement, and booking intent.',
      'Added multi-tenant email/password login (JWT & bcrypt) with isolated business data and platform admin metrics.',
    ],
    stack: [
      'Next.js',
      'TypeScript',
      'Node.js',
      'Express',
      'MongoDB',
      'Telegram Bot API',
      'Gemini / Groq',
      'JWT & bcrypt',
    ],
    githubUrl: 'https://github.com/Dhaval1409',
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
        label: 'Creative Coding',
        items: ['Interactive Web Toys', 'Custom SVG Craft', 'Rapid Prototyping'],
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
