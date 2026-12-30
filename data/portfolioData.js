// EDIT: Update all personal information, links, skills, and projects in this single file.

export const portfolioData = {
  // EDIT: Your personal details
  name: 'noor hendawi',
  initials: 'nh',
  role: 'computer Engineer',
  availabilityBadge: 'Available for select projects & roles',
  location: 'Remote • Worldwide',
  bio: 'I design and build fast, accessible, and maintainable web applications with React and modern CSS. Focused on crisp user interfaces, strong architecture, and measurable performance.',

  // EDIT: Navigation links
  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],

  // EDIT: About section paragraphs
  about: {
    eyebrow: 'About & Skills',
    title: 'Engineering interfaces that feel effortless',
    paragraphs: [
      'Over the past seven years, I have partnered with product teams and startups to turn complex workflows into intuitive browser experiences. I care deeply about semantic HTML, responsive layout systems, and clean component APIs.',
      'When I am not writing frontend code, I contribute to open-source tooling, refine design systems, and mentor engineers on accessibility and web performance fundamentals.',
    ],
  },

  // EDIT: Grouped skills displayed in the About & Skills section
  skillGroups: [
    {
      category: 'Languages',
      items: ['JavaScript (ES2024)', 'TypeScript', 'HTML5', 'CSS3'],
    },
    {
      category: 'Frontend & Architecture',
      items: ['React', 'Vite', 'State Management', 'Design Systems'],
    },
    {
      category: 'Quality & Performance',
      items: ['Accessibility (WCAG)', 'Core Web Vitals', 'Vitest', 'Playwright'],
    },
    {
      category: 'Tooling & Workflow',
      items: ['Git & GitHub', 'CI/CD', 'REST & GraphQL', 'Figma'],
    },
  ],

  // EDIT: Projects displayed in the 2-column grid
  projects: [
    {
      id: 'metricboard',
      title: 'MetricBoard Analytics',
      year: '2026',
      description:
        'A lightweight SaaS dashboard for tracking real-time web vitals, conversion funnels, and regional traffic breakdowns with full keyboard navigation.',
      tech: ['React', 'Vite', 'CSS Variables', 'REST API'],
      liveUrl: 'https://example.com/metricboard',
      repoUrl: 'https://github.com/example/metricboard',
    },
    {
      id: 'slate-ui',
      title: 'Slate UI Component Kit',
      year: '2025',
      description:
        'An accessible, zero-dependency React primitive library featuring modals, menus, tabs, and form controls engineered to follow WAI-ARIA patterns.',
      tech: ['React', 'TypeScript', 'ARIA', 'Storybook'],
      liveUrl: 'https://example.com/slate-ui',
      repoUrl: 'https://github.com/example/slate-ui',
    },
    {
      id: 'tempo-notes',
      title: 'Tempo Markdown Notes',
      year: '2025',
      description:
        'A fast, local-first note-taking workspace with instant client-side search, split-pane Markdown preview, and automatic light/dark theming.',
      tech: ['React', 'LocalStorage', 'CSS Grid', 'Vite'],
      liveUrl: 'https://example.com/tempo-notes',
      repoUrl: 'https://github.com/example/tempo-notes',
    },
    {
      id: 'atlas-docs',
      title: 'Atlas Documentation Engine',
      year: '2024',
      description:
        'A static documentation template built for developer tools with clean typography, copy-to-clipboard code blocks, and high Lighthouse scores.',
      tech: ['React', 'Vite', 'Semantic HTML', 'GitHub Pages'],
      liveUrl: 'https://example.com/atlas-docs',
      repoUrl: 'https://github.com/example/atlas-docs',
    },
  ],

  // EDIT: Contact details & social links
  contact: {
    eyebrow: 'Contact',
    title: "Let's build something together",
    description:
      'Have a project in mind, a frontend role to discuss, or just want to connect? Send an email directly or find me on GitHub and LinkedIn.',
    email: 'noorhhh850@gamil.com',
    githubUrl: 'https://github.com/example',
    linkedinUrl: 'https://linkedin.com/in/example',
  },
};

