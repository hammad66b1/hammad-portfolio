import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Github } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { ArchitectureExplorer } from '../components/ArchitectureExplorer';
import { InteractiveWidget } from '../components/InteractiveWidgets';
import { ProjectPlate } from '../components/ProjectPlate';

export function ProjectDetail() {
  const { slug } = useParams();
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  const project = PROJECTS[idx];

  if (!project) {
    return (
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-28 text-center space-y-5">
        <div className="eyebrow-label">404 · Not Found</div>
        <h1 className="font-extrabold text-4xl tracking-[-0.03em]">That project wasn’t found.</h1>
        <Link
          to="/work"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink text-ivory text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Projects
        </Link>
      </div>
    );
  }

  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <article className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-10 pb-16">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 rule-b">
        <Link
          to="/work"
          className="inline-flex items-center gap-2 text-xs font-semibold text-muted hover:text-ink transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Projects · {project.index}
        </Link>
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface rule-all hover:bg-ink hover:text-ivory text-xs font-medium transition-colors"
        >
          <Github className="w-3.5 h-3.5" />
          View Repository
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Hero */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-10 sm:py-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <div className="eyebrow-label">
            {project.kind} · {project.year}
          </div>
          <h1 className="font-extrabold text-4xl sm:text-6xl tracking-[-0.04em] leading-[1.02] text-ink">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg font-semibold text-ink/85">
            {project.subtitle}
          </p>
          <p className="text-sm sm:text-[15.5px] text-muted leading-[1.7] max-w-xl">
            {project.overview}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
            {project.metrics.map((m) => (
              <div key={m.label} className="rounded-2xl bg-surface rule-all p-3.5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-faint">
                  {m.label}
                </div>
                <div className="font-bold text-lg text-ink mt-1 leading-tight">
                  {m.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="bento-surface p-3.5 sm:p-4">
            <ProjectPlate project={project} className="aspect-[16/11]" />
          </div>
        </div>
      </header>

      {/* Problem & Approach */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
        <div className="bento-surface p-7 sm:p-8 space-y-3">
          <div className="eyebrow-label">01 · The Challenge</div>
          <h2 className="font-bold text-2xl tracking-[-0.02em]">What needed solving</h2>
          <p className="text-sm text-muted leading-[1.7]">{project.problem}</p>
        </div>
        <div className="rounded-3xl bg-sageSoft p-7 sm:p-8 space-y-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-ok font-medium">
            02 · The Approach
          </div>
          <h2 className="font-bold text-2xl tracking-[-0.02em] text-ink">
            How I engineered it
          </h2>
          <p className="text-sm text-ink/80 leading-[1.7]">{project.solution}</p>
        </div>
      </section>

      {/* Live Product Screenshots Gallery (when present) — uncropped full view */}
      {project.screenshots && project.screenshots.length > 0 && (
        <section className="my-12 space-y-5">
          <div className="eyebrow-label">// Product Screenshots</div>
          <div
            className={`grid grid-cols-1 gap-6 ${
              project.screenshots.length > 1 ? 'lg:grid-cols-2' : 'max-w-4xl'
            }`}
          >
            {project.screenshots.map((shot) => (
              <figure
                key={shot.src}
                className="bento-surface overflow-hidden flex flex-col justify-between"
              >
                <div className="bg-[#0B1524] p-2 sm:p-3 flex items-center justify-center flex-1">
                  <img
                    src={shot.src}
                    alt={`${project.title} — ${shot.label}`}
                    className="w-full h-auto max-h-[520px] object-contain block rounded-lg"
                  />
                </div>
                <figcaption className="p-5 space-y-1 rule-t">
                  <div className="font-bold text-sm text-ink">{shot.label}</div>
                  <p className="text-xs text-muted leading-relaxed">{shot.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Architecture Explorer */}
      {project.architecture && (
        <section className="my-12 space-y-4">
          <div className="eyebrow-label">03 · System Architecture</div>
          <ArchitectureExplorer nodes={project.architecture} />
        </section>
      )}

      {/* Interactive Demo */}
      <section className="my-12 space-y-4">
        <div className="eyebrow-label">
          {project.architecture ? '04' : '03'} · Interactive Walkthrough
        </div>
        <InteractiveWidget type={project.interactiveType} />
      </section>

      {/* Highlights & Stack */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-12 pt-10 rule-t">
        <div className="lg:col-span-7 space-y-4">
          <h3 className="font-bold text-2xl tracking-[-0.02em]">Key Engineering Highlights</h3>
          <ul className="space-y-3">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 text-sm text-muted leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-5 space-y-4">
          <h3 className="font-bold text-2xl tracking-[-0.02em]">Technologies Used</h3>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-3.5 py-1.5 rounded-full bg-surface rule-all font-mono text-xs text-ink"
              >
                {tech}
              </span>
            ))}
          </div>
          {project.repoName && (
            <div className="pt-4">
              <div className="font-mono text-[10px] uppercase tracking-wider text-faint mb-1.5">
                GitHub Repository
              </div>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs text-accent hover:underline inline-flex items-center gap-1"
              >
                hammad66b1/{project.repoName} <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Next / Prev */}
      <nav className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-14">
        <Link
          to={`/work/${prev.slug}`}
          className="bento-surface p-6 sm:p-7 group hover:border-accent/40 transition-colors flex flex-col gap-2"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint flex items-center gap-1.5">
            <ArrowLeft className="w-3 h-3" /> Previous · {prev.index}
          </span>
          <span className="font-bold text-2xl tracking-[-0.02em] group-hover:text-accent transition-colors">
            {prev.title}
          </span>
        </Link>
        <Link
          to={`/work/${next.slug}`}
          className="bento-surface p-6 sm:p-7 group hover:border-accent/40 transition-colors flex flex-col sm:items-end gap-2"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint flex items-center gap-1.5">
            Next · {next.index} <ArrowRight className="w-3 h-3" />
          </span>
          <span className="font-bold text-2xl tracking-[-0.02em] group-hover:text-accent transition-colors">
            {next.title}
          </span>
        </Link>
      </nav>
    </article>
  );
}
