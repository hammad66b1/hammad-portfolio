import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Cpu,
  Github,
  Layers,
  LayoutGrid,
  List,
  RefreshCw,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { CATEGORIES, PROJECTS, ProjectCategory } from '../data/projects';
import { ProjectPlate } from '../components/ProjectPlate';
import { useGitHub } from '../hooks/useGitHub';

export function Work() {
  const [category, setCategory] = useState<'All' | ProjectCategory>('All');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const gh = useGitHub();

  const filtered = useMemo(() => {
    if (category === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === category);
  }, [category]);

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-16">
      {/* Header */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 rule-b">
        <div className="lg:col-span-8 space-y-4">
          <div className="eyebrow-label">// Project Archive</div>
          <h1 className="font-extrabold text-4xl sm:text-6xl tracking-[-0.04em] leading-[1.02] text-ink">
            Curated <span className="text-accent">work</span> & systems.
          </h1>
          <p className="text-base text-muted max-w-2xl leading-relaxed">
            Every project below is built from real requirements and documented from my CV and
            GitHub repositories. Open any project to inspect its architecture diagram and
            interactive preview.
          </p>
        </div>

        <div className="lg:col-span-4 lg:justify-self-end bento-surface px-4 py-3 flex items-center gap-3 rounded-2xl">
          <RefreshCw
            className={`w-4 h-4 text-accent ${gh.status === 'loading' ? 'animate-spin' : ''}`}
          />
          <div className="text-xs leading-tight">
            <div className="font-semibold text-ink">
              {gh.status === 'live'
                ? 'Synced Live · GitHub'
                : gh.status === 'loading'
                ? 'Syncing GitHub…'
                : 'Cached Snapshot'}
            </div>
            <div className="font-mono text-[11px] text-faint mt-0.5">
              @{gh.profile.login} · {gh.profile.public_repos} repos
            </div>
          </div>
        </div>
      </header>

      {/* Filter & View Bar */}
      <div className="py-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const count =
              cat === 'All'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === cat).length;
            const active = category === cat;
            const icon =
              cat === 'AI & LLM' ? (
                <Cpu className="w-3.5 h-3.5" />
              ) : cat === 'Full-Stack' ? (
                <Layers className="w-3.5 h-3.5" />
              ) : cat === 'Python / ML' ? (
                <Terminal className="w-3.5 h-3.5" />
              ) : (
                <Sparkles className="w-3.5 h-3.5" />
              );
            return (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all flex items-center gap-2 ${
                  active
                    ? 'bg-ink text-ivory shadow-soft'
                    : 'bg-surface rule-all text-muted hover:text-ink hover:border-accent/40'
                }`}
              >
                {icon}
                <span>{cat}</span>
                <span className={`font-mono text-[10px] ${active ? 'text-accent' : 'text-faint'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center p-1 rounded-full bg-surface rule-all">
          <button
            onClick={() => setView('grid')}
            className={`p-2 rounded-full transition-colors ${
              view === 'grid' ? 'bg-ink text-ivory' : 'text-muted hover:text-ink'
            }`}
            aria-label="Grid view"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setView('list')}
            className={`p-2 rounded-full transition-colors ${
              view === 'list' ? 'bg-ink text-ivory' : 'text-muted hover:text-ink'
            }`}
            aria-label="List view"
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      {view === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 pt-4">
          {filtered.map((project, i) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className={`group bento-surface p-5 sm:p-6 flex flex-col justify-between gap-6 hover:-translate-y-1 hover:shadow-lift transition-all duration-300 ${
                i === 0 && filtered.length === PROJECTS.length ? 'md:col-span-2 md:grid md:grid-cols-12 md:gap-8 md:items-center' : ''
              }`}
            >
              <Link
                to={`/work/${project.slug}`}
                className={`block ${
                  i === 0 && filtered.length === PROJECTS.length ? 'md:col-span-7' : ''
                }`}
              >
                <ProjectPlate project={project} className="aspect-[16/10]" />
              </Link>

              <div
                className={`flex flex-col justify-between gap-5 px-1 ${
                  i === 0 && filtered.length === PROJECTS.length ? 'md:col-span-5' : 'flex-1'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>
                  <Link to={`/work/${project.slug}`} className="block">
                    <h2 className="font-bold text-2xl sm:text-3xl tracking-[-0.025em] text-ink group-hover:text-accent transition-colors leading-tight">
                      {project.title}
                    </h2>
                  </Link>
                  <p className="text-xs font-semibold text-ink/80">{project.subtitle}</p>
                  <p className="text-sm text-muted leading-relaxed">{project.tagline}</p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full bg-ivory rule-all text-[11px] font-mono text-ink/85"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="px-2.5 py-1 rounded-full bg-stone/50 text-[11px] font-mono text-faint">
                        +{project.stack.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="pt-3 rule-t flex items-center justify-between">
                    <Link
                      to={`/work/${project.slug}`}
                      className="text-xs font-semibold text-ink hover:text-accent flex items-center gap-1.5"
                    >
                      View Case Study <ArrowUpRight className="w-4 h-4" />
                    </Link>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} GitHub`}
                      className="w-8 h-8 rounded-full bg-ivory rule-all flex items-center justify-center text-muted hover:text-ink transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      ) : (
        <div className="bento-surface divide-y divide-[var(--border-rule)] overflow-hidden mt-4">
          {filtered.map((project) => (
            <Link
              key={project.slug}
              to={`/work/${project.slug}`}
              className="group p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-ivory/70 transition-colors"
            >
              <div className="md:col-span-1 font-mono text-xs text-accent font-medium">
                {project.index}
              </div>
              <div className="md:col-span-4">
                <div className="font-bold text-xl tracking-[-0.02em] text-ink group-hover:text-accent transition-colors">
                  {project.title}
                </div>
                <div className="text-xs text-muted mt-0.5">{project.subtitle}</div>
              </div>
              <div className="md:col-span-3 font-mono text-xs text-muted">
                {project.stack.slice(0, 3).join(' · ')}
              </div>
              <div className="md:col-span-2">
                <span className="px-2.5 py-1 rounded-full bg-ivory rule-all font-mono text-[10px] text-muted">
                  {project.category}
                </span>
              </div>
              <div className="md:col-span-2 flex items-center md:justify-end gap-2 font-mono text-xs text-muted">
                <span>{project.year}</span>
                <ArrowUpRight className="w-4 h-4 text-faint group-hover:text-accent transition-colors" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
