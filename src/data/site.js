// ─────────────────────────────────────────────────────────────
// All site content lives here. Edit this file to update the site.
// Empty strings hide the related link/button automatically.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Tanvi Chiman',
  tagline: 'Full-Stack Software Developer',
  email: 'tanvivchiman@gmail.com',
  phone: '',
  location: 'Galway, Ireland',
  linkedin: 'https://linkedin.com/in/tanvi-chiman-9486691bb',
  github: 'https://github.com/TanviC1314',
  cvUrl: '',
  formEndpoint: 'https://formsubmit.co/ajax/tanvivchiman@gmail.com',
};

export const navLinks = [
  { id: 'home',       label: 'Home' },
  { id: 'work',       label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'about',      label: 'About' },
  { id: 'contact',    label: 'Contact' },
];

// Rotated in the hero headline typewriter effect
export const heroTitles = [
  'Full-Stack Software Developer',
  'Backend Developer',
  'Java & Python Developer',
  'Data Engineer',
  'AI & Data Enthusiast',
];

export const capabilities = [
  'Backend & Full-Stack Development',
  'Java · Python · Node.js',
  'Data Engineering & Analytics',
  'Practical AI & LLM Applications',
];

export const projects = [
  {
    id: 'agentops',
    title: 'AgentOps – AI Incident Response Platform',
    description:
      'AI-powered incident detection and triage platform that orchestrates agents to analyse, classify and suggest remediation for infrastructure incidents — with human approval before critical actions.',
    tech: ['Python', 'FastAPI', 'LangGraph', 'Node.js', 'TypeScript', 'Docker', 'Prometheus'],
    categories: ['AI', 'Software'],
    art: 'agentops',
    url: 'https://github.com/TanviC1314/AgentOps-AI-Incident-Response',
    demo: 'https://youtu.be/IQwtb1oLbGU',
    achievement: 'Winner & Team Lead · Innovations 2025 National Hackathon (200+ participants)',
    featured: true,
  },
  {
    id: 'shiftsync',
    title: 'ShiftSync – Workforce Management Platform',
    description:
      'Multi-tenant workforce management system for shift-based businesses, with a staff PWA and an owner/manager dashboard sharing one API. JWT auth, role-based access and business-level data isolation are enforced server-side; scheduling and analytics are in active development.',
    tech: ['Java 21', 'Spring Boot 3', 'PostgreSQL', 'React', 'TypeScript', 'Vite', 'Docker'],
    categories: ['Software', 'Web'],
    art: 'shiftsync',
    url: 'https://github.com/TanviC1314/ShiftSync',
    demo: '',
    achievement: 'Funding in progress',
  },
  {
    id: 'returnloop',
    title: 'ReturnLoop – Returns & Resale Management Platform',
    description:
      'Fully funded platform for managing product returns, approvals and resale workflows for retail and e-commerce, with a separate AI service exploring automated condition assessment and restock/resale recommendations. Currently in development.',
    tech: ['Java 21', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Redis', 'Kafka', 'Python', 'FastAPI', 'Docker'],
    categories: ['Software', 'Web'],
    art: 'returnloop',
    url: 'https://github.com/TanviC1314/ReturnLoop',
    demo: '',
    achievement: 'Fully funded',
  },
  {
    id: 'accessable',
    title: 'AccessAble – Accessibility Reporting & Resolution Platform',
    description:
      'Funded platform connecting the public with the organisations responsible for fixing accessibility barriers, with map-based reporting, a geospatial backend and an organisation dashboard for triaging and resolving issues. Currently in early development.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Python', 'FastAPI', 'PostgreSQL', 'PostGIS', 'MapLibre', 'Docker'],
    categories: ['Software', 'Web'],
    art: 'accessable',
    url: 'https://github.com/TanviC1314/AccessAble',
    demo: '',
    achievement: 'Funded project',
  },
  {
    id: 'fintrack',
    title: 'FinTrack – Personal Finance & Transaction System',
    description:
      'Backend-focused finance system with accounts, budgets and atomic transfers between a user’s own accounts — row-locked and idempotency-keyed so a retried request can never move money twice. Backed by 544 automated tests and ~98% backend coverage, with a React dashboard on top.',
    tech: ['Java 21', 'Spring Boot 3', 'PostgreSQL', 'Flyway', 'React', 'TypeScript', 'Docker'],
    categories: ['Software', 'Data'],
    art: 'fintrack',
    url: 'https://github.com/TanviC1314/fintrack-personal-finance-system',
    demo: '',
  },
  {
    id: 'accommodation',
    title: 'HomeScope Ireland – Housing Crisis Intelligence Platform',
    description:
      'Data analytics platform that collects official Irish housing statistics (CSO, data.gov.ie), cleans and reconciles them against published totals, loads them into PostgreSQL and presents the evidence through an interactive Streamlit dashboard with a transparent policy scenario simulator.',
    tech: ['Python', 'pandas', 'PostgreSQL', 'Streamlit', 'Plotly', 'pytest'],
    categories: ['Data', 'Software'],
    art: 'accommodation',
    url: 'https://github.com/TanviC1314/HomeScope-Ireland',
    demo: '',
  },
  {
    id: 'inventory',
    title: 'Inventory Management System',
    description:
      'Full-stack inventory and order management system for retailers and distributors, with product, dealer, order and payment CRUD, low-stock alerts, image uploads and an analytics dashboard with charts.',
    tech: ['Node.js', 'Express', 'PostgreSQL', 'JWT', 'React', 'Vite', 'Tailwind CSS'],
    categories: ['Software', 'Web'],
    art: 'inventory',
    url: 'https://github.com/TanviC1314/Inventory-Management-System',
    demo: '',
  },
  {
    id: 'kgrag',
    title: 'MP-KG-RAG – Knowledge Graph RAG',
    description:
      'Academic research project combining structured knowledge graph retrieval with unstructured document retrieval for multi-perspective reasoning. Includes evaluation methodology and pipeline experiments.',
    tech: ['Python', 'LLMs', 'Knowledge Graphs', 'RAG', 'Jupyter'],
    categories: ['AI', 'Data'],
    art: 'kgrag',
    url: 'https://github.com/TanviC1314/MP-KG-RAG',
    demo: '',
  },
  {
    id: 'riskmonitor',
    title: 'RiskMonitor – Financial Transaction Surveillance',
    description:
      'Real-time transaction monitoring system with Kafka-based data ingestion, anomaly detection and ML-driven risk scoring. Generates alerts and supports investigation workflows.',
    tech: ['Python', 'Kafka', 'PostgreSQL', 'Machine Learning'],
    categories: ['Data', 'Software'],
    art: 'riskmonitor',
    url: 'https://github.com/TanviC1314/RiskMonitor',
    demo: '',
  },
];

