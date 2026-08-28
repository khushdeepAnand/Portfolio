export interface SkillGroup {
  label: string;
  skills: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Programming',
    skills: ['Python', 'SQL', 'JavaScript', 'OOP', 'DSA Basics'],
  },
  {
    label: 'Web Development',
    skills: ['HTML5', 'CSS3', 'REST APIs'],
  },
  {
    label: 'Data Science & ML',
    skills: ['Scikit-learn', 'Pandas', 'NumPy', 'Streamlit', 'Plotly'],
  },
  {
    label: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Excel'],
  },
];

export const HERO_STACK = ['Python', 'SQL', 'Streamlit', 'Scikit-learn', 'Plotly', 'Pandas'] as const;