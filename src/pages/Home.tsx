import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from 'lucide-react';
import { MARQUEE_ITEMS, PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { PenmindDiffLab } from '../components/PenmindDiffLab';
import { ProjectPlate } from '../components/ProjectPlate';
import { SkillBadgeIcon } from '../components/SkillIcon';
import { useGitHub } from '../hooks/useGitHub';

const CORE_STACK = [
  'Python',
  'TypeScript',
  'JavaScript',
  'React.js',
  'Node.js',
  'FastAPI',
  'MongoDB',
  'MySQL',
  'Ollama',
  'Tesseract.js OCR',
  'JWT',
  'Tailwind CSS',
];

export function Home() {
  const gh = useGitHub();
  const flagship = PROJECTS[0]; // Penmind
  const second = PROJECTS[1];   // CSSage
  const third = PROJECTS[2];    // TicketTrack (Full-Stack, above Student Management System!)
  const fourth = PROJECTS[4];   // Zero to ML Engineer

  return (
    <div>
      {/* ========== HERO — ANIME EDITORIAL × SWISS MODERNISM ========== */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-8 sm:pt-10 pb-14 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center min-h-[70vh]">
          {/* Left Typography Column */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="eyebrow-label flex items-center gap-2.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              <span>Full-Stack Engineer · AI Systems Builder</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="font-sans font-extrabold text-[clamp(2.8rem,5.4vw,4.75rem)] leading-[1.03] tracking-[-0.04em] text-ink"
            >
              Building ideas
              <br />
              into{' '}
              <span className="text-accent">meaningful</span>
              <br />
              digital experiences.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.12 }}
              className="text-[15.5px] sm:text-base text-muted leading-[1.72] max-w-xl font-normal"
            >
              I’m <strong className="font-semibold text-ink">Muhammad Hammad Shafique</strong> — a
              versatile full-stack software developer who turns ideas into reliable, production-ready
              software. Across frontend interfaces, backend architecture, databases, and AI
              integration, I build end-to-end solutions tailored to solve real problems.
            </motion.p>

            {/* Primary Pill Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <Link
                to="/work"
                className="px-6 py-3.5 rounded-full bg-ink text-ivory text-sm font-semibold flex items-center gap-2 hover:bg-accent transition-colors shadow-soft"
              >
                Explore My Work
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/resume"
                className="px-6 py-3.5 rounded-full bg-surface rule-all text-ink text-sm font-medium flex items-center gap-2 hover:border-accent/50 transition-colors shadow-soft"
              >
                Download CV
                <Download className="w-4 h-4 text-accent" />
              </Link>
            </motion.div>

            {/* Social Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="w-9 h-9 rounded-full bg-surface rule-all flex items-center justify-center text-muted hover:text-ink hover:border-accent/45 transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-full bg-surface rule-all flex items-center justify-center text-muted hover:text-ink hover:border-accent/45 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email"
                  className="w-9 h-9 rounded-full bg-surface rule-all flex items-center justify-center text-muted hover:text-ink hover:border-accent/45 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
              <span className="h-4 w-[1px] bg-[var(--border-rule)]" />
              <span className="text-xs font-mono text-faint">
                {gh.status === 'live'
                  ? `github · ${gh.profile.public_repos} public repos · lahore`
                  : 'lahore, pakistan · utc+5'}
              </span>
            </motion.div>
          </div>

          {/* Right Anime Editorial Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden bg-[#202A3A] shadow-card aspect-[16/10] sm:aspect-[4/3]">
              <img
                src="/art/anime-contact.jpg"
                alt="Personalized anime-style illustration of Muhammad Hammad Shafique coding on a minimalist twilight terrace"
                className="w-full h-full object-cover object-center"
              />

              {/* Crisp Availability Pill (fixed light surface for both themes) */}
              <div className="absolute bottom-5 left-5 bg-white/95 backdrop-blur-md border border-[#202A3A]/10 px-4 py-2.5 rounded-full flex items-center gap-2.5 shadow-soft">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5D8C6B] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#4B7B59]" />
                </span>
                <span className="text-xs font-semibold text-[#202A3A]">
                  Available for opportunities
                </span>
              </div>

              {/* Minimal top-right real photo cameo */}
              <div className="absolute top-5 right-5 flex items-center gap-2.5 bg-white/95 backdrop-blur-md border border-[#202A3A]/10 pl-1.5 pr-3.5 py-1.5 rounded-full shadow-soft">
                <img
                  src={PROFILE.portrait}
                  alt={PROFILE.shortName}
                  className="w-8 h-8 rounded-full object-cover object-top bg-[#F7F5F0]"
                />
                <div className="leading-tight">
                  <div className="text-[11px] font-bold text-[#202A3A]">Hammad</div>
                  <div className="text-[10px] font-mono text-[#6B7482]">CS · AI/ML</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator + Key Signals */}
        <div className="hidden sm:flex items-center justify-between pt-9 rule-t mt-10 text-xs text-faint font-mono">
          <a
            href="#stack-strip"
            className="inline-flex items-center gap-2 hover:text-ink transition-colors"
          >
            <ArrowDown className="w-3.5 h-3.5 text-accent" />
            Scroll to explore stack & work
          </a>
          <div className="flex items-center gap-8">
            <span>06 Shipped Builds</span>
            <span>Local LLM & Full-Stack</span>
            <span>1,000+ Students Supported</span>
          </div>
        </div>
      </section>

      {/* ========== CALM MARQUEE STRIP ========== */}
      <section className="rule-t rule-b bg-surface/75 py-4 overflow-hidden select-none">
        <div className="animate-marquee flex items-center gap-10 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="flex items-center gap-10 whitespace-nowrap">
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent/70" />
            </span>
          ))}
        </div>
      </section>

      {/* ========== ICON-RICH CORE TECH STACK STRIP ========== */}
      <section id="stack-strip" className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-16 sm:pt-20 pb-4">
        <div className="bento-surface p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <div className="eyebrow-label">// Core Toolkit</div>
              <h2 className="font-extrabold text-2xl sm:text-3xl tracking-[-0.03em] text-ink">
                Technologies I build with daily.
              </h2>
            </div>
            <Link
              to="/about#skills"
              className="studio-link text-xs font-semibold text-muted hover:text-ink"
            >
              View Full Skill Matrix <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {CORE_STACK.map((skill) => (
              <div
                key={skill}
                className="flex items-center gap-2.5 px-3.5 py-3 rounded-2xl bg-ivory rule-all hover:border-accent/45 hover:-translate-y-0.5 transition-all"
              >
                <span className="w-8 h-8 rounded-xl bg-surface rule-all text-accent flex items-center justify-center shrink-0">
                  <SkillBadgeIcon skill={skill} className="w-4 h-4" />
                </span>
                <span className="text-xs font-semibold text-ink truncate">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FEATURED WORK — ASYMMETRIC BENTO SHOWCASE ========== */}
      <section id="selected-work" className="max-w-[1320px] mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7 space-y-3">
            <div className="eyebrow-label">// Selected Projects</div>
            <h2 className="font-sans font-extrabold text-4xl sm:text-5xl tracking-[-0.035em] leading-[1.06] text-ink">
              Turning ideas into <span className="text-accent">reality.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end flex flex-col lg:items-end gap-4">
            <p className="text-sm text-muted lg:text-right max-w-sm leading-relaxed">
              Multi-service AI tools, full-stack web platforms, and Python systems engineered from
              real requirements.
            </p>
            <Link
              to="/work"
              className="px-5 py-2.5 rounded-full bg-ink text-ivory text-xs font-semibold flex items-center gap-2 hover:bg-accent transition-colors"
            >
              View All 6 Projects
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Flagship — Penmind */}
          <Link
            to={`/work/${flagship.slug}`}
            className="lg:col-span-7 group bento-surface p-5 sm:p-6 flex flex-col justify-between gap-6 hover:-translate-y-1 hover:shadow-lift transition-all duration-300"
          >
            <ProjectPlate project={flagship} className="aspect-[16/10]" />
            <div className="flex flex-wrap items-end justify-between gap-4 px-1">
              <div className="space-y-1.5 max-w-lg">
                <div className="font-mono text-[11px] text-accent font-medium">
                  {flagship.kind}
                </div>
                <h3 className="font-bold text-2xl sm:text-3xl tracking-[-0.025em] text-ink group-hover:text-accent transition-colors">
                  {flagship.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{flagship.subtitle}</p>
              </div>
              <span className="w-11 h-11 rounded-full bg-ivory rule-all flex items-center justify-center text-ink group-hover:bg-ink group-hover:text-ivory transition-colors shrink-0">
                <ArrowUpRight className="w-5 h-5" />
              </span>
            </div>
          </Link>

          {/* CSSage with real dashboard screenshot */}
          <Link
            to={`/work/${second.slug}`}
            className="lg:col-span-5 group bento-surface p-5 sm:p-6 flex flex-col justify-between gap-6 hover:-translate-y-1 hover:shadow-lift transition-all duration-300"
          >
            <ProjectPlate project={second} className="aspect-[4/3] lg:flex-1" />
            <div className="flex items-end justify-between gap-4 px-1">
              <div className="space-y-1.5">
                <div className="font-mono text-[11px] text-ok font-medium">
                  Final Year Project
                </div>
                <h3 className="font-bold text-2xl tracking-[-0.025em] text-ink group-hover:text-accent transition-colors">
                  {second.title}
                </h3>
                <p className="text-sm text-muted">{second.subtitle}</p>
              </div>
              <span className="w-10 h-10 rounded-full bg-ivory rule-all flex items-center justify-center text-ink group-hover:bg-ink group-hover:text-ivory transition-colors shrink-0">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </Link>

          {/* TicketTrack (Full-Stack, placed ABOVE Student Management System!) */}
          <Link
            to={`/work/${third.slug}`}
            className="lg:col-span-5 group bento-surface p-5 sm:p-6 flex flex-col justify-between gap-5 hover:-translate-y-1 hover:shadow-lift transition-all duration-300"
          >
            <ProjectPlate project={third} className="aspect-[16/10]" />
            <div className="flex items-end justify-between gap-4 px-1">
              <div className="space-y-1">
                <div className="font-mono text-[11px] text-[#B8834D] font-medium">
                  {third.category} · PHP & MySQL
                </div>
                <h3 className="font-bold text-xl tracking-[-0.02em] text-ink group-hover:text-accent transition-colors">
                  {third.title}
                </h3>
                <p className="text-xs text-muted">{third.subtitle}</p>
              </div>
              <ArrowUpRight className="w-5 h-5 text-faint group-hover:text-accent shrink-0" />
            </div>
          </Link>

          {/* Zero to ML Engineer — Minimal Coder-Style IDE Roadmap Card */}
          <Link
            to={`/work/${fourth.slug}`}
            className="lg:col-span-7 group bento-surface overflow-hidden grid grid-cols-1 sm:grid-cols-12 hover:-translate-y-1 hover:shadow-lift transition-all duration-300"
          >
            <div className="sm:col-span-6 p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <div className="eyebrow-label">// Open Learning Log</div>
                <h3 className="font-bold text-2xl tracking-[-0.025em] text-ink group-hover:text-accent transition-colors">
                  {fourth.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  Public GitHub roadmap bridging software engineering foundations into machine
                  learning, deep learning, and MLOps.
                </p>
              </div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-ink group-hover:text-accent transition-colors">
                Inspect Roadmap <ArrowRight className="w-4 h-4" />
              </div>
            </div>
            <div className="sm:col-span-6 bg-[#18202D] p-5 flex flex-col justify-between font-mono text-[11px] leading-relaxed text-[#E7EAF0] relative overflow-hidden">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E06C65]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D9A978]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#A5B9A5]" />
                </span>
                <span className="text-[10px] text-white/45">roadmap.py</span>
              </div>
              <div className="py-3 space-y-1.5">
                <div>
                  <span className="text-[#8597E8]">track</span> = &#123;
                </div>
                <div className="pl-3">
                  <span className="text-[#A5B9A5]">"foundations"</span>:{' '}
                  <span className="text-[#D9A978]">"active"</span>,
                </div>
                <div className="pl-3">
                  <span className="text-[#A5B9A5]">"ml_models"</span>:{' '}
                  <span className="text-white/55">"next"</span>,
                </div>
                <div className="pl-3">
                  <span className="text-[#A5B9A5]">"deep_learning"</span>:{' '}
                  <span className="text-white/45">"queued"</span>,
                </div>
                <div className="pl-3">
                  <span className="text-[#A5B9A5]">"mlops"</span>:{' '}
                  <span className="text-white/45">"queued"</span>,
                </div>
                <div>&#125;</div>
              </div>
              <div className="pt-2.5 border-t border-white/10 flex items-center justify-between text-[10px] text-white/45">
                <span>$ git push origin main</span>
                <span className="text-[#A5B9A5]">● active</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* ========== INTERACTIVE ARTIFACT — PENMIND DIFF ========== */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-5 lg:pt-4">
            <div className="eyebrow-label">// Interactive Demo</div>
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl tracking-[-0.03em] leading-[1.08] text-ink">
              Try how Penmind reviews edits.
            </h2>
            <p className="text-sm text-muted leading-[1.7]">
              Instead of silently overwriting text, my Microsoft Word add-in surfaces a word-level
              diff so writers inspect every addition and deletion before committing changes.
            </p>
            <Link
              to="/work/penmind"
              className="studio-link text-sm font-semibold text-ink hover:text-accent"
            >
              Read Penmind Case Study <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-8">
            <PenmindDiffLab compact />
          </div>
        </div>
      </section>

      {/* ========== MINIMAL CODER-STYLE CLOSING INVITE ========== */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-12 pb-6">
        <div className="relative rounded-[2rem] overflow-hidden bg-[#1B2433] text-white shadow-card border border-white/10">
          {/* Subtle dot grid + soft periwinkle ambient corner */}
          <div
            className="absolute inset-0 opacity-[0.14] pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#F7F5F0 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#6479D8]/25 blur-3xl pointer-events-none" />

          <div className="relative z-10 p-8 sm:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#B6C3F7]">
                <span className="w-2 h-2 rounded-full bg-[#A5B9A5]" />
                // Next Step · Open to Collaborate
              </div>
              <h2 className="font-extrabold text-3xl sm:text-5xl tracking-[-0.035em] leading-[1.04]">
                Let’s build something <span className="text-[#9AAAF2]">together.</span>
              </h2>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-lg">
                Available for full-time software engineering roles, freelance full-stack builds,
                and AI integration projects.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/contact"
                  className="px-6 py-3 rounded-full bg-white text-[#202A3A] text-sm font-semibold hover:bg-[#6479D8] hover:text-white transition-colors flex items-center gap-2"
                >
                  Get in Touch <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/resume"
                  className="px-6 py-3 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium hover:bg-white/20 transition-colors"
                >
                  View Resume
                </Link>
              </div>
            </div>

            {/* Minimal Coder Snippet Card */}
            <div className="lg:col-span-5 rounded-2xl bg-[#111722] border border-white/10 p-5 font-mono text-xs leading-relaxed shadow-lift">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E06C65]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D9A978]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#A5B9A5]" />
                </span>
                <span className="text-[10px] text-white/40">contact.ts</span>
              </div>
              <div className="space-y-1 text-white/85">
                <div>
                  <span className="text-[#8597E8]">const</span> hammad = &#123;
                </div>
                <div className="pl-4">
                  role: <span className="text-[#A5B9A5]">"Full-Stack Developer"</span>,
                </div>
                <div className="pl-4">
                  stack: <span className="text-[#D9A978]">["JS", "TS", "Python", "AI"]</span>,
                </div>
                <div className="pl-4">
                  location: <span className="text-[#A5B9A5]">"Lahore, PK · Remote"</span>,
                </div>
                <div className="pl-4">
                  available: <span className="text-[#8597E8]">true</span>,
                </div>
                <div>&#125;;</div>
                <div className="pt-2 text-white/45">
                  <span className="text-[#A5B9A5]">$</span> ready to ship →
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
