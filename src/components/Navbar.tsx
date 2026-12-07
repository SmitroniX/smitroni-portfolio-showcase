import React, { useState } from 'react';
import { Command, FileText, Menu, Volume2, VolumeX, X } from 'lucide-react';
import { IDENTITY } from '../data/portfolio';
import { katanaAudio } from '../utils/katanaAudio';

interface NavbarProps {
  onOpenPalette: () => void;
}

const NAV_LINKS = [
  { label: 'Arsenal', href: '#arsenal' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Terminal', href: '#terminal' },
  { label: 'Chronicle', href: '#chronicle' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenPalette }) => {
  const [muted, setMuted] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Default audio muted for polite UX until user opts in
  React.useEffect(() => {
    katanaAudio.muted = muted;
  }, [muted]);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    katanaAudio.muted = next;
    if (!next) katanaAudio.playClick();
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/[0.08] bg-[#070A0F]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Brand Identity */}
        <a
          href="#top"
          className="group inline-flex items-center gap-3 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#FF4500]/50 bg-[#FF4500]/12 font-jp text-base font-bold text-[#FF6A1A] transition-transform group-hover:scale-105">
            {IDENTITY.kanji}
          </span>
          <div className="leading-tight">
            <span className="block font-mono text-xs font-bold tracking-[0.2em] text-white">
              {IDENTITY.handle}
            </span>
            <span className="block font-mono text-[10px] tracking-[0.12em] text-slate-400">
              ASMIT JOGDAND
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-xs uppercase tracking-[0.15em] text-slate-300 transition-colors hover:text-[#FF6A1A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500] rounded px-1 py-0.5"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette (Ctrl+K or Command+K)"
            className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-[#0F141F] px-3 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-[#FF4500]/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500]"
          >
            <Command className="h-3.5 w-3.5 text-[#FF6A1A]" />
            <span className="hidden sm:inline">Commands</span>
            <kbd className="rounded border border-white/15 bg-white/[0.05] px-1.5 py-0.5 text-[10px] text-slate-400">
              ⌘K
            </kbd>
          </button>

          <a
            href={IDENTITY.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#FF4500] px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.1em] text-black transition-colors hover:bg-[#FF6A1A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500]"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Enable subtle UI sound effects' : 'Mute UI sound effects'}
            title={muted ? 'Enable sound FX' : 'Mute sound FX'}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-[#0F141F] text-slate-400 transition-colors hover:border-[#FF4500]/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500]"
          >
            {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5 text-[#FF6A1A]" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex md:hidden h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-[#0F141F] text-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/[0.08] bg-[#0A0E16] px-5 py-4 space-y-2"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2 font-mono text-xs uppercase tracking-[0.16em] text-slate-200 hover:bg-white/[0.05] hover:text-[#FF6A1A]"
            >
              {item.label}
            </a>
          ))}
          <a
            href={IDENTITY.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#FF4500] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-black"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Download Resume PDF</span>
          </a>
        </nav>
      )}
    </header>
  );
};
