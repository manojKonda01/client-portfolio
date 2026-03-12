export const portfolioData = {
  name: 'Harika Paamu',
  title: 'Data Scientist · ML & Generative AI · Financial Risk & Analytics',
  tagline:
    'Data Scientist specializing in ML, NLP, and Generative AI for risk, fraud, and forecasting in finance and retail.',
  description:
    "I'm a Data Scientist with ~4 years of experience building production-grade ML, NLP, and Generative AI solutions across finance, BFSI, and retail. I work end-to-end—from data pipelines and model development to RAG systems and MLOps—to deliver interpretable, high-impact models that reduce risk and drive decisions at scale.",
  email: 'harika@example.com',
  location: 'Remote',
  resumeUrl: '#',
};

export const skillsData = {
  'Core ML & AI': [
    'Supervised Learning',
    'Unsupervised Learning',
    'XGBoost',
    'LightGBM',
    'CatBoost',
    'Time Series',
    'Prophet',
    'LSTM',
    'Anomaly Detection',
    'SHAP',
    'LIME',
  ],
  'Generative AI & NLP': [
    'GPT-4',
    'LLaMA',
    'Falcon',
    'Transformers',
    'RAG',
    'LangChain',
    'Semantic Search',
    'Embeddings',
    'Vector Databases',
    'FAISS',
    'Pinecone',
    'Weaviate',
  ],
  'Data & MLOps': [
    'PySpark',
    'ETL / ELT',
    'MLflow',
    'Docker',
    'Kubernetes',
    'CI/CD for ML',
    'Real-time monitoring',
    'API integration',
  ],
  'Cloud & Tools': [
    'AWS (SageMaker, EC2, S3, Lambda)',
    'GCP (Vertex AI, BigQuery)',
    'Azure (ADF, Azure ML, Azure SQL)',
    'Tableau',
    'Power BI',
    'Python',
    'SQL',
  ],
};

export const experienceData = [
  {
    id: 1,
    role: 'Data Scientist',
    company: 'JPMorgan Chase',
    location: 'OH, USA',
    duration: 'Dec 2024 – Present',
    highlights: [
      'Built ML pipelines for credit risk and PD modeling on 10M+ accounts improving risk accuracy by 25%.',
      'Deployed NLP models (BERT, spaCy) to analyze tickets and transaction notes reducing review time from 6 hours to under 2 hours.',
      'Implemented RAG + semantic search with Pinecone over 500K+ transactions enabling sub-500ms retrieval.',
      'Achieved ROC-AUC 0.91 on anomaly detection models.',
      'Built LLM workflows with LangChain + GPT for fraud/AML investigations.',
      'Implemented MLflow + FastAPI monitoring.',
    ],
  },
  {
    id: 2,
    role: 'Data Scientist',
    company: 'Hexaware Technologies',
    location: 'India',
    duration: 'Dec 2020 – Jul 2023',
    highlights: [
      'Fraud detection models on 5M+ transactions improving precision by 28%.',
      'Time series forecasting using Prophet and LSTM reducing variance by 22%.',
      'NLP analytics on 1M+ customer interactions improving retention by 15%.',
      'Real-time anomaly detection using Spark + FastAPI + AWS Lambda.',
      'Risk scoring ensembles using LightGBM and Random Forest.',
      'Executive dashboards with Tableau and Power BI.',
      'Full MLOps implementation using MLflow, Docker, Kubernetes, Azure ML.',
    ],
  },
];

export const educationData = [
  {
    id: 1,
    degree: 'M.S. Information Technology',
    institution: 'Loyola University Chicago',
    duration: 'Aug 2023 – May 2025',
    gpa: '4.0',
  },
  {
    id: 2,
    degree: 'B.S. Computer Science & Forensic Science',
    institution: 'RBVRR Women\'s College',
    duration: 'Jun 2019 – May 2022',
    gpa: '3.95',
  },
];

export const certificationsData = [
  {
    id: 1,
    title: 'Microsoft Certified: Power BI Data Analyst Associate (PL-300)',
    issuer: 'Microsoft',
    date: '2024',
  },
  {
    id: 2,
    title: 'Microsoft Certified: Fabric Data Engineer Associate (DP-700)',
    issuer: 'Microsoft',
    date: '2024',
  },
];

export const socialLinks = [
  {
    id: 1,
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/harika',
    icon: 'FaLinkedin',
  },
  {
    id: 2,
    name: 'GitHub',
    url: 'https://github.com/harika',
    icon: 'FaGithub',
  },
  {
    id: 3,
    name: 'Email',
    url: 'mailto:harika@example.com',
    icon: 'MdEmail',
  },
];

export const navigationItems = [
  { id: 1, label: 'Home', href: '#hero' },
  { id: 2, label: 'Skills', href: '#skills' },
  { id: 3, label: 'Experience', href: '#experience' },
  { id: 4, label: 'Education', href: '#education' },
  { id: 5, label: 'Contact', href: '#contact' },
];
