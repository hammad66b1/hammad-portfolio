import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  CheckCircle2,
  Lock,
  ScanText,
  ShieldCheck,
  Terminal,
  TrainFront,
  Wallet,
} from 'lucide-react';
import { INITIAL_STUDENTS, ML_ROADMAP } from '../data/lab';
import { PenmindDiffLab } from './PenmindDiffLab';

/* ---------------- CSSAGE INTERACTIVE LAB ---------------- */
export function CSSageLab() {
  const [tab, setTab] = useState<'ocr' | 'security' | 'rubric'>('ocr');
  const [activeLayer, setActiveLayer] = useState(0);

  const securityLayers = [
    { name: 'Password Hashing', detail: 'bcryptjs salted hashes stored in MongoDB — plain-text credentials are never persisted.' },
    { name: 'HttpOnly JWT Cookies', detail: 'Signed session tokens delivered via HttpOnly, SameSite cookies to mitigate XSS theft.' },
    { name: 'Google OAuth 2.0', detail: 'Verified Google identity sign-in integrated seamlessly alongside local email/password auth.' },
    { name: 'RBAC & Ownership', detail: 'Server-side middleware enforces admin role checks and strict per-user document ownership.' },
    { name: 'Session Revocation', detail: 'Password updates, suspension, or admin actions can revoke active user sessions immediately.' },
    { name: 'Rate Limiting', detail: 'Auth and AI generation endpoints are throttled to protect inference load and stop abuse.' },
    { name: 'Redacted Audit Logs', detail: 'Sensitive admin actions are recorded in audit trails with secret fields redacted.' },
  ];

  return (
    <div className="bento-surface overflow-hidden">
      <div className="px-5 sm:px-6 py-4 rule-b bg-stone/35 flex flex-wrap items-center justify-between gap-3">
        <span className="font-semibold text-sm text-ink">
          CSSage Workspace Simulation
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'ocr', label: 'OCR → Notes', icon: <ScanText className="w-3.5 h-3.5" /> },
            { id: 'security', label: '7-Layer Security', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
            { id: 'rubric', label: 'Answer Lab', icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id as 'ocr' | 'security' | 'rubric')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all ${
                tab === t.id
                  ? 'bg-ink text-ivory'
                  : 'bg-surface rule-all text-muted hover:text-ink'
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6">
        {tab === 'ocr' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl rule-all p-5 bg-ivory">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint mb-2.5">
                01 · Source Input (Tesseract.js OCR)
              </div>
              <p className="font-mono text-xs text-muted leading-relaxed">
                “scanned_page_04.jpg → Pakistan’s energy transition depends on grid
                modernization, circular debt reform, and distributed solar capacity across
                industrial corridors…”
              </p>
            </div>
            <div className="rounded-2xl p-5 bg-sageSoft">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ok mb-2.5">
                02 · Structured CSS Study Outline
              </div>
              <ul className="space-y-2 text-sm text-ink">
                <li><strong>Thesis:</strong> Structural reform must accompany capacity expansion.</li>
                <li><strong>Key Drivers:</strong> Grid reliability, circular debt, solar adoption.</li>
                <li><strong>Exam Angle:</strong> Pair with Pakistan Affairs & Economics data points.</li>
              </ul>
            </div>
          </div>
        )}

        {tab === 'security' && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <div className="md:col-span-5 space-y-1.5">
              {securityLayers.map((layer, idx) => (
                <button
                  key={layer.name}
                  onClick={() => setActiveLayer(idx)}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-left flex items-center justify-between text-xs font-medium transition-all ${
                    activeLayer === idx
                      ? 'bg-ink text-ivory'
                      : 'bg-ivory rule-all hover:border-accent/40 text-ink'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Lock className={`w-3.5 h-3.5 ${activeLayer === idx ? 'text-accent' : 'text-faint'}`} />
                    {layer.name}
                  </span>
                  <span className="font-mono text-[10px] opacity-65">0{idx + 1}</span>
                </button>
              ))}
            </div>
            <div className="md:col-span-7 rounded-2xl rule-all bg-ivory p-6 flex flex-col justify-center">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-ok mb-2">
                Control Layer 0{activeLayer + 1} · Server-Enforced
              </div>
              <h4 className="font-bold text-2xl tracking-[-0.02em] text-ink mb-2">
                {securityLayers[activeLayer].name}
              </h4>
              <p className="text-sm text-muted leading-relaxed">
                {securityLayers[activeLayer].detail}
              </p>
            </div>
          </div>
        )}

        {tab === 'rubric' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Structure', score: '8.5 / 10' },
                { label: 'Argumentation', score: '8.0 / 10' },
                { label: 'Evidence', score: '6.5 / 10' },
                { label: 'Expression', score: '8.5 / 10' },
              ].map((m) => (
                <div key={m.label} className="rounded-2xl rule-all p-4 bg-ivory">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-faint">
                    {m.label}
                  </div>
                  <div className="font-extrabold text-xl mt-1 text-ink">{m.score}</div>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted">
              Sample Answer Lab evaluation rubric — returns strengths, missing evidence,
              and examiner-style improvement tips per submitted response.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- STUDENT MANAGEMENT SYSTEM CLI ---------------- */
export function StudentCliEmulator() {
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState<{ text: string; tone?: 'ok' | 'err' | 'muted' | 'head' }[]>([
    { text: 'StudentManagementSystem v1.0 (Python OOP Simulation)', tone: 'head' },
    { text: 'Loaded 5 valid records from students.csv · Type "help" for commands.', tone: 'muted' },
  ]);

  const gradeOf = (cgpa: number) =>
    cgpa >= 3.7 ? 'A' : cgpa >= 3.3 ? 'B+' : cgpa >= 2.7 ? 'B' : cgpa >= 2.0 ? 'C' : 'F';

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    const parts = cmd.split(/\s+/);
    const op = parts[0].toLowerCase();
    const out: typeof logs = [{ text: `$ ${cmd}`, tone: 'head' }];

    if (op === 'help') {
      out.push(
        { text: '  list                       Show all students (pass=sage, fail=coral)', tone: 'muted' },
        { text: '  top                        Show highest CGPA student', tone: 'muted' },
        { text: '  failing                    List students with CGPA < 2.0', tone: 'muted' },
        { text: '  stats                      Average CGPA & pass rate', tone: 'muted' },
        { text: '  find <roll>                Find student e.g. find 2026-04', tone: 'muted' },
        { text: '  add <roll> <name> <cgpa>   Add record (validates CGPA 0–4)', tone: 'muted' },
        { text: '  clear                      Clear console', tone: 'muted' }
      );
    } else if (op === 'list') {
      students.forEach((s) =>
        out.push({
          text: `  ${s.roll}  ${s.name.padEnd(18)}  CGPA: ${s.cgpa.toFixed(2)}  [${gradeOf(s.cgpa)}]`,
          tone: s.cgpa >= 2.0 ? 'ok' : 'err',
        })
      );
    } else if (op === 'top') {
      const top = [...students].sort((a, b) => b.cgpa - a.cgpa)[0];
      out.push({ text: `  ★ Top: ${top.name} (${top.roll}) — CGPA ${top.cgpa.toFixed(2)} [${gradeOf(top.cgpa)}]`, tone: 'ok' });
    } else if (op === 'failing') {
      const fails = students.filter((s) => s.cgpa < 2.0);
      if (!fails.length) out.push({ text: '  No failing students.', tone: 'ok' });
      fails.forEach((s) => out.push({ text: `  ! ${s.roll}  ${s.name}  CGPA: ${s.cgpa.toFixed(2)} [F]`, tone: 'err' }));
    } else if (op === 'stats') {
      const avg = students.reduce((a, b) => a + b.cgpa, 0) / students.length;
      const passRate = (students.filter((s) => s.cgpa >= 2.0).length / students.length) * 100;
      out.push({ text: `  Total: ${students.length} · Avg CGPA: ${avg.toFixed(2)} · Pass Rate: ${passRate.toFixed(1)}%`, tone: 'ok' });
    } else if (op === 'find') {
      const s = students.find((x) => x.roll === parts[1]);
      out.push(
        s
          ? { text: `  Found: ${s.roll} — ${s.name} (CGPA ${s.cgpa.toFixed(2)})`, tone: s.cgpa >= 2.0 ? 'ok' : 'err' }
          : { text: `  NotFound: No student with roll "${parts[1] ?? ''}"`, tone: 'err' }
      );
    } else if (op === 'add') {
      const roll = parts[1];
      const cgpa = Number(parts[parts.length - 1]);
      const name = parts.slice(2, -1).join(' ');
      if (!roll || !name || Number.isNaN(cgpa)) {
        out.push({ text: '  ValidationError: Usage -> add <roll> <full name> <cgpa>', tone: 'err' });
      } else if (cgpa < 0 || cgpa > 4) {
        out.push({ text: `  ValidationError: CGPA ${cgpa} out of valid range (0.0 – 4.0).`, tone: 'err' });
      } else if (students.some((s) => s.roll === roll)) {
        out.push({ text: `  ValidationError: Duplicate roll number "${roll}".`, tone: 'err' });
      } else {
        setStudents((prev) => [...prev, { roll, name, cgpa }]);
        out.push({ text: `  Saved ${name} (${roll}) → students.csv`, tone: 'ok' });
      }
    } else if (op === 'clear') {
      setLogs([]);
      setInput('');
      return;
    } else {
      out.push({ text: `  Unknown command "${op}". Try "help", "list", "stats", or "top".`, tone: 'err' });
    }

    setLogs((prev) => [...prev, ...out].slice(-18));
    setInput('');
  };

  return (
    <div className="bg-[#18202D] text-[#F2F0EA] rounded-3xl overflow-hidden font-mono text-xs shadow-card border border-white/10">
      <div className="px-5 py-3.5 bg-[#202A3A] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-2 text-[11px]">
          <Terminal className="w-3.5 h-3.5 text-[#8597E8]" />
          python main.py — Interactive Preview
        </span>
        <div className="flex flex-wrap gap-1.5">
          {['list', 'top', 'failing', 'stats'].map((c) => (
            <button
              key={c}
              onClick={() => runCommand(c)}
              className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-[#6479D8] text-[10px] transition-colors"
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 h-64 overflow-y-auto space-y-1.5 leading-relaxed">
        {logs.map((l, i) => (
          <div
            key={i}
            className={
              l.tone === 'ok'
                ? 'text-[#A5B9A5]'
                : l.tone === 'err'
                ? 'text-[#E9A098]'
                : l.tone === 'head'
                ? 'text-white font-medium'
                : 'text-white/55'
            }
          >
            {l.text}
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(input);
        }}
        className="flex items-center gap-2 px-5 py-3 border-t border-white/10 bg-[#141A24]"
      >
        <span className="text-[#8597E8]">$</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Try: list, stats, find 2026-04, add 2026-09 Ali Khan 3.6"
          className="w-full bg-transparent outline-none text-white placeholder:text-white/35"
        />
      </form>
    </div>
  );
}

/* ---------------- TICKETTRACK SEAT RESERVATION ---------------- */
export function TicketTrackSeats() {
  const occupied = new Set(['A2', 'B1', 'C3', 'D2']);
  const [selected, setSelected] = useState<string[]>(['B2']);
  const rows = ['A', 'B', 'C', 'D', 'E'];
  const fare = 2400;

  const toggle = (seat: string) => {
    if (occupied.has(seat)) return;
    setSelected((prev) =>
      prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat]
    );
  };

  return (
    <div className="bento-surface overflow-hidden">
      <div className="px-6 py-4 rule-b bg-stone/35 flex flex-wrap items-center justify-between gap-2">
        <span className="font-semibold text-sm flex items-center gap-2 text-ink">
          <TrainFront className="w-4 h-4 text-accent" />
          TicketTrack Seat Allocator
        </span>
        <span className="font-mono text-[11px] text-faint">Lahore Jn → Karachi Cantt</span>
      </div>
      <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-7 grid grid-cols-4 gap-2.5 max-w-sm">
          {rows.map((r) =>
            [1, 2, 3, 4].map((num) => {
              const id = `${r}${num}`;
              const isOcc = occupied.has(id);
              const isSel = selected.includes(id);
              return (
                <button
                  key={id}
                  onClick={() => toggle(id)}
                  disabled={isOcc}
                  className={`h-11 rounded-xl font-mono text-xs transition-all ${
                    isOcc
                      ? 'bg-stone/70 text-faint line-through cursor-not-allowed'
                      : isSel
                      ? 'bg-ink text-ivory font-semibold shadow-soft'
                      : 'bg-ivory hover:bg-accentSoft rule-all text-ink'
                  }`}
                >
                  {id}
                </button>
              );
            })
          )}
        </div>
        <div className="md:col-span-5 rounded-2xl rule-all bg-ivory p-5 space-y-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-faint">
            Booking Summary
          </div>
          <div className="text-sm text-ink">
            Selected:{' '}
            <span className="font-mono font-semibold text-accent">
              {selected.length ? selected.join(', ') : 'None'}
            </span>
          </div>
          <div className="font-extrabold text-3xl tracking-[-0.03em] text-ink">
            PKR {(selected.length * fare).toLocaleString()}
          </div>
          <div className="flex items-center gap-4 pt-3 rule-t font-mono text-[10px] text-muted">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-ivory rule-all inline-block" /> Free
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-ink inline-block" /> Selected
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-stone inline-block" /> Booked
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- EXPENSE & FITNESS MINI PREVIEW ---------------- */
export function AppsPreview() {
  const expenses = [
    { label: 'Groceries', value: 42, color: '#202A3A' },
    { label: 'Transit', value: 18, color: '#6479D8' },
    { label: 'Books & Courses', value: 25, color: '#A5B9A5' },
    { label: 'Coffee', value: 15, color: '#D9A978' },
  ];
  const days = [
    { d: 'M', done: true },
    { d: 'T', done: true },
    { d: 'W', done: false },
    { d: 'T', done: true },
    { d: 'F', done: true },
    { d: 'S', done: true },
    { d: 'S', done: false },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="bento-surface p-6 space-y-5">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-sm flex items-center gap-2">
            <Wallet className="w-4 h-4 text-accent" /> Expense Visualizer
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-stone/60 font-mono text-[10px] text-muted">
            APK
          </span>
        </div>
        <div className="space-y-3">
          {expenses.map((e) => (
            <div key={e.label} className="space-y-1.5">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-muted">{e.label}</span>
                <span className="font-mono">{e.value}%</span>
              </div>
              <div className="h-2 rounded-full bg-stone/60 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${e.value}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: e.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bento-surface p-6 flex flex-col justify-between gap-5">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-sm flex items-center gap-2">
            <Activity className="w-4 h-4 text-ok" /> Fitness Streak
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-sageSoft font-mono text-[10px] text-ok">
            APK
          </span>
        </div>
        <div className="grid grid-cols-7 gap-2">
          {days.map((day, idx) => (
            <div key={idx} className="flex flex-col items-center gap-1.5">
              <div
                className={`w-full aspect-square rounded-xl flex items-center justify-center font-mono text-xs font-semibold ${
                  day.done ? 'bg-sage text-[#202A3A]' : 'bg-ivory rule-all text-faint'
                }`}
              >
                {day.done ? '✓' : '·'}
              </div>
              <span className="font-mono text-[10px] text-faint">{day.d}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted">
          5 / 7 sessions logged — packaged as standalone responsive Android APKs.
        </p>
      </div>
    </div>
  );
}

/* ---------------- ML ROADMAP MINI ---------------- */
export function MlRoadmapMini() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {ML_ROADMAP.map((stage) => (
        <div key={stage.id} className="bento-surface p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-[10px] text-faint">{stage.phase}</span>
              <span
                className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] ${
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
            <h4 className="font-bold text-sm leading-snug">{stage.title}</h4>
          </div>
          <div className="space-y-1.5">
            <div className="h-1.5 rounded-full bg-stone/70 overflow-hidden">
              <div className="h-full rounded-full bg-accent" style={{ width: `${stage.progress}%` }} />
            </div>
            <div className="font-mono text-[10px] text-faint">{stage.progress}% milestone</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function InteractiveWidget({ type }: { type: string }) {
  switch (type) {
    case 'penmind-diff':
      return <PenmindDiffLab />;
    case 'cssage-lab':
      return <CSSageLab />;
    case 'sms-cli':
      return <StudentCliEmulator />;
    case 'tickettrack-seats':
      return <TicketTrackSeats />;
    case 'ml-roadmap':
      return <MlRoadmapMini />;
    case 'apps-preview':
      return <AppsPreview />;
    default:
      return null;
  }
}
