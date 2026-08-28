export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  eyebrow: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  contributions: string[];
  technologies: string[];
  links: ProjectLink[];
  metrics: ProjectMetric[];
  featured: boolean;
}

export const PROJECTS: Project[] = [
  {
    slug: 'stockpilot-ai',
    title: 'StockPilot AI',
    eyebrow: 'Featured project · 2025',
    tagline: 'AI-powered stock market analysis & prediction platform',
    description:
      'An interactive platform that trains machine-learning models for stock-price forecasting and lets users explore technical indicators, historical trends and cross-stock performance comparisons.',
    problem:
      'Retail investors rarely have a single, approachable tool to forecast price trends and compare stock performance across technical indicators.',
    solution:
      'A Streamlit application that combines scikit-learn forecasting models with interactive Plotly dashboards, Google OAuth sign-in and a responsive interface.',
    contributions: [
      'Implemented ML models for stock-price forecasting and performance comparison',
      'Built dashboards with technical indicators, historical trends and visual analytics',
      'Integrated secure Google OAuth authentication and a responsive UI',
    ],
    technologies: ['Python', 'Scikit-learn', 'Streamlit', 'Plotly', 'Pandas'],
    links: [
      { label: 'Live demo', url: 'https://stockpilot-ai.streamlit.app' },
      { label: 'View code', url: 'https://github.com/khushdeepAnand' },
    ],
    metrics: [
      { value: 'Forecast', label: 'ML price models' },
      { value: 'Dashboards', label: 'Live indicators' },
      { value: 'OAuth', label: 'Secure sign-in' },
    ],
    featured: true,
  },
  {
    slug: 'student-management-system',
    title: 'Student Management System',
    eyebrow: 'Project · 2024',
    tagline: 'Console-based student records application',
    description:
      'A console application for managing student records — adding, updating, searching, viewing and deleting entries with persistent file-based storage.',
    problem:
      'Student records kept in spreadsheets are hard to search and track consistently across sessions.',
    solution:
      'A Python CLI that applies core OOP and file-handling concepts to store and manipulate records durably between runs.',
    contributions: [
      'Built CRUD workflows with search and listing views',
      'Implemented file handling for persistent data storage',
      'Applied functions, loops, conditionals and dictionaries',
    ],
    technologies: ['Python', 'File Handling', 'OOP'],
    links: [{ label: 'View code', url: 'https://github.com/khushdeepAnand' }],
    metrics: [
      { value: 'CRUD', label: 'Record workflows' },
      { value: '100%', label: 'Persistent storage' },
      { value: 'Python', label: 'Core language' },
    ],
    featured: false,
  },
];