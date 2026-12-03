import type { ExperienceItem } from './types';

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'expTile1',
    role: 'AIML Engineer',
    company: 'Teceze Ltd',
    tileDuration: 'March 2026 - Present',
    modalDuration: 'March 2026 - Present',
    status: 'Current',
    iconClass: 'fas fa-robot',
    details: [
      'Built a RAG assistant for site engineers to query Standard Operating Procedures (SOPs) and technical manuals.',
      'Integrated LLMs into application workflows with prompt engineering, contextual grounding, and response validation.',
      'Built and tested Model Context Protocol (MCP) integrations for tool-driven engineering workflows.',
      'Automated LMS candidate registration and assessment allocation via internal web tooling.',
      'Developed Python backend services, REST API integrations, and SQL-backed applications.',
    ],
    techs: ['Python', 'RAG', 'LLMs', 'MCP', 'REST APIs', 'Prompt Engineering'],
  },
  {
    id: 'expTile2',
    role: 'Data Science Intern',
    company: 'V3 Analytics',
    tileDuration: 'Jul 2024 - Aug 2024',
    modalDuration: '2024 (6 Months)',
    iconClass: 'fas fa-chart-line',
    details: [
      'Cleaned and preprocessed industrial datasets using Python, Pandas, and NumPy.',
      'Trained predictive models with scikit-learn and charted findings in Matplotlib and Seaborn.',
      'Built Power BI dashboards using Power Query and DAX to track business KPIs.',
    ],
    techs: [
      'Python',
      'Pandas',
      'NumPy',
      'scikit-learn',
      'Matplotlib',
      'Seaborn',
      'Power BI',
      'DAX',
    ],
  },
  {
    id: 'expTile3',
    role: 'Django Framework Intern',
    company: 'RV Tech Learn',
    tileDuration: 'Feb 2024 - Mar 2024',
    modalDuration: '2024 (3 Months)',
    iconClass: 'fab fa-python',
    details: [
      'Built REST APIs and user authentication flows in Django.',
      'Integrated SQLite database schemas and ORM queries.',
      'Evaluated new backend libraries with the engineering team.',
    ],
    techs: ['Django', 'Bootstrap', 'SQLite'],
  },
];
