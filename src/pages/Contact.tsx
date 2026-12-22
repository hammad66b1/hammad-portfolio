import { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useToast } from '../components/ToastContext';

const TOPICS = [
  'Junior Developer Role',
  'Full-Stack / AI Project',
  'LLM Integration',
  'CS & Math Tutoring',
];

export function Contact() {
  const toast = useToast();
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [receipt, setReceipt] = useState<string | null>(null);

  const copy = (value: string, label: string) => {
    navigator.clipboard?.writeText(value);
    toast.show(`${label} copied`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refId = `MHS-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    setReceipt(refId);
    const subject = encodeURIComponent(`[${topic}] Inquiry from ${name || 'Portfolio Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\nRef: ${refId}\n\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    toast.show('Opening your email client with draft');
  };

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-16 space-y-12">
      {/* Memorable Hero Banner with Twilight Architectural Terrace */}
      <section className="relative rounded-[2rem] overflow-hidden min-h-[300px] sm:min-h-[340px] flex items-end shadow-card">
        <img
          src="/art/anime-contact.jpg"
          alt="Dreamy anime twilight terrace overlooking distant hills and sea"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#202A3A]/85 via-[#202A3A]/45 to-transparent" />
        <div className="relative z-10 p-8 sm:p-12 w-full flex flex-col md:flex-row md:items-end justify-between gap-6 text-white">
          <div className="space-y-3 max-w-2xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#DCE2F9]">
              // Contact
            </div>
            <h1 className="font-extrabold text-4xl sm:text-6xl tracking-[-0.04em] leading-[1.02]">
              Let’s create something <span className="text-[#B6C3F7]">together.</span>
            </h1>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              I’m open to junior software engineering roles, full-stack & local LLM collaborations,
              and thoughtful conversations.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <a
              href={`mailto:${PROFILE.email}`}
              className="px-4 py-2.5 rounded-full bg-white text-[#202A3A] text-xs font-semibold hover:bg-[#6479D8] hover:text-white transition-colors inline-flex items-center gap-2"
            >
              <Mail className="w-3.5 h-3.5" /> Email
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs font-medium hover:bg-white/25 transition-colors inline-flex items-center gap-2"
            >
              <Github className="w-3.5 h-3.5" /> GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs font-medium hover:bg-white/25 transition-colors inline-flex items-center gap-2"
            >
              <Linkedin className="w-3.5 h-3.5" /> LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Main Split Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Direct Info */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bento-surface divide-y divide-[var(--border-rule)] overflow-hidden">
            <div className="p-6 flex items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-full bg-accentSoft text-accent flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-faint">
                    Email
                  </div>
                  <div className="font-semibold text-sm text-ink mt-0.5 break-all">
                    {PROFILE.email}
                  </div>
                </div>
              </div>
              <button
                onClick={() => copy(PROFILE.email, 'Email')}
                className="w-9 h-9 rounded-full rule-all bg-ivory hover:bg-ink hover:text-ivory flex items-center justify-center transition-colors shrink-0"
                aria-label="Copy email"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="p-6 flex items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-full bg-sageSoft text-ok flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-faint">
                    Phone / WhatsApp
                  </div>
                  <div className="font-semibold text-sm text-ink mt-0.5">{PROFILE.phone}</div>
                </div>
              </div>
              <button
                onClick={() => copy(PROFILE.phone, 'Phone number')}
                className="w-9 h-9 rounded-full rule-all bg-ivory hover:bg-ink hover:text-ivory flex items-center justify-center transition-colors shrink-0"
                aria-label="Copy phone"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="rounded-3xl bg-amberSoft p-6 space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7D5731] dark:text-[#E2B88C] font-semibold">
              Availability · Lahore, PK (UTC+5)
            </div>
            <p className="text-sm text-ink leading-relaxed">
              Currently open to full-time junior engineering roles (on-site in Lahore or remote
              worldwide) as well as focused freelance builds.
            </p>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-accent pt-1"
            >
              Connect on LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Message Composer */}
        <div className="lg:col-span-7 bento-surface p-7 sm:p-9">
          {receipt ? (
            <div className="py-12 space-y-5 text-center">
              <CheckCircle2 className="w-11 h-11 text-ok mx-auto" />
              <div className="space-y-2">
                <div className="font-mono text-xs uppercase tracking-[0.14em] text-ok font-medium">
                  Draft Ready · Ref {receipt}
                </div>
                <h2 className="font-extrabold text-3xl tracking-[-0.03em]">Message prepared!</h2>
                <p className="text-sm text-muted max-w-md mx-auto leading-relaxed">
                  Your email client should have opened with your draft addressed to{' '}
                  <strong className="text-ink">{PROFILE.email}</strong>. You can also copy my email
                  directly using the button on the left.
                </p>
              </div>
              <button
                onClick={() => setReceipt(null)}
                className="px-6 py-2.5 rounded-full rule-all bg-ivory hover:bg-stone/70 text-xs font-semibold transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex items-center justify-between pb-4 rule-b">
                <h2 className="font-bold text-xl tracking-[-0.02em] text-ink">
                  Send a Message
                </h2>
                <span className="font-mono text-[10px] text-faint">DIRECT MAILTO</span>
              </div>

              <div className="space-y-2.5">
                <label className="text-xs font-semibold text-muted">Topic</label>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setTopic(t)}
                      className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                        topic === t
                          ? 'bg-ink text-ivory shadow-soft'
                          : 'bg-ivory rule-all text-muted hover:text-ink hover:border-accent/40'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted">Your Name</label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ayesha Khan"
                    className="w-full px-4 py-3 rounded-xl rule-all bg-ivory text-sm text-ink outline-none focus:border-accent focus:bg-surface transition-colors"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted">Your Email</label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full px-4 py-3 rounded-xl rule-all bg-ivory text-sm text-ink outline-none focus:border-accent focus:bg-surface transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-muted">Message</label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project scope, or timeline..."
                  className="w-full px-4 py-3 rounded-xl rule-all bg-ivory text-sm text-ink outline-none focus:border-accent focus:bg-surface transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-ink text-ivory hover:bg-accent text-sm font-semibold flex items-center justify-center gap-2 transition-colors shadow-soft"
              >
                <Send className="w-4 h-4" />
                Prepare Email Draft
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
