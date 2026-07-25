export type Project = {
  id: string;
  name: string;
  tagline: string;
  overview: string;
  problem: string;
  features: string[];
  stack: string[];
  github: string;
  demo: string;
  theme: 'indigo' | 'emerald' | 'amber' | 'rose';
  preview: {
    accent: string;
    soft: string;
    label: string;
    title: string;
    metric: string;
    metricLabel: string;
  };
};

export const projects: Project[] = [
  {
    id: 'fashion-avenue',
    name: 'Fashion Avenue Style',
    tagline: 'A modern e-commerce experience for a contemporary fashion label.',
    overview:
      'Fashion Avenue Style is a full-featured storefront built for a contemporary fashion label. It pairs an editorial lookbook with a fast, accessible checkout so shoppers can move from inspiration to purchase in minutes.',
    problem:
      'The brand needed a storefront that felt as premium as its editorial imagery, without the slow, bloated experiences that plague most fashion e-commerce sites.',
    features: [
      'Editorial lookbook with fast image transitions',
      'Cart and checkout with live order summary',
      'Product filtering by category, size, and color',
      'Responsive product galleries optimized for mobile',
      'Optimistic UI updates for cart actions',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Stripe', 'Supabase'],
    github: 'https://github.com/Akannicoded019',
    demo: 'https://github.com/Akannicoded019',
    theme: 'rose',
    preview: {
      accent: '#F472B6',
      soft: 'rgba(244, 114, 182, 0.12)',
      label: 'Storefront',
      title: 'Spring Collection 2025',
      metric: '42',
      metricLabel: 'Curated pieces',
    },
  },
  {
    id: 'sports-betting',
    name: 'Sports Betting Platform',
    tagline: 'Real-time odds, live scores, and a fast, accountable betting flow.',
    overview:
      'A real-time sports betting platform that streams live odds and scores while keeping the wagering flow transparent and accountable. Built to handle concurrent updates without blocking the interface.',
    problem:
      'Betting interfaces often freeze under live data updates. The platform needed to stream changing odds in real time while keeping every action responsive and verifiable.',
    features: [
      'Live odds streaming with optimistic bet placement',
      'Real-time score updates across multiple fixtures',
      'Bet slip with automatic payout calculation',
      'Account ledger with full transaction history',
      'Responsive data layer that handles concurrent updates',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'WebSockets', 'PostgreSQL'],
    github: 'https://github.com/Akannicoded019',
    demo: 'https://github.com/Akannicoded019',
    theme: 'emerald',
    preview: {
      accent: '#34D399',
      soft: 'rgba(52, 211, 153, 0.12)',
      label: 'Live',
      title: 'Premier League · Matchday',
      metric: '1.84',
      metricLabel: 'Live odds',
    },
  },
  {
    id: 'restaurant-3d',
    name: 'Restaurant 3D Website',
    tagline: 'An immersive dining experience with interactive table previews.',
    overview:
      'An immersive restaurant website that pairs a refined menu with interactive 3D table previews and a frictionless reservation system. Designed to make booking a table feel like part of the dining experience.',
    problem:
      'Static restaurant sites fail to convey atmosphere. The goal was to give prospective diners a genuine sense of the space and let them reserve a table in under a minute.',
    features: [
      'Interactive 3D table selection and reservation',
      'Refined, filterable menu with dietary tags',
      'Reservation flow with table and time preferences',
      'Smooth, performance-conscious scene transitions',
      'Optimized media loading for fast first paint',
    ],
    stack: ['React', 'Three.js', 'Tailwind CSS', 'Framer Motion', 'Supabase'],
    github: 'https://github.com/Akannicoded019',
    demo: 'https://github.com/Akannicoded019',
    theme: 'amber',
    preview: {
      accent: '#FBBF24',
      soft: 'rgba(251, 191, 36, 0.12)',
      label: 'Reservations',
      title: 'The Garden Table',
      metric: '7:30',
      metricLabel: 'Tonight',
    },
  },
  {
    id: 'student-portal',
    name: 'Student Portal',
    tagline: 'A centralized hub for grades, coursework, and academic records.',
    overview:
      'A student portal that consolidates grades, coursework, schedules, and academic records into a single, calm interface. Built to reduce the friction students face when juggling multiple academic systems.',
    problem:
      'Students were bouncing between separate systems for grades, coursework, and schedules, losing time and missing deadlines. The portal unifies all of it into one accountable view.',
    features: [
      'Unified dashboard for grades, coursework, and schedule',
      'Course materials with deadline tracking',
      'Role-based access for students and instructors',
      'Secure authentication and session management',
      'Exportable transcripts and academic records',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Supabase Auth'],
    github: 'https://github.com/Akannicoded019',
    demo: 'https://github.com/Akannicoded019',
    theme: 'indigo',
    preview: {
      accent: '#4F8CFF',
      soft: 'rgba(79, 140, 255, 0.12)',
      label: 'Dashboard',
      title: 'Spring Semester 2025',
      metric: '3.78',
      metricLabel: 'Current GPA',
    },
  },
];

export type SkillGroup = {
  category: string;
  description: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: 'Frontend',
    description: 'Interfaces that feel considered, fast, and accessible.',
    skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Vite'],
  },
  {
    category: 'Backend',
    description: 'APIs and data layers built to stay reliable under load.',
    skills: ['Node.js', 'Express', 'PostgreSQL', 'Supabase', 'Prisma', 'REST'],
  },
  {
    category: 'Tools',
    description: 'The workflow that keeps delivery steady and predictable.',
    skills: ['Git', 'GitHub Actions', 'Docker', 'Figma', 'Vercel', 'ESLint'],
  },
  {
    category: 'Learning',
    description: 'Currently exploring to stay ahead of where the web is going.',
    skills: ['Rust', 'WebGL', 'System Design', 'Edge Functions', 'tRPC', 'Drizzle'],
  },
];

export type ExperienceItem = {
  id: string;
  role: string;
  org: string;
  period: string;
  description: string;
  highlights: string[];
};

export const experience: ExperienceItem[] = [
  {
    id: 'indie-engineer',
    role: 'Full Stack Web Developer',
    org: 'Independent / Freelance',
    period: 'Present',
    description:
      'Designing and shipping end-to-end web products for clients — from discovery and interface design to deployment and ongoing maintenance.',
    highlights: [
      'Delivered production storefronts, dashboards, and booking systems',
      'Owned the full stack: database schema, APIs, and polished interfaces',
      'Maintained a consistent, calm design language across every project',
    ],
  },
  {
    id: 'feature-engineer',
    role: 'Frontend & Product Engineer',
    org: 'Project Engagements',
    period: 'Recent',
    description:
      'Focused on the interface layer — building responsive, accessible, and performant frontends for products with real users.',
    highlights: [
      'Built component systems reused across multiple products',
      'Improved Lighthouse performance scores into the 90s on key pages',
      'Collaborated with designers to translate intent into precise UI',
    ],
  },
  {
    id: 'foundations',
    role: 'Software Engineering Foundations',
    org: 'Self-directed Learning',
    period: 'Ongoing',
    description:
      'A continuous practice of building, breaking, and rebuilding — treating every project as a chance to refine fundamentals and taste.',
    highlights: [
      'Shipped four full-stack projects end-to-end',
      'Studied system design and performance engineering',
      'Adopted a test-first mindset for critical application paths',
    ],
  },
];

export const site = {
  name: 'Akanni Abdul-Baqi Oluwaseyi',
  alias: 'OmegaX',
  role: 'Full Stack Web Developer & Software Engineer',
  tagline:
    'Transforming bold ideas into immersive digital experiences through clean code and thoughtful design.',
  email: 'akannicoded019@gmail.com',
  phone: '08131290397',
  whatsapp: '09048306939',
  github: 'https://github.com/Akannicoded019',
  linkedin: 'https://www.linkedin.com/in/akanni-coded-bb1a90415',
  resumeUrl: '#',
  nav: [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ],
} as const;
