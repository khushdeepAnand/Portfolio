export interface EducationItem {
  period: string;
  degree: string;
  place: string;
  detail: string;
  current?: boolean;
}

export const EDUCATION: EducationItem[] = [
  {
    period: '2025 — 2027',
    degree: 'Master of Computer Applications',
    place: 'Guru Nanak Dev Engineering College, Ludhiana',
    detail: 'Pursuing postgraduate study with focus on software engineering and data science.',
    current: true,
  },
  {
    period: '2022 — 2025',
    degree: 'Bachelor of Computer Applications',
    place: 'Noida International University',
    detail: 'Graduated with a cumulative GPA of 71%.',
  },
  {
    period: '2022',
    degree: 'Senior Secondary — Commerce with Maths',
    place: 'GGPS, Bokaro',
    detail: 'Completed with 81%.',
  },
  {
    period: '2020',
    degree: 'Secondary (X)',
    place: 'CFC Public School, Ludhiana',
    detail: 'Completed with 70%.',
  },
];

export const STATS = [
  { value: 4, suffix: '+', label: 'Years of learning & building' },
  { value: 2, suffix: '', label: 'Major projects shipped' },
  { value: 3, suffix: '', label: 'Languages spoken' },
  { value: 4, suffix: '', label: 'Professional certifications' },
] as const;

export const STRENGTHS = [
  {
    title: 'Problem Solving',
    description: 'Breaks down complex requirements into practical, working solutions.',
  },
  {
    title: 'Quick Learning',
    description: 'Picks up new tools and technologies fast and applies them right away.',
  },
  {
    title: 'Team Collaboration',
    description: 'Works effectively with others toward shared project goals.',
  },
  {
    title: 'Creative Thinking',
    description: 'Brings fresh, creative approaches to technical challenges.',
  },
  {
    title: 'AI-Assisted Workflows',
    description: 'Uses AI tools to speed up development and boost productivity.',
  },
] as const;

export const CERTIFICATIONS = [
  {
    title: 'Industrial Training in Data Analytics with ML/AI',
    issuer: 'Numitech Solutions · 6-week program',
    year: '2026',
    detail:
      'ISO 9001:2015 certified, college-facilitated training in data analysis, ML and AI workflows — graded Excellent Performance.',
  },
  {
    title: 'Deloitte Data Analytics Job Simulation',
    issuer: 'Forage',
    year: '2024',
  },
  {
    title: 'Google AI Professional Certificate',
    issuer: 'Google · Coursera',
    year: '2024',
    detail: '7-course program on applying AI across research, writing, data analysis and app building.',
  },
  {
    title: 'Programming Fundamentals using Python — Part 1',
    issuer: 'Coursera',
    year: '2023',
  },
] as const;

export const LEADERSHIP = [
  {
    title: 'Head of Cultural Club',
    org: 'School',
    description: 'Managed events and coordinated student activities across the year.',
  },
  {
    title: 'Led Dance & Music Group',
    org: 'College',
    description: 'Organized and performed at multiple college and inter-university events.',
  },
  {
    title: 'Vocalist & Instrumentalist',
    org: 'Guitar · Piano',
    description: 'Competed in inter-college competitions, blending creativity with teamwork.',
  },
  {
    title: 'Sports',
    org: 'Badminton · Basketball · Athletics',
    description: 'Competed actively and earned several competition wins.',
  },
] as const;