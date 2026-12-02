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
    tagline: 'AI-powered stock market analysis & forecasting platform',
    description:
      "A full-stack investment research platform spanning market analysis, machine-learning forecasting, portfolio tracking and watchlists — backed by 79 automated tests.",
    problem:
      'Retail investors rarely have a single, approachable tool to forecast price trends, benchmark models and track portfolios across technical indicators.',
    solution:
      'A Streamlit application combining ML forecasting pipelines with interactive dashboards, secure authentication and portfolio analytics.',
    contributions: [
      'Built a full-stack investment research platform in Streamlit spanning market analysis, ML forecasting, portfolio tracking and watchlists, backed by 79 automated tests',
      'Designed a forecasting pipeline benchmarking 3 ML models (Linear Regression, Decision Tree, Random Forest) against a naive baseline using expanding-window walk-forward validation to avoid lookahead bias, ranked by RMSE, MAE, MAPE, R² and directional accuracy',
      'Computed 11 technical indicators (SMA, EMA, RSI, MACD, Bollinger Bands, ATR, ROC, OBV, Stochastic Oscillator, returns, volatility) across NSE, BSE, NASDAQ, NYSE, indices, commodities, ETFs and crypto',
      'Implemented secure authentication (bcrypt/scrypt + Google OAuth via Authlib) and portfolio analytics with P&L tracking, allocation breakdown and CSV/PDF export',
    ],
    technologies: ['Python', 'Streamlit', 'Scikit-learn', 'SQLite', 'Pandas'],
    links: [
      { label: 'Live demo', url: 'https://stockpilot-ai.streamlit.app' },
      { label: 'View code', url: 'https://github.com/khushdeepAnand' },
    ],
    metrics: [
      { value: '79', label: 'Automated tests' },
      { value: '11', label: 'Technical indicators' },
      { value: '3', label: 'ML models benchmarked' },
    ],
    featured: true,
  },
  {
    slug: 'lunar-ai',
    title: 'Lunar AI',
    eyebrow: 'Project · 2026',
    tagline: 'Deep Q-Network agent that learns to land a spacecraft',
    description:
      'A reinforcement-learning agent trained from reward signals alone in Gymnasium’s LunarLander-v3 physics simulation, paired with a Streamlit mission-control dashboard for live simulation, training runs and experiment comparison.',
    problem:
      'Landing a rocket is a control problem with discrete actions and expensive failure. There is no labelled dataset of correct thruster commands, and hand-writing a controller means solving the dynamics analytically.',
    solution:
      'A DQN built in PyTorch that learns a landing policy from a scalar reward, plus an analytics dashboard that charts real training logs, compares experiments and inspects saved checkpoints — reporting measured results and limitations rather than cherry-picked outcomes.',
    contributions: [
      'Built a Deep Q-Network in PyTorch that learns to land a spacecraft from reward signals alone in Gymnasium’s LunarLander-v3, with a Streamlit/Plotly dashboard for live simulation, training and experiment comparison',
      'Kept terminated and truncated strictly separate so the 1000-step time limit never teaches the agent that the world ends, computing Bellman targets from a frozen target network over a preallocated experience-replay buffer',
      'Found that a simple legs-down success check counted crashes as landings (7 of 30 random-policy episodes) and defined a stricter safe-landing metric in its place',
      'Evaluated the best saved checkpoint on 100 held-out episodes: 80% safe landings (0 crashes, 4 timeouts, 16 off-pad) and mean return 252.9, versus −182.6 for random play over 30 episodes — single training seed, with the reward-shaping comparison reported as inconclusive',
    ],
    technologies: ['Python', 'PyTorch', 'Gymnasium', 'Reinforcement Learning', 'Streamlit', 'Plotly'],
    links: [
      { label: 'View code', url: 'https://github.com/khushdeepAnand/Lunar-Lander-Ai' },
    ],
    metrics: [
      { value: '80%', label: 'Safe landings' },
      { value: '100', label: 'Held-out episodes' },
      { value: '252.9', label: 'Mean return (vs −182.6 random)' },
    ],
    featured: false,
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