export const profile = {
  firstName: 'RISHIKANT',
  lastName: 'CHATURVEDI',
  fullName: 'Rishikant Chaturvedi',
  brand: 'rishikant.dev',
  rolePrimary: 'Developer',
  roleSecondary: 'Engineer',
  roleAltPrimary: 'Full-Stack',
  roleAltSecondary: 'Frontend UI',
  email: 'rishikantorg99@gmail.com',
  phone: '+91 7088548931',
  location: 'Mathura, India',
  github: 'https://github.com/rishikant-dev',
  linkedin: 'https://linkedin.com/in/rishikant-chaturvedi',
  portfolioUrl: 'https://rishikant-portfolio.onrender.com',
  education: {
    school: 'Hindustan College of Science & Technology, Mathura',
    degree: 'B.Tech in Computer Science & Engineering',
    period: '2023 – Expected Jan 2027',
    gpa: '7.5 GPA',
  },
  aboutText:
    "I'm a B.Tech CSE '27 Full-Stack & Frontend Developer building fast, production-deployed web applications with React, TypeScript, Node.js, PostgreSQL, Java 17, and grounded OpenAI integrations — shipped live on Render and GitHub.",
};

export const whatIDo = [
  {
    id: 'develop',
    title: 'DEVELOP',
    subtitle: 'Full-stack architecture & scalable APIs',
    description:
      'Engineering responsive, reliable applications from React & Tailwind UIs down to Node.js REST APIs, Zod validation, RBAC security, and PostgreSQL / SQLite / Java 17 backends.',
    tags: [
      'JavaScript',
      'TypeScript',
      'React',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'SQLite',
      'Java 17',
      'REST APIs',
      'HTML5 & CSS3',
    ],
  },
  {
    id: 'ai-ui',
    title: 'AI & DESIGN',
    subtitle: 'Intelligent products & interactive craft',
    description:
      'Pairing crisp modern interfaces (Shadcn UI, Vite, Three.js) with practical AI workflows — page-level RAG grounding, prompt guardrails, Clerk auth, Docker, and automated CI tests.',
    tags: [
      'OpenAI GPT-4o mini',
      'RAG Grounding',
      'Clerk Auth',
      'Convex DB',
      'Tailwind CSS',
      'Shadcn UI',
      'Three.js',
      'GitHub Actions',
      'Docker',
      'Render',
    ],
  },
];

export const careerTimeline = [
  {
    role: 'Frontend Developer Intern',
    company: 'Thiranex',
    year: '06–07/2026',
    summary:
      'Built an online cab booking web platform with customer auth, cab selection, 5-stage live ride status tracking, Node.js/Express RBAC REST APIs, PostgreSQL persistence, and an admin dispatch dashboard.',
  },
  {
    role: 'Java Training Trainee',
    company: 'LearnSquare',
    year: '06–07/2026',
    summary:
      'Engineered a College Lost & Found portal in Java 17 (HttpServer) featuring lost/found reporting workflows, multi-filter search, admin moderation controls, and per-user item tracking.',
  },
  {
    role: 'B.Tech Computer Science & Engineering',
    company: 'HCST, Farah, Mathura',
    year: '2023–2027',
    summary:
      'Pursuing B.Tech CSE (Expected Jan 2027 · 7.5 GPA). Certified in Data Structures & Algorithms in C (2024), Thiranex Frontend Internship (2026), and LearnSquare Java Training (2026).',
  },
];

export const projects = [
  {
    number: '01',
    id: 'learn-ai',
    title: 'LearnAI Platform',
    category: 'AI EdTech & Full-Stack',
    tools: 'React · Tailwind CSS · Vite · Node.js · Express · SQLite · GPT-4o mini',
    summary:
      'Full-stack AI tutor & course studio featuring page-level RAG grounding to eliminate hallucinations and browser-proctored exams (fullscreen, webcam/mic checks, auto-submit on tab switches).',
    liveUrl: 'https://learnai-tutor-platform.onrender.com',
    repoUrl: 'https://github.com/rishikant-dev/learnai-tutor-platform',
    palette: ['#7f40ff', '#10b981'],
    previewBadge: 'RAG + Proctored Exams',
  },
  {
    number: '02',
    id: 'ai-fitness-coach',
    title: 'AI Fitness Coach',
    category: 'AI Coaching & SaaS',
    tools: 'React · Node.js · Express · Convex DB · Clerk · Shadcn UI · GPT-4o mini',
    summary:
      'Conversational AI fitness coach conducting a 6-step discovery interview to generate personalized workout splits and macro/diet plans backed by Clerk auth and Zod validation.',
    liveUrl: 'https://ai-fitness-coach-awbg.onrender.com',
    repoUrl: 'https://github.com/rishikant-dev/ai-fitness-coach',
    palette: ['#c2a4ff', '#06b6d4'],
    previewBadge: '6-Step Discovery AI',
  },
  {
    number: '03',
    id: 'cab-booking',
    title: 'Online Cab Booking',
    category: 'Internship · Thiranex',
    tools: 'HTML5 · CSS3 · JavaScript · Node.js · Express · PostgreSQL · RBAC',
    summary:
      'Responsive ride-booking application with customer authentication, cab tier selection, live 5-stage trip tracking, PostgreSQL persistence, and an admin dispatch panel.',
    liveUrl: 'https://online-cab-booking-ibid.onrender.com',
    repoUrl: 'https://github.com/rishikant-dev/online-cab-booking',
    palette: ['#f0a95a', '#7f40ff'],
    previewBadge: '5-Stage Live Tracking',
  },
  {
    number: '04',
    id: 'lost-and-found',
    title: 'Campus Lost & Found',
    category: 'Java 17 · LearnSquare',
    tools: 'Java 17 · HttpServer · Multi-Filter Search · Admin Moderation · Docker',
    summary:
      'Campus Lost & Found portal built in Java 17 HttpServer with item submission, category/location search filters, admin moderation queue, and per-user views.',
    liveUrl: 'https://college-lost-and-found-java.onrender.com',
    repoUrl: 'https://github.com/rishikant-dev/college-lost-and-found-java',
    palette: ['#a78bfa', '#ec4899'],
    previewBadge: 'Java 17 HttpServer',
  },
];

export const techSpheres = [
  { label: 'React', bg: '#161b26', fg: '#61dafb', accent: '#61dafb' },
  { label: 'Node.js', bg: '#142018', fg: '#8cc84b', accent: '#8cc84b' },
  { label: 'TS', bg: '#132036', fg: '#ffffff', accent: '#3178c6' },
  { label: 'JS', bg: '#26210c', fg: '#f7df1e', accent: '#f7df1e' },
  { label: 'Postgres', bg: '#131d2c', fg: '#9ec5ff', accent: '#336791' },
  { label: 'Java 17', bg: '#241715', fg: '#ff8a5b', accent: '#f89820' },
  { label: 'Tailwind', bg: '#112229', fg: '#38bdf8', accent: '#38bdf8' },
  { label: 'OpenAI', bg: '#1a1528', fg: '#c2a4ff', accent: '#c2a4ff' },
  { label: 'SQLite', bg: '#16202a', fg: '#7dd3fc', accent: '#003b57' },
  { label: 'Express', bg: '#1c1922', fg: '#eae5ec', accent: '#c2a4ff' },
  { label: 'Docker', bg: '#102132', fg: '#60a5fa', accent: '#2496ed' },
  { label: 'Git', bg: '#251715', fg: '#fb7185', accent: '#f05032' },
];
