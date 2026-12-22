import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { EDUCATION, EXPERIENCE, PROFILE, SKILL_GROUPS } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { CategoryIcon, SkillBadgeIcon } from '../components/SkillIcon';

export function Resume() {
  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-16">
      {/* Header Row */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 no-print">
        <div className="lg:col-span-7 space-y-4">
          <div className="eyebrow-label">// Curriculum Vitae</div>
          <h1 className="font-extrabold text-4xl sm:text-6xl tracking-[-0.04em] leading-[1.02] text-ink">
            Professional <span className="text-accent">journey.</span>
          </h1>
          <p className="text-base text-muted max-w-xl leading-relaxed">
            A clean, print-ready document summarizing my engineering background, education,
            technical capabilities, and shipped projects.
          </p>
        </div>

        <div className="lg:col-span-5 lg:justify-self-end flex flex-wrap gap-3">
          <button
            onClick={() => window.print()}
            className="px-6 py-3.5 rounded-full bg-ink text-ivory text-sm font-semibold flex items-center gap-2 hover:bg-accent transition-colors shadow-soft"
          >
            <Download className="w-4 h-4" />
            Download / Print PDF
          </button>
          <Link
            to="/contact"
            className="px-6 py-3.5 rounded-full bg-surface rule-all text-ink text-sm font-medium hover:border-accent/45 transition-colors"
          >
            Contact Me
          </Link>
        </div>
      </header>

      {/* Authoritative Document Sheet */}
      <article className="bento-surface max-w-[1000px] mx-auto p-7 sm:p-12 space-y-10 bg-surface">
        {/* Document Masthead */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-6 pb-8 rule-b">
          <div className="w-24 h-24 rounded-full overflow-hidden bg-[#F2EFE8] rule-all shrink-0">
            <img
              src={PROFILE.portrait}
              alt={PROFILE.name}
              className="w-full h-full object-cover object-top blend-ivory"
            />
          </div>
          <div className="flex-1 space-y-2">
            <h2 className="font-extrabold text-3xl sm:text-4xl tracking-[-0.03em] text-ink leading-tight">
              {PROFILE.name}
            </h2>
            <p className="text-sm font-semibold text-accent">
              Software Developer · Computer Science Graduate
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted pt-1">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-faint" /> {PROFILE.location}
              </span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 hover:text-ink"
              >
                <Mail className="w-3.5 h-3.5 text-faint" /> {PROFILE.email}
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-faint" /> {PROFILE.phone}
              </span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-ink"
              >
                <Github className="w-3.5 h-3.5 text-faint" /> github.com/hammad66b1
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-ink"
              >
                <Linkedin className="w-3.5 h-3.5 text-faint" /> LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Summary */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-3 font-mono text-[11px] uppercase tracking-[0.14em] text-accent font-medium pt-1">
            Profile
          </div>
          <div className="md:col-span-9 text-sm text-muted leading-[1.75]">
            Computer Science graduate from UMT Lahore with hands-on experience building
            full-stack applications, multi-service backend APIs, and local-first AI tools
            (Ollama, FastAPI, Tesseract.js OCR). Experienced with JWT, Google OAuth 2.0, RBAC,
            rate limiting, and audit logging, alongside AI-assisted workflows such as OpenAI
            Codex and Claude Code.
          </div>
        </section>

        {/* Education */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-8 rule-t">
          <div className="md:col-span-3 font-mono text-[11px] uppercase tracking-[0.14em] text-accent font-medium pt-1">
            Education
          </div>
          <div className="md:col-span-9 space-y-5">
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-bold text-base text-ink">{edu.degree}</h3>
                  <div className="text-sm text-muted">{edu.institution}</div>
                  <div className="text-xs text-faint mt-1 max-w-xl">{edu.focus}</div>
                </div>
                <span className="font-mono text-xs text-muted shrink-0">{edu.period}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-8 rule-t">
          <div className="md:col-span-3 font-mono text-[11px] uppercase tracking-[0.14em] text-accent font-medium pt-1">
            Experience
          </div>
          <div className="md:col-span-9 space-y-6">
            {EXPERIENCE.map((exp) => (
              <div key={exp.id} className="space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-base text-ink">{exp.role}</h3>
                    <div className="text-sm text-muted">{exp.organization}</div>
                  </div>
                  <span className="font-mono text-xs text-muted shrink-0">{exp.period}</span>
                </div>
                <ul className="space-y-1.5 text-sm text-muted leading-relaxed">
                  {exp.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <span className="w-1 h-1 rounded-full bg-accent mt-2.5 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Projects */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-8 rule-t">
          <div className="md:col-span-3 font-mono text-[11px] uppercase tracking-[0.14em] text-accent font-medium pt-1">
            Key Projects
          </div>
          <div className="md:col-span-9 space-y-5">
            {PROJECTS.slice(0, 5).map((p) => (
              <div key={p.slug} className="space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <Link
                    to={`/work/${p.slug}`}
                    className="font-bold text-base text-ink hover:text-accent transition-colors inline-flex items-center gap-1"
                  >
                    {p.title} — <span className="font-medium text-muted">{p.subtitle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-faint no-print" />
                  </Link>
                  <span className="font-mono text-[11px] text-faint">{p.year}</span>
                </div>
                <p className="text-xs text-muted leading-relaxed">{p.tagline}</p>
                <div className="font-mono text-[11px] text-accent/90">
                  {p.stack.slice(0, 7).join(' · ')}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-8 rule-t">
          <div className="md:col-span-3 font-mono text-[11px] uppercase tracking-[0.14em] text-accent font-medium pt-1">
            Technical Skills
          </div>
          <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
            {SKILL_GROUPS.map((g) => (
              <div key={g.code} className="space-y-2">
                <div className="text-xs font-bold text-ink flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-accentSoft text-accent flex items-center justify-center shrink-0">
                    <CategoryIcon category={g.category} className="w-3.5 h-3.5" />
                  </span>
                  {g.category}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {g.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-ivory rule-all text-[11px] text-ink/85"
                    >
                      <SkillBadgeIcon skill={item} className="w-3 h-3 text-accent shrink-0" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
