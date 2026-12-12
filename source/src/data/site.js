// ─────────────────────────────────────────────────────────────
// All site content lives here. Edit this file to update the site.
// Empty strings hide the related link/button automatically.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Tanvi Chiman',
  tagline: 'Full-Stack Developer • Data • AI',
  email: 'tanvivchiman@gmail.com',
  phone: '', // e.g. '+353 8X XXX XXXX'
  location: 'Galway, Ireland',
  linkedin: '', // e.g. 'https://www.linkedin.com/in/your-profile'
  github: '', // e.g. 'https://github.com/your-username'
  cvUrl: '', // e.g. './Tanvi-Chiman-CV.pdf' (put the PDF in /public)
  // Paste a Formspree endpoint (https://formspree.io/f/xxxx) to receive form
  // submissions directly. Empty = the form opens the visitor's email app.
  // Contact form delivery via FormSubmit.co (free, no account). The FIRST submission
  // sends an activation email to the address below — click it once to start receiving.
  formEndpoint: 'https://formsubmit.co/ajax/tanvivchiman@gmail.com',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const capabilities = ['Websites', 'Web Applications', 'Data & Analytics', 'AI & Automation'];

export const services = [
  {
    id: 'web',
    num: '01',
    title: 'Website & Web Design',
    summary: 'Fast, modern websites that look professional and turn visitors into enquiries.',
    items: ['Business Websites', 'Portfolio Websites', 'E-commerce Websites', 'Landing Pages'],
    provide:
      'A responsive, well-structured website designed around your goals: clear messaging, an easy path to contact or buy, and solid foundations for search engines. I handle the build, content structure and deployment.',
    forWho:
      'Small businesses, freelancers and individuals who need a credible online presence, or anyone launching a product or campaign that needs a focused landing page.',
    deliverables: [
      'Responsive multi-page or single-page website',
      'Contact and enquiry forms',
      'Online store with product pages and checkout',
      'SEO-friendly page structure and metadata',
      'Deployment to your domain',
    ],
  },
  {
    id: 'software',
    num: '02',
    title: 'Software Development',
    summary: 'Custom web applications built around the way your business actually works.',
    items: ['Custom Web Applications', 'Admin / Management Systems', 'Booking Systems', 'Inventory Systems'],
    provide:
      'Custom web applications with a clean interface, a reliable backend and a properly designed database. Whether you are replacing spreadsheets or building a new tool, I focus on the workflows your team uses every day.',
    forWho:
      'Businesses outgrowing spreadsheets and manual processes, and startups that need a working product or internal tool.',
    deliverables: [
      'Full-stack web application (frontend, backend, database)',
      'Admin dashboards and user roles',
      'Booking and scheduling flows',
      'Stock and inventory management',
      'Documentation and handover',
    ],
  },
  {
    id: 'data',
    num: '03',
    title: 'Data & Analytics',
    summary: 'Turn messy spreadsheets and raw data into clear answers and useful dashboards.',
    items: ['Data Cleaning', 'Data Analysis', 'Excel / CSV Processing', 'Dashboards & Visualisation'],
    provide:
      'I clean, organise and analyse your data, then present the results in a way that is easy to act on, from a one-off analysis to a reusable dashboard.',
    forWho:
      'Businesses sitting on sales, customer or operations data they are not using yet, and anyone who needs a dataset cleaned or analysed.',
    deliverables: [
      'Cleaned and structured datasets',
      'Analysis report with key findings',
      'Automated Excel / CSV processing scripts',
      'Interactive dashboards and charts',
    ],
  },
  {
    id: 'ai',
    num: '04',
    title: 'AI & Automation',
    summary: 'Save hours every week with chatbots, AI features and automated workflows.',
    items: ['AI Chatbots', 'AI Feature Integration', 'Python Automation', 'Business Process Automation'],
    provide:
      'Practical AI and automation: chatbots that answer customer questions, AI features added to existing products, and Python scripts that take repetitive work off your plate.',
    forWho:
      'Teams spending too much time on repetitive tasks, and businesses that want to add AI to their product or customer support without the hype.',
    deliverables: [
      'Website or support chatbot',
      'AI features integrated into your app',
      'Python automation scripts',
      'Automated reports and data pipelines',
    ],
  },
  {
    id: 'technical',
    num: '05',
    title: 'Technical Services',
    summary: 'Integrations, databases, fixes and deployment for projects that need a hand.',
    items: ['API Integration', 'Database Setup & Management', 'Bug Fixing', 'Website / App Deployment'],
    provide:
      'Focused technical help for existing projects: connecting services through APIs, setting up or improving databases, tracking down bugs and getting your site or app deployed reliably.',
    forWho:
      'Business owners with an existing site or app that needs fixing or extending, and teams that need extra development capacity.',
    deliverables: [
      'Third-party API integrations',
      'Database design, setup and migration',
      'Bug investigation and fixes',
      'Deployment and hosting setup',
    ],
  },
  {
    id: 'students',
    num: '06',
    title: 'Developer & Student Services',
    summary: 'One-to-one help to learn faster, unblock projects and write better code.',
    items: ['Coding Tutoring', 'Project Guidance', 'Debugging & Code Review', 'Technical Documentation'],
    provide:
      'Patient, practical support for people learning to code or building their own projects: explaining concepts clearly, reviewing code and helping you get unstuck.',
    forWho:
      'Students, career-changers and junior developers working with web development, Python, SQL or data analytics.',
    deliverables: [
      'One-to-one tutoring sessions',
      'Project planning and architecture guidance',
      'Code reviews with written feedback',
      'README and technical documentation',
    ],
  },
];

