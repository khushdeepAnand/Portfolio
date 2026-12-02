export interface SkillGroup {
  label: string;
  skills: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Data Analysis & Visualization',
    skills: ['Pandas', 'NumPy', 'Plotly', 'Matplotlib', 'Streamlit', 'SQL', 'Excel'],
  },
  {
    label: 'AI/ML & LLM',
    skills: ['Scikit-learn', 'PyTorch', 'Model Evaluation', 'Reinforcement Learning (DQN)', 'LLM Fine-tuning', 'Prompt Engineering', 'RAG', 'LangChain'],
  },
  {
    label: 'Programming',
    skills: ['Python', 'SQL', 'JavaScript'],
  },
  {
    label: 'Software Engineering',
    skills: ['Git', 'GitHub', 'pytest', 'VS Code', 'REST APIs', 'OOP', 'DSA Basics'],
  },
  {
    label: 'Web Development',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Streamlit'],
  },
];

export const HERO_STACK = ['Python', 'SQL', 'Pandas', 'Scikit-learn', 'PyTorch', 'Streamlit', 'Plotly', 'LLMs'] as const;