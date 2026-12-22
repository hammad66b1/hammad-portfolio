import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Copy,
  FileBadge2,
  FileText,
  FlaskConical,
  FolderKanban,
  Github,
  Home,
  Linkedin,
  Mail,
  Moon,
  Search,
  Sun,
  User,
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { PROFILE } from '../data/profile';
import { useToast } from './ToastContext';

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  action: () => void;
}

export function CommandPalette({
  open,
  onClose,
  dark,
  toggleTheme,
}: {
  open: boolean;
  onClose: () => void;
  dark: boolean;
  toggleTheme: () => void;
}) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const toast = useToast();

  const items = useMemo<CommandItem[]>(() => {
    const go = (path: string) => () => {
      navigate(path);
      onClose();
    };
    return [
      { id: 'home', group: 'Pages', label: 'Home', hint: '/', icon: <Home className="w-4 h-4" />, action: go('/') },
      { id: 'about', group: 'Pages', label: 'About & Skills', hint: '/about', icon: <User className="w-4 h-4" />, action: go('/about') },
      { id: 'work', group: 'Pages', label: 'Projects Archive', hint: '/work', icon: <FolderKanban className="w-4 h-4" />, action: go('/work') },
      { id: 'resume', group: 'Pages', label: 'Resume / CV', hint: '/resume', icon: <FileBadge2 className="w-4 h-4" />, action: go('/resume') },
      { id: 'lab', group: 'Pages', label: 'ML Lab & Learning Log', hint: '/lab', icon: <FlaskConical className="w-4 h-4" />, action: go('/lab') },
      { id: 'contact', group: 'Pages', label: 'Contact', hint: '/contact', icon: <Mail className="w-4 h-4" />, action: go('/contact') },
      ...PROJECTS.map((p) => ({
        id: `proj-${p.slug}`,
        group: 'Case Studies',
        label: p.title,
        hint: p.category,
        icon: <FileText className="w-4 h-4" />,
        action: go(`/work/${p.slug}`),
      })),
      {
        id: 'copy-email',
        group: 'Actions',
        label: 'Copy Email Address',
        hint: PROFILE.email,
        icon: <Copy className="w-4 h-4" />,
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          toast.show('Email copied to clipboard');
          onClose();
        },
      },
      {
        id: 'toggle-theme',
        group: 'Actions',
        label: dark ? 'Switch to Warm Ivory Mode' : 'Switch to Ink Navy Mode',
        hint: 'Theme',
        icon: dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />,
        action: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: 'github',
        group: 'External',
        label: 'Open GitHub Profile',
        hint: '@hammad66b1',
        icon: <Github className="w-4 h-4" />,
        action: () => {
          window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'linkedin',
        group: 'External',
        label: 'Open LinkedIn Profile',
        hint: 'Connect',
        icon: <Linkedin className="w-4 h-4" />,
        action: () => {
          window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];
  }, [navigate, onClose, dark, toggleTheme, toast]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q) ||
        i.hint.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActive(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActive((a) => (filtered.length ? (a + 1) % filtered.length : 0));
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActive((a) => (filtered.length ? (a - 1 + filtered.length) % filtered.length : 0));
      }
      if (e.key === 'Enter' && filtered[active]) {
        e.preventDefault();
        filtered[active].action();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, active, onClose]);

  const groups = Array.from(new Set(filtered.map((f) => f.group)));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-start justify-center pt-[12vh] px-4 bg-[#202A3A]/35 backdrop-blur-md no-print"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-surface rule-all rounded-3xl shadow-lift overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 rule-b">
              <Search className="w-4 h-4 text-accent shrink-0" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pages, projects, or actions..."
                className="w-full bg-transparent text-sm text-ink placeholder:text-faint outline-none font-sans"
              />
              <kbd className="font-mono text-[10px] px-2 py-0.5 rounded-md bg-stone/60 text-muted">
                ESC
              </kbd>
            </div>
            <div className="max-h-[58vh] overflow-y-auto p-2.5">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-muted">
                  No results found for “{query}”
                </div>
              ) : (
                groups.map((group) => (
                  <div key={group} className="mb-2 last:mb-0">
                    <div className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                      {group}
                    </div>
                    {filtered
                      .filter((f) => f.group === group)
                      .map((item) => {
                        const idx = filtered.indexOf(item);
                        const isActive = idx === active;
                        return (
                          <button
                            key={item.id}
                            onMouseEnter={() => setActive(idx)}
                            onClick={item.action}
                            className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors ${
                              isActive
                                ? 'bg-ink text-ivory'
                                : 'text-ink hover:bg-stone/50'
                            }`}
                          >
                            <span className="flex items-center gap-3 text-sm font-medium">
                              <span className={isActive ? 'text-accent' : 'text-muted'}>
                                {item.icon}
                              </span>
                              <span>{item.label}</span>
                            </span>
                            <span
                              className={`flex items-center gap-1 font-mono text-[11px] ${
                                isActive ? 'text-ivory/75' : 'text-faint'
                              }`}
                            >
                              {item.hint}
                              <ArrowUpRight className="w-3 h-3" />
                            </span>
                          </button>
                        );
                      })}
                  </div>
                ))
              )}
            </div>
            <div className="px-5 py-2.5 rule-t bg-stone/35 flex items-center justify-between font-mono text-[10px] text-faint">
              <span>↑↓ Navigate · ↵ Open</span>
              <span>Hammad Portfolio</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