export const projectFilters = ['All', 'Web', 'Software', 'Data', 'AI'];

// `art` picks the illustration in scenes/ProjectArt.jsx.
// `url`: repo or live demo. Empty = the button asks about the project instead.
export const projects = [
  {
    id: 'student-portal',
    title: 'Student Application Management Portal',
    description: 'MERN-based application for managing student applications and workflows.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    categories: ['Web', 'Software'],
    art: 'portal',
    url: '',
  },
  {
    id: 'inventory',
    title: 'Inventory Tracking Web App',
    description: 'Application for managing products, stock levels and inventory operations.',
    tech: ['React', 'Node.js', 'Express', 'PostgreSQL'],
    categories: ['Web', 'Software', 'Data'],
    art: 'inventory',
    url: '',
  },
  {
    id: 'ticketing',
    title: 'Customer Support Ticketing System',
    description: 'System for managing customer support requests and ticket workflows.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    categories: ['Web', 'Software'],
    art: 'tickets',
    url: '',
  },
  {
    id: 'payments',
    title: 'Payment Processing & Ledger API',
    description: 'Backend/API project simulating payment processing and transaction ledger functionality.',
    tech: ['Node.js', 'Express', 'PostgreSQL', 'REST API'],
    categories: ['Software'],
    art: 'ledger',
    url: '',
  },
  {
    id: 'billing',
    title: 'Subscription Billing & Invoicing System',
    description: 'System for managing subscriptions, billing and invoices.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'REST API'],
    categories: ['Software', 'Data'],
    art: 'billing',
    url: '',
  },
];

