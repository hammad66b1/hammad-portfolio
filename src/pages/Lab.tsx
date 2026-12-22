import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Folder, GitBranch, Github, RefreshCw } from 'lucide-react';
import { ML_ROADMAP, REPO_FOLDERS } from '../data/lab';
import { useGitHub } from '../hooks/useGitHub';

function BigOPlayground() {
  const [n, setN] = useState(16);

  const complexities = [
    { label: 'O(1)', name: 'Constant', ops: 1, color: '#A5B9A5' },
    { label: 'O(log n)', name: 'Binary Search', ops: Math.max(1, Math.round(Math.log2(n))), color: '#6479D8' },
    { label: 'O(n)', name: 'Linear Scan', ops: n, color: '#D9A978' },
    { label: 'O(n log n)', name: 'Merge Sort', ops: Math.round(n * Math.log2(Math.max(2, n))), color: '#4A5FBF' },
    { label: 'O(n²)', name: 'Nested Loops', ops: n * n, color: '#202A3A' },
  ];

  const maxOps = n * n;

  return (
    <div className="bento-surface p-6 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 rule-b">
        <div>
          <div className="eyebrow-label">// Tutor’s Corner</div>
          <h3 className="font-bold text-2xl tracking-[-0.02em] mt-1">
            Algorithm Growth Comparator
          </h3>
        </div>
        <span className="px-3.5 py-1.5 rounded-full bg-ink text-ivory font-mono text-xs font-medium">
          n = {n}
        </span>
      </div>

      <input
        type="range"
        min={4}
        max={64}
        step={4}
        value={n}
        onChange={(e) => setN(Number(e.target.value))}
        className="w-full accent-[#6479D8] cursor-pointer"
        aria-label="Input size n"
      />

      <div className="space-y-3.5">
        {complexities.map((c) => {
          const pct = Math.max(3, Math.min(100, (c.ops / maxOps) * 100));
          return (
            <div key={c.label} className="space-y-1.5">
              <div className="flex items-center justify-between font-mono text-xs">
                <span>
                  <strong className="text-ink">{c.label}</strong>{' '}
                  <span className="text-faint">· {c.name}</span>
                </span>
                <span className="text-ink">{c.ops.toLocaleString()} ops</span>
              </div>
              <div className="h-2.5 rounded-full bg-stone/60 overflow-hidden">
                <motion.div
                  animate={{ width: `${pct}%` }}
                  transition={{ type: 'spring', stiffness: 180, damping: 24 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: c.color }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <p className="text-xs text-muted pt-3 rule-t leading-relaxed">
        One of the visual mental models I use when tutoring university students in Data Structures
        and Algorithms — drag{' '}
        <code className="px-1.5 py-0.5 rounded bg-ivory rule-all font-mono text-ink">n</code> to
        watch{' '}
        <code className="px-1.5 py-0.5 rounded bg-ivory rule-all font-mono text-ink">O(n²)</code>{' '}
        diverge from{' '}
        <code className="px-1.5 py-0.5 rounded bg-ivory rule-all font-mono text-ink">
          O(n log n)
        </code>
        .
      </p>
    </div>
  );
}

export function Lab() {
  const gh = useGitHub();

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-16 space-y-20">
      {/* Header with Isometric Layers Artwork */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="eyebrow-label">// Public Learning Lab</div>
          <h1 className="font-extrabold text-4xl sm:text-6xl tracking-[-0.04em] leading-[1.02] text-ink">
            Zero to <span className="text-accent">ML Engineer.</span>
          </h1>
          <p className="text-base text-muted max-w-xl leading-[1.7]">
            Honest progress over hype. This page mirrors my public GitHub study log as I deepen
            Python, math, and machine learning foundations toward AI/ML Engineering.
          </p>
          <a
            href="https://github.com/hammad66b1/zero-to-ml-engineer"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-ink text-ivory hover:bg-accent text-sm font-semibold transition-colors shadow-soft"
          >
            <Github className="w-4 h-4" />
            Open Roadmap Repository
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-[2rem] overflow-hidden bg-[#F2EFE8] shadow-card aspect-[4/3]">
            <img
              src="/art/anime-desk.jpg"
              alt="Sunlit anime-style developer desk beside a tall arched window"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </header>

      {/* 4-Stage Curriculum */}
      <section className="space-y-6">
        <div className="eyebrow-label">// 4-Stage Curriculum</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ML_ROADMAP.map((stage) => (
            <div key={stage.id} className="bento-surface p-7 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-faint">{stage.phase}</span>
                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-medium uppercase tracking-wider ${
                      stage.status === 'Active'
                        ? 'bg-accent text-white'
                        : stage.status === 'Next'
                        ? 'bg-ink text-ivory'
                        : 'bg-stone/70 text-muted'
                    }`}
                  >
                    {stage.status}
                  </span>
                </div>
                <h2 className="font-bold text-2xl tracking-[-0.02em] text-ink">{stage.title}</h2>
                <p className="text-sm text-muted leading-relaxed">{stage.summary}</p>
                <div className="flex flex-wrap gap-2">
                  {stage.topics.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full bg-ivory rule-all text-[11px] font-medium text-ink"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-4 rule-t">
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="text-faint">{stage.artifacts[0]}</span>
                  <span className="text-ink font-semibold">{stage.progress}%</span>
                </div>
                <div className="h-2 rounded-full bg-stone/60 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-accent"
                    style={{ width: `${stage.progress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Repo Tree + Big-O Comparator */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <div className="lg:col-span-5 bento-surface overflow-hidden">
          <div className="px-6 py-4 rule-b bg-stone/35 flex items-center justify-between">
            <span className="font-mono text-xs font-medium flex items-center gap-2 text-ink">
              <GitBranch className="w-3.5 h-3.5 text-accent" />
              zero-to-ml-engineer / tree
            </span>
            <span className="font-mono text-[10px] text-faint">main</span>
          </div>
          <div className="divide-y divide-[var(--border-rule)]">
            {REPO_FOLDERS.map((f) => (
              <div key={f.name} className="px-6 py-4 flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <Folder className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                  <div>
                    <div className="font-mono text-xs font-semibold text-ink">{f.name}</div>
                    <div className="text-xs text-muted mt-0.5">{f.note}</div>
                  </div>
                </div>
                <span className="font-mono text-[10px] text-faint shrink-0">{f.kind}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <BigOPlayground />
        </div>
      </section>

      {/* Live GitHub Repos */}
      <section className="space-y-6 pt-8 rule-t">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="eyebrow-label">// Live GitHub Feed</div>
            <h2 className="font-extrabold text-3xl sm:text-4xl tracking-[-0.03em]">
              Public repositories.
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface rule-all font-mono text-xs text-muted">
            <RefreshCw
              className={`w-3.5 h-3.5 text-accent ${gh.status === 'loading' ? 'animate-spin' : ''}`}
            />
            {gh.status === 'live'
              ? 'Live GitHub Data'
              : gh.status === 'loading'
              ? 'Connecting…'
              : 'Offline Snapshot'}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {gh.repos.map((repo) => (
            <a
              key={repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="group bento-surface p-6 hover:-translate-y-0.5 hover:border-accent/40 transition-all flex flex-col justify-between gap-5"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-semibold text-ink group-hover:text-accent transition-colors break-all">
                    {repo.name}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-faint group-hover:text-accent shrink-0" />
                </div>
                <p className="text-sm text-muted leading-relaxed">
                  {repo.description || 'Source code and documentation published on GitHub.'}
                </p>
              </div>
              <div className="flex items-center justify-between font-mono text-[11px] text-faint pt-3 rule-t">
                <span>{repo.language || 'Code'}</span>
                <span>
                  Updated{' '}
                  {new Date(repo.updated_at).toLocaleDateString('en-US', {
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
