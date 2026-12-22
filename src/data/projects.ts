export type ProjectCategory = 'AI & LLM' | 'Full-Stack' | 'Python / ML' | 'Academic';

export interface ArchNode {
  id: string;
  label: string;
  sublabel: string;
  layer: string;
  protocol: string;
  details: string;
  tech: string[];
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  kind: string;
  year: string;
  repoName?: string;
  githubUrl: string;
  language: string;
  featured: boolean;
  accentColor: string;
  tagline: string;
  overview: string;
  problem: string;
  solution: string;
  stack: string[];
  highlights: string[];
  metrics: { label: string; value: string }[];
  architecture?: ArchNode[];
  screenshots?: { src: string; label: string; caption: string }[];
  interactiveType: 'penmind-diff' | 'cssage-lab' | 'sms-cli' | 'tickettrack-seats' | 'ml-roadmap' | 'apps-preview';
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'penmind',
    index: '01',
    title: 'Penmind',
    subtitle: 'AI Writing Assistant for Microsoft Word',
    category: 'AI & LLM',
    kind: 'Personal Project · 3-Service Architecture',
    year: '2026',
    repoName: 'penmind-word-ai-add-in',
    githubUrl: 'https://github.com/hammad66b1/penmind-word-ai-add-in',
    language: 'TypeScript',
    featured: true,
    accentColor: '#6479D8',
    tagline: 'Select text inside Microsoft Word, run local Ollama edits, review a word-level diff, and accept or reject without ever leaving the document.',
    overview:
      'Penmind is a local-first AI writing add-in built directly into Microsoft Word using Office.js. Instead of dumping unverified rewrites over a user’s paragraph or sending private drafts to third-party APIs, it routes text through a validated Node.js gateway into a Python FastAPI orchestrator backed by a local Ollama runtime and SQLite history.',
    problem:
      'Copy-pasting paragraphs between Word and web chat windows breaks editing flow, exposes sensitive documents to external cloud services, and hides exactly which words changed.',
    solution:
      'A cleanly decoupled three-service pipeline (addin/ + gateway/ + ai-service/) paired with an interactive word-level diff reviewer so writers stay in total control of every single token replaced in their document.',
    stack: ['TypeScript', 'React', 'Vite', 'Office.js', 'Node.js', 'Express.js', 'Python', 'FastAPI', 'Ollama', 'SQLite'],
    highlights: [
      'Built a Word task pane add-in supporting rewrite, grammar, tone, summarize, format, and custom prompt commands.',
      'Designed a local Node.js / Express gateway for request validation and safe forwarding between the Office WebView and Python AI layer.',
      'Implemented a Python FastAPI orchestration backend with SQLite session and edit history persistence.',
      'Engineered a word-level comparison diff view so users inspect additions and deletions before clicking Accept or Reject.',
      'Packaged a PowerShell Word sideloading workflow (setup-word-sideload.ps1) and architecture documentation (docs/architecture.md).'
    ],
    metrics: [
      { label: 'Services Integrated', value: '03' },
      { label: 'Inference Mode', value: 'Local' },
      { label: 'Edit Actions', value: '6+' },
      { label: 'History Store', value: 'SQLite' },
    ],
    architecture: [
      {
        id: 'word',
        label: 'Word Task Pane',
        sublabel: 'addin/ · Office.js',
        layer: 'Client UI',
        protocol: 'HTTPS / Office.js API',
        details:
          'Reads the active selection directly from Microsoft Word, lets users choose rewrite/tone/summarize/custom actions, and renders the word-level diff preview before writing back to the document.',
        tech: ['React', 'TypeScript', 'Vite', 'Office.js'],
      },
      {
        id: 'gateway',
        label: 'Local Gateway',
        sublabel: 'gateway/ · Express',
        layer: 'Validation Proxy',
        protocol: 'REST / JSON',
        details:
          'Acts as the boundary between the Office add-in and the Python service — validating payloads, managing CORS/local certificates, handling timeouts, and forwarding clean requests.',
        tech: ['Node.js', 'Express.js', 'HTTPS Certs'],
      },
      {
        id: 'fastapi',
        label: 'AI Orchestrator',
        sublabel: 'ai-service/ · FastAPI',
        layer: 'Backend Service',
        protocol: 'HTTP / Async Python',
        details:
          'Constructs structured editing prompts per action type, invokes the local Ollama runtime, computes clean responses, and records edit sessions in SQLite.',
        tech: ['Python 3.11+', 'FastAPI', 'Pydantic'],
      },
      {
        id: 'ollama',
        label: 'Ollama Runtime',
        sublabel: 'localhost:11434',
        layer: 'Inference Layer',
        protocol: 'Ollama Chat API',
        details:
          'Executes local/compatible language models so drafts remain under the user’s control without forcing manual copy-paste into external browser tabs.',
        tech: ['Ollama', 'Local LLM'],
      },
      {
        id: 'sqlite',
        label: 'Session History',
        sublabel: 'SQLite Persistence',
        layer: 'Data Layer',
        protocol: 'SQLite Driver',
        details:
          'Persists editing sessions, previous suggestions, and accepted/rejected comparisons so users can trace revisions reliably.',
        tech: ['SQLite', 'Relational Schema'],
      },
    ],
    interactiveType: 'penmind-diff',
  },
  {
    slug: 'cssage',
    index: '02',
    title: 'CSSage',
    subtitle: 'AI Study Platform for CSS / FPSC Preparation',
    category: 'Full-Stack',
    kind: 'Final Year Project · Flagship MERN + AI',
    year: '2026',
    repoName: 'cssage-ai-study-platform',
    githubUrl: 'https://github.com/hammad66b1/cssage-ai-study-platform',
    language: 'JavaScript',
    featured: true,
    accentColor: '#A5B9A5',
    tagline: 'A full-stack, security-hardened study workspace converting text, OCR images, and web articles into exam-ready notes, quizzes, evaluations, and AI tutoring.',
    overview:
      'Built as my Final Year Project at UMT Lahore, CSSage brings Pakistan’s Central Superior Services (CSS) preparation into one focused workspace. It unifies smart note generation, Tesseract.js OCR, web-article extraction, MCQ quizzes, examiner-style written answer evaluation, current affairs feeds, an AI tutor called The Sage, and a role-protected Admin Console.',
    problem:
      'CSS aspirants juggle scattered PDFs, newspaper clippings, photographed textbook pages, unstructured notes, and zero fast feedback on practice essays or written answers.',
    solution:
      'An end-to-end MERN platform combining automated content ingestion (OCR + Readability/Playwright) with Ollama-compatible AI pipelines — wrapped in production-minded authentication, RBAC, rate limiting, and audit logging.',
    stack: ['React 19', 'Vite', 'Tailwind CSS', 'Radix UI', 'TanStack Query', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Ollama', 'Tesseract.js', 'Playwright', 'JWT', 'Google OAuth'],
    highlights: [
      'Smart Notes, OCR Notes (Tesseract.js), and Web Article Import (Mozilla Readability, Cheerio, JSDOM, Playwright).',
      'Quiz Lab (subject MCQs with explanations), Answer Lab (written-answer scoring & feedback), and The Sage AI Tutor.',
      'Study Hub for task planning, topic tracking, revision queues, and live progress dashboards + AI News from RSS/NewsAPI.',
      'Hardened security: bcryptjs hashing, signed JWTs in HttpOnly SameSite cookies, Google OAuth, session revocation on password change/suspension.',
      'Admin Console protected by server-side RBAC, per-user data ownership, rate limiting on AI/auth routes, and redacted audit logs.'
    ],
    metrics: [
      { label: 'Core Modules', value: '10+' },
      { label: 'Security Controls', value: '7 Layers' },
      { label: 'OCR Engine', value: 'Tesseract' },
      { label: 'Role Scope', value: 'FYP Lead' },
    ],
    architecture: [
      {
        id: 'ingest',
        label: 'Ingestion Pipeline',
        sublabel: 'Text · OCR · URLs',
        layer: 'Input Processing',
        protocol: 'Multipart / Readability',
        details:
          'Accepts pasted study text, uploaded textbook/note photos processed via Tesseract.js (eng.traineddata), or article URLs scraped cleanly using Mozilla Readability, Cheerio, JSDOM, and Playwright.',
        tech: ['Tesseract.js', 'Readability', 'Cheerio', 'Playwright'],
      },
      {
        id: 'security',
        label: 'Security Gate',
        sublabel: 'Auth · RBAC · Audit',
        layer: 'Middleware',
        protocol: 'HttpOnly JWT Cookies',
        details:
          'Verifies signed JWT sessions stored in HttpOnly SameSite cookies, enforces Google OAuth verification, role checks, rate limits on expensive AI/auth endpoints, and logs sensitive admin actions with redaction.',
        tech: ['JWT', 'bcryptjs', 'Google OAuth', 'Rate Limiting'],
      },
      {
        id: 'api',
        label: 'Express Core API',
        sublabel: 'server/ · Node.js',
        layer: 'Application Layer',
        protocol: 'REST API',
        details:
          'Coordinates Smart Notes, Quiz Lab, Answer Lab, Study Hub scheduling, AI News RSS feeds, The Sage tutor memory, and admin session revocation.',
        tech: ['Node.js', 'Express.js', 'Mongoose'],
      },
      {
        id: 'llm',
        label: 'Ollama AI Engine',
        sublabel: 'Notes · Grading · Tutor',
        layer: 'AI Services',
        protocol: 'Ollama Chat API',
        details:
          'Transforms cleaned text into structured CSS-style outlines, generates subject MCQs with rationales, critiques written answers with strengths/improvements, and powers The Sage conversations.',
        tech: ['Ollama', 'Prompt Pipelines'],
      },
      {
        id: 'mongo',
        label: 'MongoDB Atlas / Local',
        sublabel: 'Users · Notes · Audits',
        layer: 'Persistence',
        protocol: 'Mongoose ODM',
        details:
          'Enforces per-user data ownership across saved notes, quiz accuracy history, revision schedules, announcements, active sessions, and redacted audit events.',
        tech: ['MongoDB', 'Mongoose'],
      },
    ],
    interactiveType: 'cssage-lab',
    screenshots: [
      {
        src: '/art/cssage-dashboard.jpg',
        label: 'Adaptive Learning Cockpit',
        caption: 'Live CSSage dashboard featuring AI Notes, Quiz Lab, Answer Lab, Study Hub, AI News, The Sage tutor, and progress metrics.',
      },
      {
        src: '/art/cssage-landing.jpg',
        label: 'Landing & Onboarding Experience',
        caption: 'Public-facing FPSC (CSS) preparation landing screen introducing AI quizzes, summarized notes, study plans, and performance tracking.',
      },
    ],
  },
  {
    slug: 'tickettrack',
    index: '03',
    title: 'TicketTrack',
    subtitle: 'Full-Stack Railway Booking & Seat Reservation System',
    category: 'Full-Stack',
    kind: 'Full-Stack Project · Web & Relational DB',
    year: '2025',
    githubUrl: 'https://github.com/hammad66b1',
    language: 'PHP / MySQL',
    featured: true,
    accentColor: '#D9A978',
    tagline: 'Full-stack railway reservation web platform featuring user authentication, live seat allocation, normalized MySQL schemas, and an administrative control panel.',
    overview:
      'A complete full-stack web application built with PHP, MySQL, JavaScript, and Bootstrap — modeling real train routes, passenger authentication, dynamic seat reservations, and administrative schedule management.',
    problem:
      'Coordinating passenger reservations across routes and seat classes demands consistent relational integrity to prevent double-booking and messy admin updates.',
    solution:
      'Structured normalized MySQL schemas with server-side PHP validation, interactive seat selection controls, and a dedicated admin panel for overseeing bookings and routes.',
    stack: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'HTML5', 'CSS3'],
    highlights: [
      'Implemented user registration, login authentication, and session-scoped booking management.',
      'Built seat-reservation workflows checking availability before confirming passenger allocations.',
      'Developed an administrative control panel to manage schedules, reservations, and records.'
    ],
    metrics: [
      { label: 'Stack', value: 'PHP / MySQL' },
      { label: 'Panel', value: 'User + Admin' },
      { label: 'Schema', value: 'Normalized' },
      { label: 'Scope', value: 'Full-Stack' },
    ],
    interactiveType: 'tickettrack-seats',
    screenshots: [
      {
        src: '/art/tickettrack-home.jpg',
        label: 'Homepage & Route Discovery',
        caption: 'Full-stack TicketTrack interface featuring navigation for Booking, Routes, Travel Guide, User Login, and featured rail hero showcase.',
      },
    ],
  },
  {
    slug: 'student-management-system',
    index: '04',
    title: 'Student Management System',
    subtitle: 'Resilient OOP Python CLI & Record Analyzer',
    category: 'Python / ML',
    kind: 'Portfolio Project 01 · Python → AI/ML Roadmap',
    year: '2026',
    repoName: 'student-management-system',
    githubUrl: 'https://github.com/hammad66b1/student-management-system',
    language: 'Python',
    featured: true,
    accentColor: '#202A3A',
    tagline: 'Object-oriented CLI student record engine featuring custom exception hierarchy, resilient CSV recovery, aggregate GPA analytics, and color-coded terminal output.',
    overview:
      'Built as Portfolio Project 1 in my self-directed Python → AI/ML engineering roadmap, this CLI application focuses on clean class design, defensive validation, and precise exception handling instead of fragile scripts.',
    problem:
      'Beginner CLI tools often crash on a single malformed CSV row or swallow real bugs with broad except: clauses.',
    solution:
      'Designed explicit Student and StudentManager classes with dunder comparisons (__eq__, __lt__, __str__), a dedicated ValidationError exception, line-by-line corrupted CSV skipping with warnings, and colorama-coded status tables.',
    stack: ['Python', 'OOP', 'CSV Persistence', 'Custom Exceptions', 'colorama'],
    highlights: [
      'Full CRUD operations with instant auto-load on startup and auto-save after every mutation.',
      'Computed properties (is_pass, letter_grade) and custom comparison methods for sorting and ranking.',
      'Precision exception handling separating ValidationError, ValueError, FileNotFoundError, and TypeError.',
      'Corrupted-data resilience: skips malformed CSV rows individually with actionable warnings instead of crashing.'
    ],
    metrics: [
      { label: 'CLI Actions', value: '08' },
      { label: 'Storage', value: 'CSV' },
      { label: 'OOP Classes', value: 'Student / Mgr' },
      { label: 'Roadmap', value: 'Project 01' },
    ],
    interactiveType: 'sms-cli',
  },
  {
    slug: 'zero-to-ml-engineer',
    index: '05',
    title: 'Zero to ML Engineer',
    subtitle: 'Public AI/ML Engineering Roadmap & Study Log',
    category: 'Python / ML',
    kind: 'Open Learning Repository · Ongoing',
    year: '2026',
    repoName: 'zero-to-ml-engineer',
    githubUrl: 'https://github.com/hammad66b1/zero-to-ml-engineer',
    language: 'Python',
    featured: true,
    accentColor: '#6479D8',
    tagline: 'My documented progression across Python fundamentals, algorithms, math for machine learning, and practical milestone projects.',
    overview:
      'A transparent, version-controlled learning journal tracking daily practice (Day08–Day21), assessments, structured logs, and portfolio milestones as I bridge from full-stack software development into AI/ML Engineering.',
    problem:
      'Self-study often stalls without accountability, measurable milestones, or visible proof of fundamentals.',
    solution:
      'Committed every exercise, daily notebook, assessment, and roadmap phase publicly on GitHub — building consistent engineering discipline in the open.',
    stack: ['Python', 'NumPy', 'Pandas', 'Scikit-learn (upcoming)', 'Git', 'GitHub'],
    highlights: [
      'Structured multi-stage roadmap: Foundations → Machine Learning → Deep Learning → MLOps.',
      'Contains daily practice folders (Day08 through Day21), Assessments/, diaries/, and Portfolio01/.',
      'Complements CS & Math tutoring work by turning theory (Big O, probability, calculus) directly into Python code.'
    ],
    metrics: [
      { label: 'Stages', value: '04 Phases' },
      { label: 'Log Folders', value: 'Day 08–21' },
      { label: 'Format', value: 'Public Git' },
      { label: 'Goal', value: 'AI/ML Eng' },
    ],
    interactiveType: 'ml-roadmap',
  },
  {
    slug: 'mobile-web-apps',
    index: '06',
    title: 'Expense & Fitness Apps',
    subtitle: 'Responsive Web Utilities Packaged as Android APKs',
    category: 'Full-Stack',
    kind: 'Personal Projects · Mobile Packaging',
    year: '2025',
    githubUrl: 'https://github.com/hammad66b1',
    language: 'JavaScript',
    featured: false,
    accentColor: '#A5B9A5',
    tagline: 'Two clean, mobile-first utility applications for visualizing daily expenses and tracking workout consistency — shipped both as web apps and Android APKs.',
    overview:
      'Created practical everyday utilities focused on clean UI clarity, responsive touch layouts, and fast client-side feedback: an Expense Calculator with category breakdowns and a Fitness Tracker for workout progress.',
    problem:
      'Many personal tracking apps feel bloated with ads, mandatory sign-ups, or sluggish interfaces when all you need is fast daily logging.',
    solution:
      'Engineered lightweight, responsive JavaScript + Tailwind CSS interfaces and packaged them directly as installable Android APKs for offline everyday use.',
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Android APK Packaging'],
    highlights: [
      'Built responsive expense visualization with instant category totals and balance awareness.',
      'Created workout consistency and progress views designed for quick thumb-friendly logging.',
      'Packaged the web applications into standalone Android APKs to run directly on mobile devices.'
    ],
    metrics: [
      { label: 'Apps Built', value: '02' },
      { label: 'Target', value: 'Web + APK' },
      { label: 'Styling', value: 'Tailwind' },
      { label: 'Mode', value: 'Offline-first' },
    ],
    interactiveType: 'apps-preview',
  },
];

export const CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'AI & LLM',
  'Full-Stack',
  'Python / ML',
];