// Most recent first. Only facts from Tanvi's LinkedIn — no invented metrics.
export const experience = [
  {
    role: 'Full-Stack Developer',
    company: 'Flo Mattress',
    dates: 'Jul 2024 – Jan 2025',
    duration: '7 mos',
    location: 'India',
    color: '#FF7A3D',
    points: [
      'Built full-stack features using React.js, Node.js, Express.js and MongoDB',
      'Developed and integrated REST APIs for web applications',
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
  },
  {
    role: 'Software Engineer',
    company: 'Fabcare Enterprise',
    dates: 'Aug 2023 – Jul 2024',
    duration: '1 yr',
    location: '',
    color: '#2EC4B6',
    points: [
      'Built Python and SQL data pipelines for data processing, transformation and reporting',
      'Managed SQL databases, including data storage, retrieval, cleaning and validation',
    ],
    tags: ['Python', 'SQL', 'Data Pipelines', 'Data Cleaning'],
  },
  {
    role: 'Web Developer',
    company: 'Truffle Technologies',
    dates: 'Mar 2023 – Aug 2023',
    duration: '6 mos',
    location: 'Remote',
    color: '#4CC9F0',
    points: [
      'Built responsive web interfaces using HTML, CSS, JavaScript and React.js',
      'Developed reusable UI components and interactive web features',
    ],
    tags: ['JavaScript', 'React.js', 'HTML', 'CSS'],
  },
  {
    role: 'Web Developer (Volunteer)',
    company: 'Suvidha Foundation (Suvidha Mahila Mandal)',
    dates: 'Jan 2023 – Feb 2023',
    duration: '2 mos',
    location: 'Nagpur, India · Remote',
    color: '#E8467C',
    points: [
      'Volunteered as a web developer for a non-profit organisation',
      'Built and maintained web pages using HTML, CSS and JavaScript',
    ],
    tags: ['HTML5', 'CSS', 'JavaScript'],
  },
];

export const education = [
  {
    degree: 'MSc in Computer Science (Data Analytics)',
    school: 'University of Galway',
    place: 'Galway, Ireland',
    status: 'Currently pursuing',
  },
  // Add your bachelor's degree here, e.g.
  // { degree: 'B.E. in …', school: '…', place: 'India', status: '2019 – 2023' },
];

export const skills = [
  'React', 'JavaScript', 'Node.js', 'Express', 'Python', 'SQL',
  'PostgreSQL', 'MongoDB', 'REST APIs', 'Data Analytics', 'AI integrations',
];

export const reasons = [
  { title: 'Practical Solutions', text: 'I focus on solving the actual business problem rather than adding unnecessary complexity.', color: '#FF7A3D', icon: 'target' },
  { title: 'Full-Stack Capability', text: 'I can work across frontend, backend, databases and APIs.', color: '#4CC9F0', icon: 'layers' },
  { title: 'Data & AI', text: 'I can go beyond traditional websites and add analytics, automation and AI capabilities.', color: '#2EC4B6', icon: 'spark' },
  { title: 'Clear Communication', text: 'Simple communication, clear milestones and transparent project expectations.', color: '#FFC93C', icon: 'chat' },
];

export const steps = [
  { title: 'Tell Me Your Idea', text: "Share what you're trying to build or the problem you're trying to solve." },
  { title: 'We Plan', text: "I'll understand your requirements and suggest the best approach." },
  { title: 'I Build', text: 'Development happens in clear stages with regular updates.' },
  { title: 'Launch', text: 'Testing, deployment and final handover.' },
];

export const clients = [
  { icon: 'store', title: 'Small Businesses', text: 'A professional website, booking system or tool that saves time.' },
  { icon: 'rocket', title: 'Startups', text: 'MVPs, internal tools and product features built to iterate on.' },
  { icon: 'spark', title: 'Entrepreneurs', text: 'Turn a new idea into something real you can show and sell.' },
  { icon: 'cap', title: 'Students', text: 'Tutoring, project guidance and code reviews.' },
  { icon: 'laptop', title: 'Freelancers', text: 'A portfolio site, or extra hands on a client project.' },
  { icon: 'user', title: 'Individuals', text: 'Personal websites, automation scripts and one-off fixes.' },
];

export const faqs = [
  {
    q: 'How much does a project cost?',
    a: 'Pricing depends on your requirements; a landing page and a custom web application are very different projects. Get in touch for a free initial discussion and I will give you a clear quote before any work begins.',
  },
  {
    q: 'How long does a website take?',
    a: 'Timelines depend on complexity, the number of pages and features, and how quickly content is ready. Once I understand the scope I will give you a realistic timeline with clear milestones.',
  },
  {
    q: 'Can you work with an existing website or application?',
    a: 'Yes, including improvements, bug fixes, integrations and new features. I will review what you have first and recommend the most sensible way forward.',
  },
  {
    q: 'Do you work with international clients?',
    a: 'Yes. I am based in Ireland and happy to work with clients anywhere, communicating by email and video call.',
  },
  {
    q: 'Can you build something custom?',
    a: 'Yes. Describe your idea or the problem you want to solve, and I will come back with a recommended approach.',
  },
];

export const needOptions = [
  'Website',
  'Web Application',
  'Data / Analytics',
  'AI / Automation',
  'Bug Fix / Existing Project',
  'Other',
];

export const budgetOptions = ['Under €500', '€500 – €1,500', '€1,500 – €5,000', '€5,000+', 'Not sure yet'];
