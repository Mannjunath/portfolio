import type { PortfolioData } from '~/types/portfolio'

export const portfolioData: PortfolioData = {
  site: {
    title: 'Manjunath R S | Principal Engineer',
    description:
      'Manjunath R S — Principal Engineer specializing in frontend architecture, web and mobile engineering, enterprise commerce and product delivery.',
    brandMark: 'M.',
    firstName: 'Manjunath',
    initials: 'R S',
    fullName: 'Manjunath R S',
  },

  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Expertise', href: '#expertise' },
    { label: 'Work', href: '#work' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact', isCta: true },
  ],

  hero: {
    eyebrow: 'PRINCIPAL ENGINEER · PRODUCT ENGINEERING',
    headingLine1: 'Building software',
    headingLine2Prefix: 'that ',
    headingEmphasis: 'scales.',
    greeting: "Hi, I'm Manjunath R S.",
    copy: 'I design and deliver maintainable, high-performance web and mobile applications, with a focus on frontend architecture, enterprise commerce and modern product experiences.',
    primaryCta: { label: 'Explore my work', href: '#work' },
    secondaryCta: { label: 'Get in touch', href: '#contact' },
    social: [
      { label: 'GitHub', href: 'https://github.com/manjunath-rs' },
      { label: 'LinkedIn', href: 'https://linkedin.com/in/manjunath-rs' },
    ],
    location: 'Mysuru, India',
  },

  facts: [
    { value: '16+', label: 'Years in software engineering' },
    { value: 'Frontend', label: 'Architecture & UI systems' },
    { value: 'Enterprise', label: 'Commerce & multi-site platforms' },
  ],

  about: {
    kicker: 'ABOUT ME',
    headingLines: ['Engineering with', 'a long-term view.'],
    photo: {
      src: 'images/profile.jpg',
      alt: 'Manjunath R S — Principal Engineer',
    },
    paragraphs: [
      "I'm a Principal Engineer with over 16 years of experience building enterprise web applications, cross-platform mobile apps, and digital commerce platforms. My work connects product needs with thoughtful technical decisions — from modular UI systems and API integrations to multi-tenant architecture and CI/CD release delivery.",
      "I'm particularly passionate about making complex systems easier to evolve, building reusable components, improving performance, and supporting engineering teams through technical guidance. I'm also exploring AI-assisted workflows and AI-enabled product experiences.",
    ],
    note: 'Focused on the next step in my career: software and frontend architecture.',
  },

  expertise: {
    kicker: 'TECHNICAL EXPERTISE',
    heading: 'From interface to architecture.',
    intro: 'The tools and engineering practices I bring to modern web and mobile products.',
    items: [
      {
        id: 'frontend',
        icon: '</>',
        title: 'Frontend & mobile engineering',
        description:
          'Composable, accessible web and mobile interfaces built with modern frameworks.',
        tags: [
          'Vue 3',
          'Nuxt',
          'React',
          'Next.js',
          'React Native',
          'Expo',
          'TypeScript',
          'Tailwind CSS',
          'PrimeVue',
        ],
      },
      {
        id: 'architecture',
        icon: '▦',
        title: 'Architecture & performance',
        description:
          'Reusable UI systems, state management, server rendering and multi-tenant design.',
        tags: ['Component architecture', 'Pinia', 'SSR / SSG', 'Core Web Vitals', 'SEO'],
      },
      {
        id: 'backend',
        icon: '⌘',
        title: 'Backend & integration',
        description:
          'Connecting scalable frontend applications to data and distributed services.',
        tags: ['Node.js', 'Express', 'REST APIs', 'PostgreSQL', 'Prisma', 'MongoDB'],
      },
      {
        id: 'ai-practices',
        icon: '✳',
        title: 'AI & engineering practices',
        description:
          'Using AI-assisted tooling alongside CI/CD pipelines, code reviews, modernization and release coordination.',
        tags: ['CI/CD', 'Codex', 'Claude Code', 'Gemini', 'Git', 'Agile', 'Code reviews'],
      },
    ],
  },

  work: {
    kicker: 'SELECTED WORK',
    heading: 'Solving real product challenges.',
    intro: 'A selection of professional and personal engineering initiatives.',
    projects: [
      {
        id: 'cms-page-builder',
        type: 'PERSONAL PROJECT · IN DEVELOPMENT',
        title: 'CMS Page Builder',
        description:
          'A schema-driven, drag-and-drop page builder initiative for multi-site commerce experiences, with flexible layouts, reusable widgets and controlled editing of core commerce functionality.',
        tags: ['Nuxt', 'Vue', 'Node.js', 'Prisma', 'PostgreSQL'],
        visual: 'cms',
        featured: true,
      },
      {
        id: 'sigma-portal',
        type: 'ENTERPRISE PRODUCT',
        title: 'Sigma Portal',
        description:
          'Frontend feature delivery, reusable modules and ongoing enhancements for an enterprise portal.',
        tags: ['Frontend architecture', 'Reusable UI', 'Product delivery'],
        visual: 'portal',
      },
      {
        id: 'multi-site-commerce',
        type: 'ENTERPRISE ARCHITECTURE',
        title: 'Multi-site commerce platform',
        description:
          'Site and tenant configuration, centralized console-server integration, and dynamic resolution of backend services.',
        tags: ['Multi-tenancy', 'API integration', 'Configuration'],
        visual: 'tenant',
      },
      {
        id: 'storefronts-modernization',
        type: 'B2B E-COMMERCE',
        title: 'Storefronts & modernization',
        description:
          'Feature delivery, deployment coordination, production support and incremental modernization of established commerce applications.',
        tags: ['SSR', 'Performance', 'Release delivery'],
        visual: 'commerce',
      },
    ],
    deployments: {
      badge: 'CURRENT FOCUS · CORE PRODUCT',
      heading: 'Core product & golden-image platform',
      description:
        'Currently focused on evolving our core commerce product — a standardized, production-ready golden-image baseline that we roll out to new enterprise customers with tailored frontend customization, theming, and extensible UI modules.',
      highlights: [
        'Golden-image baseline',
        'Customer frontend customization',
        'Repeatable rollouts',
        'Theming & UI extensibility',
        'Core product architecture',
      ],
    },
  },

  experience: {
    kicker: 'CAREER JOURNEY',
    heading: 'Experience rooted in product engineering.',
    intro:
      'From web development to technical leadership, with a consistent focus on delivering dependable enterprise software.',
    timeline: [
      {
        id: 'unilog-principal',
        period: 'OCT 2016 — PRESENT',
        role: 'Principal Engineer',
        company: 'Unilog Content Solutions Pvt. Ltd.',
        summary:
          'Lead frontend engineering and enterprise feature delivery, evolve modular UI systems, support multi-site architecture and coordinate CI/CD releases.',
      },
      {
        id: 'diya-senior',
        period: 'JUL 2013 — OCT 2016',
        role: 'Senior Software Engineer',
        company: 'Diya Systems',
        summary:
          'Built responsive UI layers for commerce platforms integrated with distributed backend and ERP services.',
      },
      {
        id: 'unilog-senior-web',
        period: 'AUG 2010 — JUL 2013',
        role: 'Senior Web Developer',
        company: 'Unilog Content Solutions',
        summary:
          'Developed standards-compliant web interfaces, JavaScript modules and commerce templates.',
      },
      {
        id: 'hayasoft-se',
        period: 'JUL 2008 — AUG 2010',
        role: 'Software Engineer',
        company: 'Hayasoft Technologies',
        summary:
          'Developed client-side application modules in JavaScript, HTML and CSS.',
      },
    ],
    education: {
      label: 'Education',
      degree: 'Bachelor of Science · Physics, Mathematics, Computer Science',
      institution: 'University of Mysore',
    },
  },

  contact: {
    kicker: "LET'S CONNECT",
    headingLines: ["Let's build something", 'that lasts.'],
    copy: "Interested in software architecture, frontend engineering or product development? I'd love to connect.",
    email: { label: 'Send an email', href: 'mailto:r.s.mannju@gmail.com' },
    linkedin: {
      label: 'Connect on LinkedIn',
      href: 'https://linkedin.com/in/manjunath-rs',
    },
    github: {
      label: 'View GitHub profile',
      href: 'https://github.com/manjunath-rs',
    },
  },
}