export const projectFilters = ['All', 'Web', 'Software', 'Data', 'AI'];

export const experience = [
  {
    role: 'Software Developer',
    company: 'This N That',
    dates: 'May 2026 – Oct 2026',
    duration: '6 mos',
    location: 'Ireland',
    color: '#9C93FF',
    points: [
      'Built a digital product catalogue and inventory management system for a retail business',
      'Developed product, supplier, pricing and stock management workflows',
      'Used Python and SQL for data cleaning, validation and inventory reporting',
      'Worked on backend functionality, testing, debugging and feature improvements',
    ],
    tags: ['Python', 'SQL', 'Backend Development', 'Inventory Systems'],
  },
  {
    role: 'Full-Stack Developer Intern',
    company: 'Flo Mattress',
    dates: 'Jul 2024 – Jan 2025',
    duration: '7 mos',
    location: 'India',
    color: '#FF7A3D',
    points: [
      'Built full-stack features using React, Node.js, Express.js and MongoDB',
      'Developed and integrated REST APIs for core application workflows',
      'Implemented authentication flows and improved application performance',
      'Worked on debugging and feature improvements across the stack',
    ],
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
  },
  {
    company: 'Fabcare Enterprise',
    location: 'India',
    color: '#2EC4B6',
    roles: [
      {
        role: 'Back End Developer',
        dates: 'Jan 2024 – Jun 2024',
        duration: '6 mos',
        points: [
          'Built and maintained backend services and APIs using Python',
          'Wrote and optimised SQL queries for application data access',
          'Fixed bugs and shipped feature improvements across the backend',
        ],
        tags: ['Python', 'SQL', 'Backend Development', 'REST APIs'],
      },
      {
        role: 'Backend Data Engineer Intern',
        dates: 'Jul 2023 – Dec 2023',
        duration: '6 mos',
        points: [
          'Built Python and SQL ETL pipelines for data processing and transformation',
          'Built Power BI dashboards and reports for business intelligence workflows',
          'Managed database operations including data storage, retrieval and validation',
        ],
        tags: ['Python', 'SQL', 'ETL', 'Microsoft Power BI', 'Data Engineering'],
      },
    ],
  },
];

export const education = [
  {
    degree: 'MSc Computer Science (Data Analytics)',
    school: 'University of Galway',
    place: 'Galway, Ireland',
    status: 'First Class Honours (1:1) · Graduated',
  },
  {
    degree: 'B.E. Computer Engineering',
    school: 'University of Mumbai',
    place: 'Mumbai, India',
    status: 'GPA: 8.6/10 · Additional Honours in AI & Machine Learning',
  },
];

export const certifications = [
  'OCI AI Foundations',
  'Oracle Autonomous Database Professional',
  'Oracle Analytics Cloud 2025 Professional',
  'GitHub Foundations',
  'Microsoft — Generative AI & Agents in Azure',
];

export const awards = [
  'Innovations 2025 Hackathon — Winner & Team Lead (200+ participants)',
  'Techno-Gurupoornima — Project Competition Winner',
  'Google Developer Student Clubs Hackathon — 3rd Rank',
  'Paper Wings 2021 — Semi-finalist',
  'Debate Club — Top positions in 5+ tournaments',
];

