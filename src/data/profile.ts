export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  highlights: string[];
  metric?: { value: string; label: string };
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  focus: string;
}

export interface SkillGroup {
  category: string;
  code: string;
  items: string[];
  linkedProjects: string[]; // project slugs
}

export const PROFILE = {
  name: 'Muhammad Hammad Shafique',
  shortName: 'Hammad Shafique',
  monogram: 'MHS',
  role: 'Software Developer',
  subtitle: 'Computer Science Graduate · Building toward AI/ML Engineering',
  tagline:
    'I build full-stack web systems, local LLM pipelines, and practical AI tools — engineered for clarity, security, and real human workflows.',
  githubBio:
    'CS Graduate @ UMT Lahore | Building toward AI/ML Engineering | Python · JS | Full Stack · LLM Integration | Open to junior roles.',
  location: 'Lahore, Pakistan',
  coordinates: '31.5204° N, 74.3587° E',
  timezone: 'Asia/Karachi',
  availability: 'Open to Junior Roles',
  email: 'hammad66b1@gmail.com',
  phone: '+92 309 7220837',
  githubUrl: 'https://github.com/hammad66b1',
  githubUsername: 'hammad66b1',
  linkedinUrl: 'https://linkedin.com/in/muhammad-hammad-shafique',
  portrait: '/portrait.jpg',
  aboutParagraphs: [
    'I’m a Computer Science graduate from the University of Management and Technology (UMT), Lahore, with hands-on experience designing full-stack applications, multi-service backend APIs, and local-first AI tools powered by Ollama and OCR pipelines.',
    'What sets my work apart is a balance between systems engineering and clear communication. Whether wiring a three-service Microsoft Word AI add-in with word-level diff inspection, securing a full MERN exam-prep platform with HttpOnly JWTs and audit logs, or tutoring students one-to-one in Python and discrete mathematics, I care deeply about making complex ideas understandable and reliable.',
    'I work comfortably alongside modern AI-assisted workflows including OpenAI Codex and Claude Code, while actively deepening my core Python, math, and machine learning foundations through my public Zero to ML Engineer repository.'
  ],
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'vital',
    role: 'Brand Ambassador',
    organization: 'Vital',
    location: 'Lahore, Pakistan',
    period: '2025 – 2026',
    type: 'Representation',
    summary:
      'Represented Vital across live events, seminars, and campus fairs — translating brand value into clear, direct conversations with attendees.',
    highlights: [
      'Introduced the brand and engaged directly with diverse event attendees across seminars and fairs.',
      'Coordinated closely with event organizers and teams, strengthening public communication, professionalism, and on-site execution.'
    ],
    metric: { value: 'Events', label: 'Seminars & Fairs' },
  },
  {
    id: 'oclp',
    role: 'Administrative and Data Intern',
    organization: 'Office of Corporate Linkages and Placements (OCLP), UMT',
    location: 'Lahore, Pakistan',
    period: 'Apr 2025 – Jun 2025',
    type: 'Internship',
    summary:
      'Supported high-volume campus placement operations, keeping student data accurate and employer communications running smoothly.',
    highlights: [
      'Supported placement operations serving more than 1,000 students during a high-volume placement cycle.',
      'Updated and maintained structured student records in Microsoft Excel and Google Sheets with high accuracy and consistency.',
      'Assisted with official student communications, placement-drive coordination, and employer-related administrative workflows.'
    ],
    metric: { value: '1,000+', label: 'Students Supported' },
  },
  {
    id: 'tutor',
    role: 'Computer Science and Mathematics Tutor',
    organization: 'Self-Employed',
    location: 'Lahore, Pakistan',
    period: '2023 – Present',
    type: 'Teaching',
    summary:
      'One-to-one tutoring across programming, algorithms, and foundational mathematics — adapting explanations step by step to each learner.',
    highlights: [
      'Teach Python, object-oriented programming, data structures, calculus, statistics, and discrete mathematics to school and university students.',
      'Tailor problem sets and visual mental models to each student’s current understanding to turn intimidating topics into repeatable skills.'
    ],
    metric: { value: '3+ Yrs', label: 'Active Mentoring' },
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Science in Computer Science',
    institution: 'University of Management and Technology (UMT)',
    location: 'Lahore, Pakistan',
    period: '2022 – 2026',
    focus: 'Full-stack architecture, OOP, Data Structures & Algorithms, Database Systems, AI/LLM integration. Final Year Project: CSSage.',
  },
  {
    degree: 'Intermediate – FSc. Pre-Engineering',
    institution: 'Aspire Group of Colleges',
    location: 'Lahore, Pakistan',
    period: '2020 – 2022',
    focus: 'Mathematics, Physics, and analytical problem solving foundations.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    code: '01',
    items: ['Python', 'JavaScript', 'TypeScript', 'PHP', 'SQL'],
    linkedProjects: ['penmind', 'cssage', 'student-management-system', 'tickettrack', 'mobile-web-apps'],
  },
  {
    category: 'Frontend',
    code: '02',
    items: ['React.js', 'Vite', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Radix UI', 'Responsive Design'],
    linkedProjects: ['cssage', 'penmind', 'tickettrack', 'mobile-web-apps'],
  },
  {
    category: 'Backend & APIs',
    code: '03',
    items: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'CRUD', 'MVC', 'Office.js Add-in APIs'],
    linkedProjects: ['penmind', 'cssage', 'tickettrack'],
  },
  {
    category: 'Databases',
    code: '04',
    items: ['MongoDB', 'Mongoose', 'MySQL', 'SQLite', 'Joins & Aggregation', 'Schema Design'],
    linkedProjects: ['cssage', 'penmind', 'tickettrack'],
  },
  {
    category: 'AI & Data',
    code: '05',
    items: ['Ollama', 'Local LLM Integration', 'Tesseract.js OCR', 'Text-processing Workflows', 'Readability / Cheerio', 'Data Handling'],
    linkedProjects: ['penmind', 'cssage', 'zero-to-ml-engineer', 'student-management-system'],
  },
  {
    category: 'Security',
    code: '06',
    items: ['JWT (HttpOnly)', 'Google OAuth 2.0', 'bcrypt', 'Role-Based Access Control', 'Rate Limiting', 'Audit Logging'],
    linkedProjects: ['cssage', 'tickettrack'],
  },
  {
    category: 'Tools & Workflow',
    code: '07',
    items: ['Git', 'GitHub', 'VS Code', 'Debugging', 'OpenAI Codex', 'Claude Code', 'Microsoft Excel', 'Google Sheets'],
    linkedProjects: ['penmind', 'cssage', 'zero-to-ml-engineer', 'student-management-system'],
  },
  {
    category: 'Foundations',
    code: '08',
    items: ['Object-Oriented Programming', 'Data Structures', 'Algorithms', 'Calculus & Discrete Math', 'Statistics'],
    linkedProjects: ['student-management-system', 'zero-to-ml-engineer'],
  },
];

export const MARQUEE_ITEMS = [
  'PYTHON & TYPESCRIPT',
  'LOCAL LLM PIPELINES (OLLAMA)',
  'FULL-STACK MERN & FASTAPI',
  'TESSERACT.JS OCR WORKFLOWS',
  'OFFICE.JS WORD ADD-INS',
  'JWT · OAUTH · RBAC · AUDIT LOGS',
  'SQL & MONGODB SCHEMA DESIGN',
  'BUILDING TOWARD AI / ML ENGINEERING',
];
