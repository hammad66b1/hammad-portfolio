import {
  Activity,
  Binary,
  Blocks,
  Bot,
  Braces,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  FileCode2,
  FileSpreadsheet,
  FileText,
  GitBranch,
  Github,
  Globe,
  KeyRound,
  Layers,
  LayoutTemplate,
  Lock,
  Network,
  Palette,
  Radar,
  ScanText,
  ScrollText,
  Server,
  Shield,
  ShieldCheck,
  Sigma,
  Smartphone,
  Sparkles,
  Table2,
  Terminal,
  Wrench,
  Zap,
} from 'lucide-react';

export function CategoryIcon({
  category,
  className = 'w-4 h-4',
}: {
  category: string;
  className?: string;
}) {
  switch (category) {
    case 'Languages':
      return <Code2 className={className} />;
    case 'Frontend':
      return <LayoutTemplate className={className} />;
    case 'Backend & APIs':
      return <Server className={className} />;
    case 'Databases':
      return <Database className={className} />;
    case 'AI & Data':
      return <BrainCircuit className={className} />;
    case 'Security':
      return <ShieldCheck className={className} />;
    case 'Tools & Workflow':
      return <Wrench className={className} />;
    case 'Foundations':
      return <Sigma className={className} />;
    default:
      return <Sparkles className={className} />;
  }
}

export function SkillBadgeIcon({
  skill,
  className = 'w-3.5 h-3.5',
}: {
  skill: string;
  className?: string;
}) {
  const s = skill.toLowerCase();

  if (s.includes('python')) return <Terminal className={className} />;
  if (s.includes('typescript')) return <FileCode2 className={className} />;
  if (s.includes('javascript')) return <Braces className={className} />;
  if (s.includes('php')) return <Server className={className} />;
  if (s.includes('sql') && !s.includes('mysql') && !s.includes('sqlite'))
    return <Database className={className} />;

  if (s.includes('react')) return <AtomIcon className={className} />;
  if (s.includes('vite')) return <Zap className={className} />;
  if (s.includes('html')) return <Globe className={className} />;
  if (s.includes('css') && !s.includes('tailwind')) return <Palette className={className} />;
  if (s.includes('tailwind')) return <Sparkles className={className} />;
  if (s.includes('bootstrap')) return <Blocks className={className} />;
  if (s.includes('radix')) return <Layers className={className} />;
  if (s.includes('responsive')) return <Smartphone className={className} />;

  if (s.includes('node')) return <Cpu className={className} />;
  if (s.includes('express')) return <Network className={className} />;
  if (s.includes('fastapi')) return <Zap className={className} />;
  if (s.includes('rest')) return <Globe className={className} />;
  if (s.includes('crud')) return <Table2 className={className} />;
  if (s.includes('mvc')) return <Layers className={className} />;
  if (s.includes('office')) return <FileText className={className} />;

  if (s.includes('mongo') || s.includes('mongoose')) return <Database className={className} />;
  if (s.includes('mysql') || s.includes('sqlite')) return <Database className={className} />;
  if (s.includes('joins') || s.includes('schema')) return <Table2 className={className} />;

  if (s.includes('ollama') || s.includes('llm')) return <Bot className={className} />;
  if (s.includes('tesseract') || s.includes('ocr')) return <ScanText className={className} />;
  if (s.includes('readability') || s.includes('text')) return <FileText className={className} />;
  if (s.includes('data')) return <Activity className={className} />;

  if (s.includes('jwt')) return <KeyRound className={className} />;
  if (s.includes('oauth')) return <Globe className={className} />;
  if (s.includes('bcrypt')) return <Lock className={className} />;
  if (s.includes('role-based') || s.includes('rbac')) return <Shield className={className} />;
  if (s.includes('rate')) return <Radar className={className} />;
  if (s.includes('audit')) return <ScrollText className={className} />;

  if (s.includes('github')) return <Github className={className} />;
  if (s === 'git') return <GitBranch className={className} />;
  if (s.includes('vs code') || s.includes('debug')) return <Code2 className={className} />;
  if (s.includes('codex') || s.includes('claude')) return <Bot className={className} />;
  if (s.includes('excel') || s.includes('sheets')) return <FileSpreadsheet className={className} />;

  if (s.includes('object-oriented') || s.includes('oop')) return <Blocks className={className} />;
  if (s.includes('data structures')) return <Binary className={className} />;
  if (s.includes('algorithms')) return <BrainCircuit className={className} />;
  if (s.includes('calculus') || s.includes('stat')) return <Sigma className={className} />;

  return <Sparkles className={className} />;
}

function AtomIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
    </svg>
  );
}