export const publications = [
  'Detecting AI-Generated Content: A Multi-Layered Approach — IEEE Xplore',
  'MP-KG-RAG: Multi-Perspective Knowledge Graph RAG — Research submission',
  'Counter-Narrative Generation for Homophobic Hate Speech in Code-Mixed Hindi',
  'Concerns with the Usage of ChatGPT in Academia and Medicine: A Viewpoint',
  'Animal Road-Accident Prevention Dataset — Mendeley Data',
];

export const achievements = [
  {
    title: 'Innovations 2025 National Hackathon',
    detail: 'Winner & Team Lead · First place among 200+ participants',
    icon: 'trophy',
    color: '#FFC93C',
  },
  {
    title: 'First Class Honours (1:1)',
    detail: 'MSc Computer Science (Data Analytics) · University of Galway',
    icon: 'cap',
    color: '#9C93FF',
  },
];

export const skillCategories = [
  {
    label: 'Backend',
    color: '#FF7A3D',
    items: ['Java', 'Spring Boot', 'Python', 'FastAPI', 'Node.js', 'Express.js', 'REST APIs'],
  },
  {
    label: 'Frontend',
    color: '#4CC9F0',
    items: ['React', 'JavaScript', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    label: 'Databases',
    color: '#2EC4B6',
    items: ['PostgreSQL', 'MongoDB', 'SQL'],
  },
  {
    label: 'Data Engineering',
    color: '#FFC93C',
    items: ['Kafka', 'ETL', 'Data Pipelines', 'Data Processing'],
  },
  {
    label: 'AI & ML',
    color: '#E8467C',
    items: ['LLMs', 'RAG', 'Knowledge Graphs', 'LangGraph', 'Machine Learning'],
  },
  {
    label: 'Tools',
    color: '#9C93FF',
    items: ['Git', 'GitHub', 'Docker', 'JUnit', 'pytest', 'Prometheus', 'CI/CD'],
  },
];

// kept for backwards compat with Sections.jsx skills list (flat)
export const skills = skillCategories.flatMap((c) => c.items);

export const reasons = [
  {
    title: 'I Build Real Things',
    text: 'From hackathon winners to research projects — I turn ideas into working software.',
    color: '#FF7A3D',
    icon: 'target',
  },
  {
    title: 'Full-Stack Capability',
    text: 'Backend, frontend, databases, data pipelines and AI — I can work across the whole stack.',
    color: '#4CC9F0',
    icon: 'layers',
  },
  {
    title: 'Data & AI Depth',
    text: 'Beyond applications: data engineering, LLMs, RAG and agent orchestration.',
    color: '#2EC4B6',
    icon: 'spark',
  },
  {
    title: 'Collaborative & Communicative',
    text: 'Comfortable working in teams, explaining technical decisions and adapting fast.',
    color: '#FFC93C',
    icon: 'chat',
  },
];

export const steps = [
  { title: 'Tell Me Your Idea', text: 'Share what you need or the problem you are trying to solve.' },
  { title: 'We Plan', text: 'I will understand the requirements and suggest the best approach.' },
  { title: 'I Build', text: 'Development in clear stages with regular updates and transparent progress.' },
  { title: 'Launch', text: 'Testing, deployment and final handover — ready to use.' },
];

export const clients = [
  { icon: 'store',  title: 'Businesses',       text: 'Websites, internal tools and software that solves a real operational problem.' },
  { icon: 'rocket', title: 'Startups',          text: 'MVPs, product features and tools built to move fast and iterate.' },
  { icon: 'spark',  title: 'Entrepreneurs',     text: 'Turn a new idea into a working, demonstrable product.' },
  { icon: 'cap',    title: 'Employers',         text: 'Open to graduate and junior software engineering roles in Ireland.' },
  { icon: 'laptop', title: 'Collaborators',     text: 'Open source contributions, side projects and technical collaborations.' },
  { icon: 'user',   title: 'Freelance Clients', text: 'Short-term freelance projects, automation scripts and technical consulting.' },
];

export const faqs = [
  {
    q: 'Are you available for full-time roles?',
    a: 'Yes. I am open to graduate and junior software engineering opportunities in Ireland, with a focus on backend, full-stack and data engineering roles. Feel free to reach out.',
  },
  {
    q: 'Are you available for freelance projects?',
    a: 'Yes. I take on freelance projects alongside my other work. Get in touch to discuss your requirements and I will give you an honest estimate.',
  },
  {
    q: 'What technologies do you work with?',
    a: 'My primary stack is Java, Python, Node.js and React for applications. I work with PostgreSQL and MongoDB for databases, and have experience with Kafka, Docker, LLMs and ML frameworks.',
  },
  {
    q: 'Can you work on an existing codebase?',
    a: 'Yes — bug fixes, new features, refactoring, integrations and performance improvements on existing projects.',
  },
  {
    q: 'Where are you based?',
    a: 'I am based in Galway, Ireland. I can work on-site, hybrid or fully remote depending on the arrangement.',
  },
];

export const needOptions = [
  'Full-Time / Graduate Role',
  'Freelance Project',
  'Technical Collaboration',
  'Web Application',
  'Data / Analytics',
  'AI / Automation',
  'Other',
];

export const budgetOptions = ['Under €500', '€500 – €1,500', '€1,500 – €5,000', '€5,000+', 'Not sure yet'];
