export const profile = {
  name: 'Rishikant Chaturvedi',
  initials: 'RC',
  role: 'Software Engineer & Frontend Developer',
  location: 'Mathura, India',
  phone: '+91 7088548931',
  email: 'rishikantorg99@gmail.com',
  github: 'https://github.com/rishikant-dev',
  githubHandle: 'github.com/rishikant-dev',
  linkedin: 'https://linkedin.com/in/rishikant-chaturvedi',
  linkedinHandle: 'linkedin.com/in/rishikant-chaturvedi',
  graduation: 'B.Tech CSE (Expected 01/2027)',
  summary:
    'B.Tech Computer Science student (expected 2027) aspiring to become a software engineer and frontend developer. Experienced in building full-stack web applications using Node.js, PostgreSQL, and modern JavaScript, with hands-on work in AI-powered product functionality to improve automation, recommendations, and user experiences.',
  stats: [
    { label: 'Projects Built', value: '04' },
    { label: 'Internships & Training', value: '02' },
    { label: 'Certifications', value: '03' },
    { label: 'Graduation', value: '2027' },
  ],
};

/**
 * Central project registry.
 * To connect a live project later, set `liveUrl`, `repoUrl`, or `embedPath`
 * for any entry below — the UI will automatically activate its Live Demo / Launch actions.
 */
export const projects = [
  {
    id: 'learn-ai',
    title: 'LearnAI – AI Learning & Tutor Platform',
    shortTag: 'AI EdTech Platform',
    category: 'AI & Full-Stack',
    period: 'Featured Project',
    accent: 'emerald',
    summary:
      'An AI-powered learning and tutor platform featuring user login, progress tracking, automated course generation, quizzes, flashcards, and a strict browser-proctored exam environment.',
    highlights: [
      'Built full-stack flows for authentication, learning progress tracking, AI course generation, and interactive quiz & flashcard creation.',
      'Reduced AI hallucinations by grounding tutor answers strictly in user-uploaded books and predefined sources via system-prompt guardrails.',
      'Implemented proctored exam enforcement with fullscreen lock, webcam & microphone access checks, tab-switch blocking, and auto-submit after more than 3 tab switches.',
    ],
    tech: [
      'HTML',
      'CSS',
      'JavaScript',
      'Tailwind CSS',
      'Vite',
      'Node.js',
      'Express.js',
      'SQLite',
      'GPT-4o mini',
    ],
    integration: {
      status: 'Live on Render',
      mountPath: '/projects/learn-ai',
      liveUrl: 'https://learnai-tutor-platform.onrender.com',
      repoUrl: 'https://github.com/rishikant-dev/learnai-tutor-platform',
      nextStep: 'Live full-stack deployment active on Render.',
    },
  },
  {
    id: 'ai-fitness-coach',
    title: 'AI Fitness Coach',
    shortTag: 'AI Health & Coaching',
    category: 'AI & Full-Stack',
    period: 'Featured Project',
    accent: 'cyan',
    summary:
      'An interactive AI fitness coach that interviews users about their goals and routines to generate personalized workout schedules and diet plans with secure user accounts.',
    highlights: [
      'Developed an AI chat coach flow that asks structured discovery questions before tailoring workout and nutrition plans.',
      'Integrated OpenAI GPT-4o mini for personalized recommendation generation and structured fitness guidance.',
      'Secured user sessions with Clerk authentication and persisted profiles and generated plans in Convex DB.',
    ],
    tech: ['Node.js', 'Convex DB', 'Clerk', 'Shadcn UI', 'GPT-4o mini'],
    integration: {
      status: 'Live on Render',
      mountPath: '/projects/ai-fitness-coach',
      liveUrl: 'https://ai-fitness-coach-awbg.onrender.com',
      repoUrl: 'https://github.com/rishikant-dev/ai-fitness-coach',
      nextStep: 'Live full-stack deployment active on Render.',
    },
  },
  {
    id: 'cab-booking-platform',
    title: 'Online Cab Booking Platform',
    shortTag: 'Internship Build · Thiranex',
    category: 'Full-Stack',
    period: '06/2026 – 07/2026',
    accent: 'amber',
    summary:
      'A responsive online cab booking application with user authentication, cab type selection, booking status tracking, and an admin management dashboard.',
    highlights: [
      'Built responsive booking and tracking interfaces with login, cab category selection, and real-time booking status views.',
      'Developed Node.js REST APIs and PostgreSQL database connections so user submissions persist reliably and sync to the admin panel.',
      'Designed an end-to-end form-to-database pipeline allowing admins to review and manage incoming ride requests.',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'PostgreSQL'],
    integration: {
      status: 'Live on Render',
      mountPath: '/projects/cab-booking',
      liveUrl: 'https://online-cab-booking-ibid.onrender.com',
      repoUrl: 'https://github.com/rishikant-dev/online-cab-booking',
      nextStep: 'Live full-stack deployment active on Render.',
    },
  },
  {
    id: 'lost-and-found-portal',
    title: 'College Lost & Found Portal',
    shortTag: 'Java Portal · LearnSquare',
    category: 'Java & Backend',
    period: '06/2026 – 07/2026',
    accent: 'violet',
    summary:
      'A dedicated college Lost and Found portal built in Java enabling students to report, search, and track lost or found campus items with admin moderation.',
    highlights: [
      'Implemented structured workflows for reporting both lost and found items across campus.',
      'Built search functionality so students can quickly filter and locate reported belongings.',
      'Added admin moderation controls alongside a per-user view of submitted and tracked items.',
    ],
    tech: ['Java', 'Search Filtering', 'Admin Controls', 'User Views'],
    integration: {
      status: 'Live on Render',
      mountPath: '/projects/lost-and-found',
      liveUrl: 'https://college-lost-and-found-java.onrender.com',
      repoUrl: 'https://github.com/rishikant-dev/college-lost-and-found-java',
      nextStep: 'Live Java 17 portal deployment active on Render.',
    },
  },
];

