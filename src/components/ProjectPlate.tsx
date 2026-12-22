import { ProjectItem } from '../data/projects';

/* Distinct art-directed compositions per project — no repetitive identical cards! */
export function ProjectPlate({ project, className = '' }: { project: ProjectItem; className?: string }) {
  const paletteBg: Record<string, string> = {
    penmind: 'bg-gradient-to-br from-[#ECEFF9] via-[#F7F5F0] to-[#E4E7F5] dark:from-[#232B3D] dark:via-[#1C2432] dark:to-[#273147]',
    cssage: 'bg-gradient-to-br from-[#E9F0EA] via-[#F4F6F3] to-[#DCE6DD] dark:from-[#1E2B26] dark:via-[#1A2422] dark:to-[#22322B]',
    'student-management-system': 'bg-gradient-to-br from-[#202A3A] to-[#2C394F]',
    tickettrack: 'bg-gradient-to-br from-[#F4ECE2] via-[#F7F3EC] to-[#EBDDC9] dark:from-[#2F2821] dark:via-[#24201C] dark:to-[#352C23]',
    'zero-to-ml-engineer': 'bg-gradient-to-br from-[#ECEFF9] via-[#F3F1EC] to-[#E7EDE7] dark:from-[#202736] dark:via-[#1C222D] dark:to-[#212C27]',
    'mobile-web-apps': 'bg-gradient-to-br from-[#EAEFF2] via-[#F7F5F0] to-[#E6EBE5] dark:from-[#1E2832] dark:via-[#1B222C] dark:to-[#202B27]',
  };

  const isDarkPlate = project.slug === 'student-management-system';

  return (
    <div
      className={`relative overflow-hidden rounded-2xl flex flex-col justify-between p-6 select-none ${paletteBg[project.slug] || 'bg-stone'} ${className}`}
    >
      {/* Subtle geometric accent rings */}
      <div
        className="absolute -right-12 -top-12 w-44 h-44 rounded-full opacity-[0.14] pointer-events-none"
        style={{ backgroundColor: project.accentColor }}
      />

      {/* Top Metadata */}
      <div
        className={`flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] relative z-10 ${
          isDarkPlate ? 'text-white/60' : 'text-muted'
        }`}
      >
        <span>{project.index} / {project.category}</span>
        <span>{project.year}</span>
      </div>

      {/* Custom Centerpiece Composition */}
      <div className="my-5 flex-1 flex items-center justify-center relative z-10">
        {project.slug === 'penmind' && (
          <div className="w-full max-w-[300px] bg-surface rounded-2xl rule-all p-4 shadow-card space-y-2.5">
            <div className="flex items-center justify-between text-[10px] font-mono text-faint pb-2 rule-b">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-accent" />
                Word Add-in · Diff
              </span>
              <span className="text-accent font-medium">Ollama</span>
            </div>
            <p className="text-[13px] leading-relaxed text-ink font-medium">
              <span className="bg-diffDel text-[var(--diff-del-ink)] line-through px-1 rounded">
                make shorter
              </span>{' '}
              <span className="bg-diffAdd text-ok px-1 rounded">
                tighten prose
              </span>{' '}
              inside Microsoft Word without leaving your draft.
            </p>
            <div className="flex items-center justify-end gap-1.5 pt-1">
              <span className="px-2.5 py-0.5 rounded-full rule-all text-[10px] font-medium text-muted">
                Reject
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-ink text-ivory text-[10px] font-semibold">
                Accept
              </span>
            </div>
          </div>
        )}

        {project.slug === 'cssage' && (
          <div className="w-full max-w-[420px] rounded-xl overflow-hidden shadow-lift border border-[#202A3A]/15 bg-[#0C1929] transition-transform duration-300 group-hover:-translate-y-1">
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0A1421] border-b border-white/10">
              <span className="w-2 h-2 rounded-full bg-[#E06C65]" />
              <span className="w-2 h-2 rounded-full bg-[#E5C07B]" />
              <span className="w-2 h-2 rounded-full bg-[#98C379]" />
              <span className="ml-2 font-mono text-[9px] text-white/45 truncate">
                cssage · adaptive cockpit
              </span>
            </div>
            <img
              src="/art/cssage-dashboard.jpg"
              alt="CSSage Adaptive Learning Cockpit Dashboard"
              className="w-full h-auto block object-contain bg-[#0C1929]"
            />
          </div>
        )}

        {project.slug === 'student-management-system' && (
          <div className="w-full max-w-[300px] rounded-xl bg-[#111722] border border-white/10 p-4 font-mono text-[11px] leading-relaxed shadow-lift">
            <div className="flex items-center gap-1.5 mb-2.5">
              <span className="w-2 h-2 rounded-full bg-[#D9A978]" />
              <span className="w-2 h-2 rounded-full bg-[#A5B9A5]" />
              <span className="w-2 h-2 rounded-full bg-[#6479D8]" />
              <span className="text-[10px] text-white/40 ml-1">main.py</span>
            </div>
            <div className="text-white/55">$ python main.py --stats</div>
            <div className="text-[#A5B9A5] mt-1">2026-04  Hina     3.92 [A]</div>
            <div className="text-[#A5B9A5]">2026-01  Ayesha   3.84 [A]</div>
            <div className="text-[#E69A92]">2026-03  Usman    1.85 [F]</div>
          </div>
        )}

        {project.slug === 'tickettrack' && (
          <div className="w-full max-w-[420px] rounded-xl overflow-hidden shadow-lift border border-[#202A3A]/15 bg-[#1B3A4B] transition-transform duration-300 group-hover:-translate-y-1">
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#152F3D] border-b border-white/10">
              <span className="w-2 h-2 rounded-full bg-[#E06C65]" />
              <span className="w-2 h-2 rounded-full bg-[#E5C07B]" />
              <span className="w-2 h-2 rounded-full bg-[#98C379]" />
              <span className="ml-2 font-mono text-[9px] text-white/55 truncate">
                tickettrack · railway booking
              </span>
            </div>
            <img
              src="/art/tickettrack-home.jpg"
              alt="TicketTrack Full-Stack Railway Booking Homepage"
              className="w-full h-auto block object-contain bg-[#1B3A4B]"
            />
          </div>
        )}

        {project.slug === 'zero-to-ml-engineer' && (
          <div className="w-full max-w-[290px] bg-surface rounded-2xl rule-all p-4 shadow-card space-y-3">
            {[
              { label: 'Foundations', pct: '68%', color: '#6479D8' },
              { label: 'Machine Learning', pct: '15%', color: '#A5B9A5' },
              { label: 'Deep Learning', pct: '—', color: '#D9A978' },
            ].map((bar) => (
              <div key={bar.label} className="space-y-1">
                <div className="flex justify-between text-xs font-medium text-ink">
                  <span>{bar.label}</span>
                  <span className="font-mono text-[10px] text-faint">{bar.pct}</span>
                </div>
                <div className="h-2 rounded-full bg-stone/70 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: bar.pct === '—' ? '4%' : bar.pct,
                      backgroundColor: bar.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {project.slug === 'mobile-web-apps' && (
          <div className="flex items-end gap-3">
            <div className="w-28 h-36 bg-surface rounded-2xl rule-all p-3 flex flex-col justify-between shadow-card">
              <div className="font-mono text-[9px] text-faint uppercase">Expense</div>
              <div className="flex items-end gap-1.5 h-16">
                {[42, 84, 38, 66].map((h, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-t-md ${i === 1 ? 'bg-accent' : 'bg-ink/85'}`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
            <div className="w-28 h-28 bg-ink text-ivory rounded-2xl p-3 flex flex-col justify-between shadow-card">
              <div className="font-mono text-[9px] text-ivory/60 uppercase">Fitness</div>
              <div className="font-extrabold text-3xl tracking-tight leading-none">5/7</div>
              <div className="font-mono text-[9px] text-sage">APK Ready</div>
            </div>
          </div>
        )}
      </div>

      {/* Subtle Bottom Label */}
      <div className="flex items-center justify-between gap-2 relative z-10">
        <span
          className={`text-xs font-mono ${isDarkPlate ? 'text-white/70' : 'text-muted'}`}
        >
          {project.language}
        </span>
        <span
          className="w-2.5 h-2.5 rounded-full"
          style={{ backgroundColor: project.accentColor }}
        />
      </div>
    </div>
  );
}
