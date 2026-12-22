import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useLocalTime } from '../hooks/useLocalTime';
import { CommandPalette } from './CommandPalette';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/work', label: 'Projects' },
  { to: '/resume', label: 'Resume' },
  { to: '/lab', label: 'ML Lab' },
  { to: '/contact', label: 'Contact' },
];

export function Layout({
  children,
  dark,
  toggleTheme,
}: {
  children: React.ReactNode;
  dark: boolean;
  toggleTheme: () => void;
}) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const time = useLocalTime(PROFILE.timezone);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="min-h-screen bg-ivory text-ink flex flex-col relative font-sans">
      {/* Clean Airy Swiss Navigation */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 no-print ${
          scrolled
            ? 'bg-ivory/95 backdrop-blur-xl rule-b shadow-[0_6px_24px_-18px_rgba(32,42,58,0.22)]'
            : 'bg-ivory/85 backdrop-blur-md border-b border-transparent'
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
          {/* Left Minimal Geometric Brand Mark */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <svg
              viewBox="0 0 32 32"
              className="w-7 h-7 text-ink transition-transform duration-300 group-hover:rotate-45"
              fill="none"
            >
              <path
                d="M16 2 L19.2 12.8 L30 16 L19.2 19.2 L16 30 L12.8 19.2 L2 16 L12.8 12.8 Z"
                fill="currentColor"
              />
              <circle cx="16" cy="16" r="2.6" fill="#6479D8" />
            </svg>
            <span className="font-sans font-bold text-lg tracking-[-0.025em] text-ink">
              Hammad
            </span>
          </Link>

          {/* Center Clean Navigation */}
          <nav className="hidden lg:flex items-center gap-1.5 shrink-0">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative px-4 py-2 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-ink font-semibold'
                      : 'text-muted hover:text-ink'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="studio-nav-line"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute left-4 right-4 bottom-0.5 h-[2px] rounded-full bg-accent"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => setPaletteOpen(true)}
              aria-label="Quick search index"
              className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface rule-all hover:border-accent/40 text-xs font-medium text-muted hover:text-ink transition-all shadow-soft whitespace-nowrap"
            >
              <Search className="w-3.5 h-3.5 text-faint" />
              <span>Search</span>
              <span className="font-mono text-[10px] text-faint pl-1.5 border-l border-[var(--border-rule)]">
                Ctrl K
              </span>
            </button>

            {/* Refined Pill Theme Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              title={dark ? 'Switch to Warm Ivory' : 'Switch to Ink Navy'}
              className="relative w-14 h-8 rounded-full bg-ink text-ivory flex items-center px-1 transition-colors shrink-0 shadow-soft"
            >
              <motion.span
                layout
                transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                className={`w-6 h-6 rounded-full bg-surface text-ink flex items-center justify-center shadow-sm ${
                  dark ? 'ml-auto' : ''
                }`}
              >
                {dark ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              </motion.span>
            </button>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="lg:hidden w-10 h-10 rounded-full bg-surface rule-all text-ink flex items-center justify-center shrink-0"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden bg-surface rule-t shadow-card"
            >
              <nav className="px-6 py-5 flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `py-3 px-3 rounded-xl flex items-center justify-between text-[15px] font-medium transition-colors ${
                        isActive
                          ? 'bg-accentSoft text-accent font-semibold'
                          : 'text-ink hover:bg-stone/50'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-50" />
                  </NavLink>
                ))}
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    setPaletteOpen(true);
                  }}
                  className="mt-2 py-3 px-3 rounded-xl bg-stone/50 flex items-center gap-2 text-xs font-mono text-muted"
                >
                  <Search className="w-3.5 h-3.5" /> Quick Search (Ctrl K)
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Refined Coder-Style Footer */}
      <footer className="mt-24 rule-t bg-surface/80 coder-grid no-print">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <svg viewBox="0 0 32 32" className="w-6 h-6 text-ink" fill="none">
                <path
                  d="M16 2 L19.2 12.8 L30 16 L19.2 19.2 L16 30 L12.8 19.2 L2 16 L12.8 12.8 Z"
                  fill="currentColor"
                />
                <circle cx="16" cy="16" r="2.6" fill="#6479D8" />
              </svg>
              <span className="font-bold text-base tracking-[-0.02em]">
                {PROFILE.name}
              </span>
            </div>
            <p className="text-sm text-muted max-w-md leading-relaxed">
              Full-stack software developer based in Lahore building web platforms, scalable
              backend APIs, and intelligent AI-powered tools across the modern stack.
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface rule-all font-mono text-[11px] text-ink">
              <span className="w-2 h-2 rounded-full bg-[#4B7B59]" />
              <span>status: available · LHR {time || '--:--'} PKT</span>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              // routes
            </div>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="studio-link text-muted hover:text-ink font-mono text-xs"
                  >
                    <span className="text-faint">/</span>
                    {item.label.toLowerCase()}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              // endpoints
            </div>
            <div className="space-y-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center justify-between py-2.5 rule-b text-sm text-muted hover:text-ink transition-colors"
              >
                <span className="font-mono text-xs">{PROFILE.email}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between py-2.5 rule-b text-sm text-muted hover:text-ink transition-colors"
              >
                <span className="font-mono text-xs">github.com/{PROFILE.githubUsername}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between py-2.5 rule-b text-sm text-muted hover:text-ink transition-colors"
              >
                <span className="font-mono text-xs">linkedin.com/in/muhammad-hammad-shafique</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="rule-t bg-ivory/80">
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-faint">
            <span>~/hammad-portfolio · © {new Date().getFullYear()} {PROFILE.name}</span>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 font-medium text-muted hover:text-ink transition-colors"
            >
              $ scroll --top <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        dark={dark}
        toggleTheme={toggleTheme}
      />
    </div>
  );
}
