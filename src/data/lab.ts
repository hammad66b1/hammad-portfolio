export interface RoadmapStage {
  id: string;
  phase: string;
  title: string;
  status: 'Active' | 'Next' | 'Upcoming';
  progress: number;
  summary: string;
  topics: string[];
  artifacts: string[];
}

export const ML_ROADMAP: RoadmapStage[] = [
  {
    id: 'foundations',
    phase: 'PHASE 01',
    title: 'Foundations & Python Core',
    status: 'Active',
    progress: 68,
    summary: 'Core Python syntax, clean OOP, exception safety, algorithmic thinking, Big O, and mathematics for machine learning.',
    topics: ['Python Core & OOP', 'Data Structures & Big O', 'File I/O & CSV Resilience', 'Linear Algebra & Calculus Refresher', 'Probability & Statistics'],
    artifacts: ['Day08/ – Day21/', 'Assessments/', 'student-management-system (Portfolio01)'],
  },
  {
    id: 'ml',
    phase: 'PHASE 02',
    title: 'Machine Learning',
    status: 'Next',
    progress: 15,
    summary: 'Data wrangling, exploratory analysis, supervised & unsupervised models, cross-validation, and honest error analysis.',
    topics: ['NumPy & Pandas', 'Feature Engineering', 'Regression & Classification', 'Clustering & PCA', 'Scikit-learn Pipelines'],
    artifacts: ['Upcoming notebooks & tabular benchmarks'],
  },
  {
    id: 'dl',
    phase: 'PHASE 03',
    title: 'Deep Learning & NLP',
    status: 'Upcoming',
    progress: 0,
    summary: 'Neural network fundamentals, backpropagation, CNNs, sequence models, embeddings, and transformer architectures.',
    topics: ['PyTorch Foundations', 'Neural Nets & Backprop', 'CNNs & Computer Vision', 'Transformers & Embeddings', 'RAG Evaluation'],
    artifacts: ['Building on practical Ollama experience'],
  },
  {
    id: 'mlops',
    phase: 'PHASE 04',
    title: 'MLOps & Deployment',
    status: 'Upcoming',
    progress: 0,
    summary: 'Taking models out of notebooks into monitored, containerized FastAPI services with repeatable evaluation.',
    topics: ['Model Serving with FastAPI', 'Experiment Tracking', 'Docker Basics', 'CI/CD & Testing', 'Latency / Cost Monitoring'],
    artifacts: ['Leveraging Penmind FastAPI orchestration patterns'],
  },
];

export const REPO_FOLDERS = [
  { name: 'Day08/', note: 'Calculators, converters & string formatting', kind: 'Practice' },
  { name: 'Day09/ – Day14/', note: 'Control flow, collections, functions & refactoring', kind: 'Practice' },
  { name: 'Day19/ – Day21/', note: 'File handling, config JSON, logging & persistence', kind: 'Systems' },
  { name: 'Assessments/', note: 'Timed self-checks & revision drills', kind: 'Checkpoints' },
  { name: 'Portfolio01/', note: 'OOP Student Management System milestone', kind: 'Project' },
  { name: 'diaries/', note: 'Written learning reflections & debugging notes', kind: 'Journal' },
];

export interface DiffPreset {
  id: string;
  label: string;
  command: string;
  tokens: { text: string; type: 'same' | 'del' | 'add' }[];
  note: string;
}

export const PENMIND_PRESETS: DiffPreset[] = [
  {
    id: 'tighten',
    label: 'Tighten',
    command: '/tighten --clarity',
    note: 'Removes filler words while preserving technical meaning.',
    tokens: [
      { text: 'I am writing this add-in in order to basically help people ', type: 'del' },
      { text: 'Penmind helps writers ', type: 'add' },
      { text: 'edit documents directly inside Microsoft Word ', type: 'same' },
      { text: 'without having to do a lot of copying and pasting ', type: 'del' },
      { text: 'without leaving their draft, ', type: 'add' },
      { text: 'using a local ', type: 'same' },
      { text: 'language model so that their private text does not leave.', type: 'del' },
      { text: 'Ollama model for private, on-device inference.', type: 'add' },
    ],
  },
  {
    id: 'formal',
    label: 'Executive Tone',
    command: '/tone --professional',
    note: 'Sharpens phrasing for engineering reviews or stakeholders.',
    tokens: [
      { text: 'Penmind lets you grab text ', type: 'del' },
      { text: 'Penmind captures selected passages ', type: 'add' },
      { text: 'in Microsoft Word ', type: 'same' },
      { text: 'and shoot it over ', type: 'del' },
      { text: 'and routes them via an authenticated local gateway ', type: 'add' },
      { text: 'to FastAPI and Ollama. ', type: 'same' },
      { text: 'You check the diff and click yes or no.', type: 'del' },
      { text: 'Reviewers inspect a word-level diff before committing revisions.', type: 'add' },
    ],
  },
  {
    id: 'summarize',
    label: 'Summarize',
    command: '/summarize --one-liner',
    note: 'Distills architecture down to one crisp sentence.',
    tokens: [
      { text: 'Penmind is a Microsoft Word add-in that connects an Office.js React task pane through a Node.js Express gateway to a Python FastAPI service backed by Ollama and SQLite, so users can preview word-level diffs before accepting edits.', type: 'del' },
      { text: 'A local-first Word add-in (Office.js → Express → FastAPI → Ollama) with word-level diff review.', type: 'add' },
    ],
  },
];

export const INITIAL_STUDENTS = [
  { roll: '2026-01', name: 'Ayesha Tariq', cgpa: 3.84 },
  { roll: '2026-02', name: 'Bilal Mahmood', cgpa: 3.12 },
  { roll: '2026-03', name: 'Usman Khalid', cgpa: 1.85 },
  { roll: '2026-04', name: 'Hina Siddiqui', cgpa: 3.92 },
  { roll: '2026-05', name: 'Saad Raza', cgpa: 2.48 },
];
