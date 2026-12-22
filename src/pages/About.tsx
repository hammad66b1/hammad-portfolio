import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  ChevronDown,
  GraduationCap,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { EDUCATION, EXPERIENCE, PROFILE, SKILL_GROUPS } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { CategoryIcon, SkillBadgeIcon } from '../components/SkillIcon';

export function About() {
  const [openExp, setOpenExp] = useState<string>(EXPERIENCE[1].id);
  const [activeSkillCode, setActiveSkillCode] = useState<string>(SKILL_GROUPS[4].code);

  const activeGroup = SKILL_GROUPS.find((g) => g.code === activeSkillCode) ?? SKILL_GROUPS[0];
  const matchedProjects = PROJECTS.filter((p) => activeGroup.linkedProjects.includes(p.slug));

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-16 space-y-24">
      {/* Editorial Intro — Anime Portrait + Real Cameo + Story */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="eyebrow-label flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>About Me</span>
          </div>
          <h1 className="font-extrabold text-4xl sm:text-6xl tracking-[-0.04em] leading-[1.03] text-ink">
            A curious mind,
            <br />
            grounded in <span className="text-accent">systems.</span>
          </h1>
          <div className="space-y-4 text-[15px] sm:text-base text-muted leading-[1.75] max-w-xl">
            {PROFILE.aboutParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/resume"
              className="px-6 py-3 rounded-full bg-ink text-ivory text-sm font-semibold hover:bg-accent transition-colors inline-flex items-center gap-2"
            >
              Open Full Resume <ArrowRight className="w-4 h-4" />
            </Link>
            <span className="px-4 py-3 rounded-full bg-surface rule-all text-xs font-medium text-muted inline-flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-accent" />
              {PROFILE.location}
            </span>
          </div>
        </div>

        {/* Authentic Portrait Framed Over Minimal Coder Blueprint Grid */}
        <div className="lg:col-span-6 relative">
          <div className="rounded-[2rem] coder-grid bg-surface rule-all shadow-card p-6 sm:p-8 max-w-[490px] mx-auto flex flex-col items-center gap-6 relative overflow-hidden">
            <div className="w-full flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-accent" />
                developer.profile
              </span>
              <span>lahore · pk</span>
            </div>

            <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-3xl overflow-hidden bg-[#F7F5F0] border border-[var(--border-rule)] shadow-soft">
              <img
                src={PROFILE.portrait}
                alt={PROFILE.name}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="w-full grid grid-cols-3 gap-3 pt-4 rule-t text-center">
              <div>
                <div className="font-extrabold text-xl text-ink leading-none">06</div>
                <div className="font-mono text-[10px] text-faint mt-1">Projects</div>
              </div>
              <div>
                <div className="font-extrabold text-xl text-ink leading-none">BSCS</div>
                <div className="font-mono text-[10px] text-faint mt-1">UMT ’26</div>
              </div>
              <div>
                <div className="font-extrabold text-xl text-ink leading-none">3+ yrs</div>
                <div className="font-mono text-[10px] text-faint mt-1">Tutoring</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Icon-Rich Editorial Skills Matrix */}
      <section id="skills" className="pt-8 rule-t">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-12">
          <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-28">
            <div className="eyebrow-label">// Capabilities & Stack</div>
            <h2 className="font-extrabold text-3xl sm:text-4xl tracking-[-0.03em] leading-[1.08] text-ink">
              Tools I master, skills I <span className="text-accent">grow.</span>
            </h2>
            <p className="text-sm text-muted leading-[1.7]">
              Select any capability domain to inspect where it has been applied across real
              projects.
            </p>

            {/* Matched Projects Live Callout */}
            <div className="pt-3 space-y-2.5">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                Applied in ({activeGroup.category})
              </div>
              {matchedProjects.map((proj) => (
                <Link
                  key={proj.slug}
                  to={`/work/${proj.slug}`}
                  className="flex items-center justify-between px-4 py-3 rounded-2xl bg-surface rule-all hover:border-accent/45 transition-colors group"
                >
                  <div>
                    <div className="text-sm font-semibold text-ink group-hover:text-accent transition-colors">
                      {proj.title}
                    </div>
                    <div className="font-mono text-[10px] text-faint">{proj.category}</div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-faint group-hover:text-accent" />
                </Link>
              ))}
            </div>
          </div>

          {/* Typographic + Icon Skill Rows */}
          <div className="lg:col-span-8 divide-y divide-[var(--border-rule)] rule-t rule-b">
            {SKILL_GROUPS.map((group) => {
              const active = group.code === activeSkillCode;
              return (
                <button
                  key={group.code}
                  onClick={() => setActiveSkillCode(group.code)}
                  className={`w-full py-6 px-4 text-left grid grid-cols-1 sm:grid-cols-12 gap-4 items-start transition-colors ${
                    active ? 'bg-surface/95' : 'hover:bg-surface/50'
                  }`}
                >
                  <div className="sm:col-span-4 flex items-center gap-3">
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        active
                          ? 'bg-ink text-ivory'
                          : 'bg-accentSoft text-accent'
                      }`}
                    >
                      <CategoryIcon category={group.category} className="w-5 h-5" />
                    </span>
                    <div>
                      <div className="font-mono text-[10px] text-faint">{group.code}</div>
                      <div
                        className={`font-bold text-base tracking-[-0.015em] ${
                          active ? 'text-accent' : 'text-ink'
                        }`}
                      >
                        {group.category}
                      </div>
                    </div>
                  </div>
                  <div className="sm:col-span-8 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ivory rule-all text-xs font-medium text-ink"
                      >
                        <SkillBadgeIcon skill={item} className="w-3.5 h-3.5 text-accent shrink-0" />
                        {item}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="space-y-10">
        <div className="space-y-3">
          <div className="eyebrow-label flex items-center gap-2">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Experience</span>
          </div>
          <h2 className="font-extrabold text-3xl sm:text-5xl tracking-[-0.035em] text-ink">
            Where I’ve contributed.
          </h2>
        </div>

        <div className="relative pl-6 sm:pl-8 border-l-2 border-[var(--border-rule)] space-y-8">
          {EXPERIENCE.map((exp) => {
            const isOpen = openExp === exp.id;
            return (
              <div key={exp.id} className="relative">
                <span
                  className={`absolute -left-[31px] sm:-left-[39px] top-2 w-3.5 h-3.5 rounded-full border-2 border-ivory transition-colors ${
                    isOpen ? 'bg-accent' : 'bg-ink/30'
                  }`}
                />
                <button
                  onClick={() => setOpenExp(isOpen ? '' : exp.id)}
                  className="w-full text-left flex flex-wrap items-start justify-between gap-4 group"
                >
                  <div className="space-y-1 max-w-2xl">
                    <div className="font-mono text-xs text-accent font-medium">
                      {exp.period} · {exp.type}
                    </div>
                    <h3 className="font-bold text-2xl sm:text-3xl tracking-[-0.025em] text-ink group-hover:text-accent transition-colors">
                      {exp.role}
                    </h3>
                    <div className="text-sm font-medium text-muted">{exp.organization}</div>
                  </div>
                  <div className="flex items-center gap-3 pt-1">
                    {exp.metric && (
                      <span className="px-3 py-1 rounded-full bg-sageSoft text-ok text-xs font-semibold">
                        {exp.metric.value} {exp.metric.label}
                      </span>
                    )}
                    <ChevronDown
                      className={`w-5 h-5 text-faint transition-transform ${
                        isOpen ? 'rotate-180 text-accent' : ''
                      }`}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 pb-2 space-y-3 max-w-2xl">
                        <p className="text-sm text-ink/85 leading-relaxed">{exp.summary}</p>
                        <ul className="space-y-2">
                          {exp.highlights.map((h) => (
                            <li key={h} className="text-sm text-muted flex items-start gap-2.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* Education */}
      <section className="pt-10 rule-t">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-4">
          <div className="lg:col-span-4 space-y-2">
            <div className="eyebrow-label flex items-center gap-2">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Education</span>
            </div>
            <h2 className="font-extrabold text-3xl sm:text-4xl tracking-[-0.03em] text-ink">
              Academic foundations.
            </h2>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="bento-surface p-7 space-y-3">
                <div className="flex items-center justify-between font-mono text-xs text-accent">
                  <span className="flex items-center gap-2 font-medium">
                    <GraduationCap className="w-4 h-4" />
                    {edu.period}
                  </span>
                  <span className="text-faint">{edu.location}</span>
                </div>
                <h3 className="font-bold text-xl tracking-[-0.02em] text-ink leading-snug">
                  {edu.degree}
                </h3>
                <div className="text-sm font-medium text-ink/80">{edu.institution}</div>
                <p className="text-sm text-muted leading-relaxed pt-3 rule-t">{edu.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
