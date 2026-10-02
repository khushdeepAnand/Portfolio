export interface SkillGroup {
  label: string;
  skills: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Data Analysis & Visualization',
    skills: ['Pandas', 'NumPy', 'Plotly', 'Streamlit', 'SQL', 'Excel'],
  },
  {
    label: 'AI/ML & LLM',
    skills: ['Scikit-learn', 'LLM Fine-tuning', 'Prompt Engineering', 'RAG', 'LangChain'],
  },
  {
    label: 'Programming',
    skills: ['Python', 'SQL', 'JavaScript'],
  },
  {
    label: 'Software Engineering',
    skills: ['Git', 'GitHub', 'VS Code', 'REST APIs', 'OOP', 'DSA Basics'],
  },
  {
    label: 'Web Development',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Streamlit'],
  },
];

export const HERO_STACK = ['Python', 'SQL', 'Pandas', 'Scikit-learn', 'Streamlit', 'Plotly', 'LLMs', 'RAG'] as const;