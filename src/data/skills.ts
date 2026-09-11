export interface SkillGroup {
  label: string;
  skills: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Programming',
    skills: ['Python', 'SQL'],
  },
  {
    label: 'Data Science & ML',
    skills: ['Scikit-learn', 'Pandas', 'NumPy', 'Streamlit', 'Plotly'],
  },
  {
    label: 'Web',
    skills: ['HTML5', 'CSS3', 'JavaScript'],
  },
  {
    label: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Excel'],
  },
  {
    label: 'Concepts',
    skills: ['OOP', 'File Handling', 'DSA Basics', 'REST APIs'],
  },
];

export const HERO_STACK = ['Python', 'SQL', 'Streamlit', 'Scikit-learn', 'Plotly', 'Pandas'] as const;