export const experiences = [
  {
    role: 'Frontend Developer Intern',
    organization: 'Thiranex',
    location: 'Online',
    period: '06/2026 – 07/2026',
    type: 'Internship',
    bullets: [
      'Built a responsive online cab booking website with login, cab type selection, booking status tracking, and an admin dashboard using HTML, CSS, JavaScript, Node.js, and PostgreSQL.',
      'Developed Node.js APIs and database connections so that submitted bookings reach the admin and are stored in PostgreSQL.',
      'Designed a form interface and connected it to a backend, persisting user submissions to a database.',
    ],
  },
  {
    role: 'Java Training',
    organization: 'LearnSquare',
    location: 'Mathura',
    period: '06/2026 – 07/2026',
    type: 'Industrial Training',
    bullets: [
      'Built a Lost and Found portal in Java for college with lost and found item reporting, search, admin control, and a per-user view of reported items.',
    ],
  },
];

export const skillGroups = [
  {
    title: 'Languages & Core CS',
    items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Java', 'C', 'Data Structures & Algorithms'],
  },
  {
    title: 'Frontend Engineering',
    items: ['Tailwind CSS', 'Shadcn UI', 'Vite', 'Responsive UI Design'],
  },
  {
    title: 'Backend & Databases',
    items: ['Node.js', 'Express.js', 'REST APIs', 'PostgreSQL', 'SQLite', 'Convex DB'],
  },
  {
    title: 'AI, Auth & Deployment',
    items: ['OpenAI API (GPT-4o Mini)', 'Clerk', 'Git & GitHub', 'Netlify', 'Vercel'],
  },
];

export const education = [
  {
    institution: 'Hindustan College of Science and Technology, Farah, Mathura',
    degree: 'B.Tech, Computer Science and Engineering',
    period: 'Expected 01/2027',
    score: 'GPA: 7.5',
  },
  {
    institution: 'UP Board, Agra',
    degree: 'Class XII',
    period: 'Completed',
    score: 'Score: 67%',
  },
];

export const certifications = [
  {
    title: 'Data Structures and Algorithms in C',
    issuer: 'Certification',
    year: '2024',
  },
  {
    title: 'Internship Certificate',
    issuer: 'Thiranex',
    year: '2026',
  },
  {
    title: 'Java Training Certificate',
    issuer: 'LearnSquare',
    year: '2026',
  },
];
