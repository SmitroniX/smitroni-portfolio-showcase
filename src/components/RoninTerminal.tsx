import React, { useRef, useState } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';
import { CAPABILITY_DOMAINS, EXPERIENCES, IDENTITY, PROJECTS, ProjectItem } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { katanaAudio } from '../utils/katanaAudio';

interface RoninTerminalProps {
  onInspectProject: (project: ProjectItem) => void;
}

interface TermLine {
  id: number;
  type: 'cmd' | 'out' | 'accent';
  text: string;
}

const QUICK_COMMANDS = ['neofetch', 'arsenal', 'htb', 'stack', 'chronicle', 'contact', 'help', 'clear'];

const INITIAL_LINES: TermLine[] = [
  { id: 1, type: 'accent', text: '侍 RONIN SHELL v2.6 — Asmit Jogdand (@SmitroniX) Systems Console' },
  { id: 2, type: 'out', text: 'Type "help" or click any command chip below. Try "inspect shadowlauncher" to open a blueprint.' },
];

export const RoninTerminal: React.FC<RoninTerminalProps> = ({ onInspectProject }) => {
  const [lines, setLines] = useState<TermLine[]>(INITIAL_LINES);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const nextId = useRef(10);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const pushLines = (entries: Omit<TermLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((e) => ({ ...e, id: nextId.current++ })),
    ]);
    window.setTimeout(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    }, 15);
  };

  const execute = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    katanaAudio.playClick();
    setCmdHistory((h) => [trimmed, ...h]);
    setHistIdx(-1);

    const [cmd, ...rest] = trimmed.split(/\s+/);
    const arg = rest.join(' ').toLowerCase();

    if (cmd.toLowerCase() === 'clear') {
      setLines(INITIAL_LINES);
      return;
    }

    const out: Omit<TermLine, 'id'>[] = [{ type: 'cmd', text: trimmed }];

    switch (cmd.toLowerCase()) {
      case 'help':
        out.push(
          { type: 'accent', text: 'Available commands:' },
          { type: 'out', text: '  neofetch / whoami   System & engineer specification summary' },
          { type: 'out', text: '  arsenal             List flagship projects & SLA metrics' },
          { type: 'out', text: '  inspect <id>        Open Architecture Blueprint modal (e.g. inspect novaplex)' },
          { type: 'out', text: '  htb                 Hack The Box sudo Unknown (#331386) security profile' },
          { type: 'out', text: '  stack               Core engineering capabilities & toolchains' },
          { type: 'out', text: '  chronicle           Work internships & RAIT academic record' },
          { type: 'out', text: '  resume              Open official PDF resume' },
          { type: 'out', text: '  contact             Email & verified social handles' },
          { type: 'out', text: '  clear               Reset terminal output' }
        );
        break;

      case 'whoami':
      case 'neofetch':
        out.push(
          { type: 'accent', text: `侍 ${IDENTITY.fullName} (@${IDENTITY.handle})` },
          { type: 'out', text: `  Role       : ${IDENTITY.role}` },
          { type: 'out', text: `  Education  : B.E. Computer Engineering @ RAIT, DY Patil Univ. (8.65 CGPA)` },
          { type: 'out', text: `  Security   : Founding Captain — HTB sudo Unknown (#331386)` },
          { type: 'out', text: `  Benchmarks : 138 FPS ARM64 GL4ES · <150ms p95 Redis · 99.9% Uptime` },
          { type: 'out', text: `  Status     : ${IDENTITY.availability} (${IDENTITY.location})` }
        );
        break;

      case 'arsenal':
      case 'projects':
        out.push({ type: 'accent', text: 'Flagship Engineering Arsenal (use "inspect <id>" for blueprint):' });
        PROJECTS.forEach((p) => {
          out.push({
            type: 'out',
            text: `  [${p.id.padEnd(14)}] ${p.title.padEnd(22)} — ${p.metric}`,
          });
        });
        break;

      case 'inspect':
      case 'open': {
        const match = PROJECTS.find(
          (p) => p.id.toLowerCase() === arg || p.title.toLowerCase().includes(arg)
        );
        if (!arg || !match) {
          out.push({
            type: 'out',
            text: `Usage: inspect <id>. Valid IDs: ${PROJECTS.map((p) => p.id).join(', ')}`,
          });
        } else {
          out.push({
            type: 'accent',
            text: `Opening System Architecture Blueprint for ${match.title}...`,
          });
          onInspectProject(match);
        }
        break;
      }

      case 'htb':
      case 'security':
        out.push(
          { type: 'accent', text: '守 Hack The Box Syndicate — sudo Unknown (#331386)' },
          { type: 'out', text: '  Role    : Founder & Team Captain (Sep 2024 — Present)' },
          { type: 'out', text: '  Domains : Binary Pwn (GLIBC Heap / ROP), Reverse Engg, Web AppSec, Crypto, Forensics' },
          { type: 'out', text: `  Verify  : ${IDENTITY.socials.hackthebox}` }
        );
        break;

      case 'stack':
      case 'skills':
        CAPABILITY_DOMAINS.forEach((d) => {
          out.push({
            type: 'accent',
            text: `${d.jpMark} ${d.title}`,
          });
          d.capabilities.forEach((c) => {
            out.push({ type: 'out', text: `  • ${c.area}: ${c.stack}` });
          });
        });
        break;

      case 'chronicle':
      case 'exp':
        EXPERIENCES.forEach((e) => {
          out.push({
            type: 'out',
            text: `  [${e.period.padEnd(15)}] ${e.role} @ ${e.org} (${e.badge})`,
          });
        });
        break;

      case 'resume':
        out.push({ type: 'accent', text: 'Launching /resume.pdf in a new tab...' });
        window.open(IDENTITY.resumeUrl, '_blank', 'noopener,noreferrer');
        break;

      case 'contact':
        out.push(
          { type: 'accent', text: 'Direct Channels:' },
          { type: 'out', text: `  Email    : ${IDENTITY.email}` },
          { type: 'out', text: `  GitHub   : ${IDENTITY.socials.github}` },
          { type: 'out', text: `  LinkedIn : ${IDENTITY.socials.linkedin}` },
          { type: 'out', text: `  LeetCode : ${IDENTITY.socials.leetcode}` }
        );
        break;

      default:
        out.push({
          type: 'out',
          text: `ronin: command not found: "${cmd}". Type "help" for available commands.`,
        });
    }

    pushLines(out);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    execute(input);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp' && cmdHistory.length > 0) {
      e.preventDefault();
      const next = Math.min(histIdx + 1, cmdHistory.length - 1);
      setHistIdx(next);
      setInput(cmdHistory[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIdx <= 0) {
        setHistIdx(-1);
        setInput('');
      } else {
        const next = histIdx - 1;
        setHistIdx(next);
        setInput(cmdHistory[next]);
      }
    }
  };

  return (
    <section id="terminal" className="mx-auto max-w-6xl px-5 sm:px-8 py-20 border-t border-white/[0.06]">
      <SectionHeading
        index="03"
        kanji="電脳 // TERMINAL"
        title="Interactive Ronin CLI"
        subtitle="Query architecture specs, HTB CTF operations, or launch blueprints directly from the browser shell."
      />

      <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#080B10] shadow-2xl">
        {/* Window Chrome */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0D121B] px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#FF4500]/80" />
            <span className="h-3 w-3 rounded-full bg-[#F5A623]/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
            <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-slate-300">
              <TerminalIcon className="h-3.5 w-3.5 text-[#FF6A1A]" />
              <span>ronin@smitronix: ~/systems</span>
            </span>
          </div>

          {/* One-Tap Quick Command Chips */}
          <div className="flex flex-wrap items-center gap-1.5">
            {QUICK_COMMANDS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => {
                  execute(q);
                  inputRef.current?.focus();
                }}
                className="rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300 transition-colors hover:border-[#FF4500]/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500]"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Output */}
        <div
          ref={scrollRef}
          onClick={() => inputRef.current?.focus()}
          className="h-72 overflow-y-auto p-4 sm:p-5 font-mono text-xs leading-relaxed space-y-1.5 cursor-text"
        >
          {lines.map((line) =>
            line.type === 'cmd' ? (
              <div key={line.id} className="pt-1 text-slate-100">
                <span className="text-[#FF6A1A] font-bold">ronin@smitronix</span>
                <span className="text-slate-500">:</span>
                <span className="text-[#F5A623]">~</span>
                <span className="text-slate-500">$ </span>
                <span>{line.text}</span>
              </div>
            ) : line.type === 'accent' ? (
              <div key={line.id} className="font-semibold text-[#FF8C42] whitespace-pre-wrap">
                {line.text}
              </div>
            ) : (
              <div key={line.id} className="text-slate-300 whitespace-pre-wrap">
                {line.text}
              </div>
            )
          )}
        </div>

        {/* Prompt Input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-white/10 bg-[#0B0F17] px-4 py-3 font-mono text-xs"
        >
          <label htmlFor="ronin-cli-input" className="shrink-0">
            <span className="text-[#FF6A1A] font-bold">ronin@smitronix</span>
            <span className="text-slate-500">:~$</span>
          </label>
          <input
            id="ronin-cli-input"
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command (e.g. arsenal, inspect shadowlauncher, htb)..."
            autoComplete="off"
            spellCheck={false}
            className="w-full bg-transparent text-white placeholder-slate-600 focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded border border-[#FF4500]/45 bg-[#FF4500]/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#FF8C42] hover:bg-[#FF4500] hover:text-black transition-colors"
          >
            Run
          </button>
        </form>
      </div>
    </section>
  );
};
