import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Copy,
  Cpu,
  FileDown,
  Github,
  Layers,
  Linkedin,
  Search,
  Shield,
  Terminal,
  X,
} from 'lucide-react';
import { IDENTITY, PROJECTS, ProjectItem } from '../data/portfolio';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onInspectProject: (project: ProjectItem) => void;
}

interface ActionItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onInspectProject,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const jumpTo = (hash: string) => {
    onClose();
    const el = document.querySelector(hash);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const actions: ActionItem[] = useMemo(() => {
    const navActions: ActionItem[] = [
      {
        id: 'nav-arsenal',
        group: 'Navigation',
        label: 'Go to Flagship Engineering Arsenal',
        hint: '#arsenal',
        icon: <Layers className="h-4 w-4 text-[#FF6A1A]" />,
        run: () => jumpTo('#arsenal'),
      },
      {
        id: 'nav-terminal',
        group: 'Navigation',
        label: 'Open Interactive Ronin CLI Terminal',
        hint: '#terminal',
        icon: <Terminal className="h-4 w-4 text-[#FF6A1A]" />,
        run: () => jumpTo('#terminal'),
      },
      {
        id: 'nav-capabilities',
        group: 'Navigation',
        label: 'View Systems Capability Matrix & Live GitHub',
        hint: '#capabilities',
        icon: <Cpu className="h-4 w-4 text-[#FF6A1A]" />,
        run: () => jumpTo('#capabilities'),
      },
      {
        id: 'nav-chronicle',
        group: 'Navigation',
        label: 'View Experience Chronicle & Academic Record',
        hint: '#chronicle',
        icon: <Shield className="h-4 w-4 text-[#F5A623]" />,
        run: () => jumpTo('#chronicle'),
      },
      {
        id: 'act-resume',
        group: 'Quick Actions',
        label: 'Download Resume (PDF)',
        hint: 'resume.pdf',
        icon: <FileDown className="h-4 w-4 text-emerald-400" />,
        run: () => {
          window.open(IDENTITY.resumeUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-email',
        group: 'Quick Actions',
        label: `Copy Email (${IDENTITY.email})`,
        hint: 'Clipboard',
        icon: <Copy className="h-4 w-4 text-[#F5A623]" />,
        run: () => {
          navigator.clipboard?.writeText(IDENTITY.email).catch(() => {});
          onClose();
        },
      },
      {
        id: 'ext-github',
        group: 'External Profiles',
        label: 'Open GitHub (@SmitroniX)',
        hint: 'github.com',
        icon: <Github className="h-4 w-4 text-slate-200" />,
        run: () => {
          window.open(IDENTITY.socials.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'ext-linkedin',
        group: 'External Profiles',
        label: 'Open LinkedIn (Asmit Jogdand)',
        hint: 'linkedin.com',
        icon: <Linkedin className="h-4 w-4 text-sky-400" />,
        run: () => {
          window.open(IDENTITY.socials.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'ext-htb',
        group: 'External Profiles',
        label: 'Open Hack The Box Squad — sudo Unknown (#331386)',
        hint: 'hackthebox.com',
        icon: <ArrowUpRight className="h-4 w-4 text-lime-400" />,
        run: () => {
          window.open(IDENTITY.socials.hackthebox, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    const projectActions: ActionItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Architecture Inspector',
      label: `Inspect Blueprint: ${p.title}`,
      hint: p.metric,
      icon: (
        <span className="flex h-4 w-4 items-center justify-center font-jp text-xs font-bold text-[#FF6A1A]">
          {p.jpMark}
        </span>
      ),
      run: () => {
        onClose();
        onInspectProject(p);
      },
    }));

    return [...navActions, ...projectActions];
  }, [onClose, onInspectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, activeIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command Palette"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl overflow-hidden rounded-xl border border-white/15 bg-[#0C1018] shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <Search className="h-4 w-4 text-[#FF6A1A]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, blueprints, sections, or actions..."
            aria-label="Search commands"
            className="w-full bg-transparent font-mono text-xs text-white placeholder-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded border border-white/10 p-1 text-slate-400 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div role="status" className="py-8 text-center font-mono text-xs text-slate-500">
              No matching commands or project blueprints for "{query}".
            </div>
          ) : (
            <ul role="listbox" aria-label="Available commands" className="space-y-1">
              {filtered.map((item, idx) => {
                const selected = idx === activeIndex;
                return (
                  <li key={item.id} role="option" aria-selected={selected}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.run}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                        selected
                          ? 'bg-[#FF4500]/18 text-white border border-[#FF4500]/45'
                          : 'text-slate-300 border border-transparent hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="shrink-0">{item.icon}</span>
                        <div className="truncate">
                          <span className="block font-sans text-xs font-medium">{item.label}</span>
                          <span className="block font-mono text-[10px] text-slate-500">
                            {item.group}
                          </span>
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] text-slate-400">
                        {item.hint}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 bg-[#080B10] px-4 py-2 font-mono text-[10px] text-slate-500">
          <span>↑↓ Navigate · ↵ Execute · ESC Close</span>
          <span className="text-[#FF6A1A]">侍 RONIN OS</span>
        </div>
      </div>
    </div>
  );
};
