export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  stack: string[];
  githubUrl?: string;
  highlights: string[];
  metricLabel: string;
  metricValue: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  items: string[];
}

export const RESUME = {
  name: 'Tushar Srivastava',
  firstName: 'Tushar',
  lastName: 'Srivastava',
  role: 'Data Analytics & Data Engineering Undergraduate',
  tagline: 'Turning raw datasets into validated pipelines, analytical insights, and predictive models.',
  email: 'tushsrivastava45@gmail.com',
  phone: '+91 9518036020',
  location: 'Ambala, Haryana',
  linkedin: 'https://www.linkedin.com/in/tushar-srivastava-da',
  githubProfile: 'https://github.com/Tushar-Git45',
  githubUsername: 'Tushar-Git45',
  resumePdfUrl: './Tushar_Srivastava_Resume.pdf',
  resumeFileName: 'Tushar_Srivastava_Resume.pdf',
  summary:
    'Computer Science undergraduate (2027) with hands-on experience in data analytics, SQL-based data extraction, Python-driven ETL pipelines, and data quality monitoring. Skilled in Python, SQL, Pandas, NumPy, Power BI, and Excel, with practical experience in data validation, anomaly detection, dashboard development, and workflow automation. Experienced in transforming raw datasets into structured, analysis-ready data and building reliable data workflows. Seeking entry-level opportunities in Data Analytics and Data Engineering.',
  education: {
    institution: 'Chandigarh University',
    degree: 'B.E. in Computer Science & Engineering',
    expectedGraduation: '2027',
    coursework: [
      'Database Management Systems (DBMS)',
      'Big Data Concepts',
      'Machine Learning',
      'Statistics',
    ],
  },
  experience: [
    {
      company: 'LaunchED Global',
      mode: 'Remote',
      role: 'Data Science Intern',
      period: 'May 2025 – July 2025',
      bullets: [
        'Performed data cleaning, preprocessing, and exploratory data analysis using Python to generate meaningful insights.',
        'Applied Random Forest and Logistic Regression for predictive modelling and pattern identification.',
        'Created data visualizations using Python libraries and used SQL for data extraction, validation, and analysis.',
      ],
      tools: ['Python', 'SQL', 'Random Forest', 'Logistic Regression', 'EDA', 'Visualization'],
    },
  ],
  projects: [
    {
      id: 'datasentinel',
      title: 'DataSentinel',
      subtitle: 'Data Quality & Pipeline Monitor',
      stack: ['Python', 'Pandas', 'SQL', 'DuckDB', 'YAML', 'Streamlit'],
      githubUrl: 'https://github.com/Tushar-Git45/datasentinel-data-quality-monitor',
      highlights: [
        'Built a data quality monitoring pipeline to validate and analyze 541,909 records from the UCI Online Retail dataset.',
        'Implemented configurable quality checks, issue reports, and an interactive Streamlit dashboard using DuckDB.',
      ],
      metricLabel: 'Validated Records',
      metricValue: '541,909',
    },
    {
      id: 'transport-demand',
      title: 'Transport Demand Prediction System',
      subtitle: 'Predictive ML Workflow & Demand Analysis',
      stack: ['Python', 'Google Colab', 'Random Forest', 'Logistic Regression'],
      highlights: [
        'Developed a machine learning project involving data preprocessing, exploratory analysis, and transport demand prediction.',
        'Implemented Random Forest and Logistic Regression to identify patterns and generate data-driven insights.',
      ],
      metricLabel: 'ML Models Applied',
      metricValue: '2 Models',
    },
  ] as ProjectItem[],
  skills: [
    {
      id: 'programming',
      label: 'Programming',
      shortLabel: 'Code',
      description: 'Core languages for automation, analytical scripting, and querying.',
      items: ['Python', 'SQL', 'Java', 'C++'],
    },
    {
      id: 'data-analysis',
      label: 'Data Analysis',
      shortLabel: 'Analysis',
      description: 'Turning raw tabular datasets into statistically sound insights.',
      items: ['Pandas', 'NumPy', 'Excel', 'EDA', 'Statistical Analysis'],
    },
    {
      id: 'machine-learning',
      label: 'Machine Learning',
      shortLabel: 'ML',
      description: 'Supervised classification and ensemble demand modelling.',
      items: ['Random Forest', 'Logistic Regression', 'Predictive Modelling'],
    },
    {
      id: 'data-engineering',
      label: 'Data Engineering & Databases',
      shortLabel: 'Data Eng',
      description: 'Reliable ETL workflows, anomaly checks, and embedded OLAP querying.',
      items: ['ETL', 'Data Cleaning', 'Data Validation', 'DuckDB'],
    },
    {
      id: 'visualization',
      label: 'Visualization & Tools',
      shortLabel: 'Viz & Tools',
      description: 'Executive BI dashboards, notebooks, and version-controlled delivery.',
      items: ['Power BI', 'Tableau', 'Matplotlib', 'Streamlit', 'Google Colab', 'Git', 'GitHub'],
    },
  ] as SkillCategory[],
  certifications: [
    {
      title: 'Data Analytics Job Simulation',
      issuer: 'Deloitte Australia',
      focus: 'Large-dataset interpretation & insight communication',
      tags: ['Data Analytics', 'Large Datasets', 'Insight Communication'],
    },
    {
      title: 'Data Science Certification',
      issuer: 'LaunchED Global',
      focus: 'Statistical analysis, data pipeline development & Python',
      tags: ['Statistical Analysis', 'Data Pipelines', 'Python'],
    },
  ],
};

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certs' },
  { id: 'contact', label: 'Contact' },
] as const;
