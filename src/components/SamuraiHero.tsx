import React, { useState } from 'react';
import {
  ChevronDown,
  Grid3X3,
  RotateCcw,
  Sparkles,
  Swords,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { IDENTITY } from '../data/portfolio';
import { SamuraiCanvas, SculptureMode } from './SamuraiCanvas';
import { katanaAudio } from '../utils/katanaAudio';

export const SamuraiHero: React.FC = () => {
  const [revealed, setRevealed] = useState(false);
  const [mode, setMode] = useState<SculptureMode>('samurai');
  const [slashToken, setSlashToken] = useState(0);
  const [slashAnimating, setSlashAnimating] = useState(false);
  const [muted, setMuted] = useState(false);

  const triggerSlashEffect = () => {
    setSlashToken((t) => t + 1);
    setSlashAnimating(true);
    window.setTimeout(() => setSlashAnimating(false), 680);
  };

  const handleReveal = () => {
    katanaAudio.playKatanaReveal();
    triggerSlashEffect();
    setRevealed(true);
    setMode('name');
  };

  const handleSwitchMode = (nextMode: SculptureMode) => {
    if (nextMode === mode) return;
    katanaAudio.playClick();
    triggerSlashEffect();
    setMode(nextMode);
  };

  const handleReplay = () => {
    katanaAudio.playClick();
    setRevealed(false);
    setMode('samurai');
    triggerSlashEffect();
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    katanaAudio.muted = next;
    if (!next) katanaAudio.playClick();
  };

  const backdropWord = revealed
    ? mode === 'samurai'
      ? 'ASMIT'
      : IDENTITY.handle
    : 'DEVELOPER';

  return (
    <section
      id="top"
      className="relative h-[100svh] min-h-[660px] w-full overflow-hidden select-none hero-studio-atmosphere"
    >
      {/* Top Minimal Samurai Navigation Bar */}
      <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 sm:px-10 py-5">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] rounded"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded border border-[#FF4D00]/45 bg-[#FF4D00]/10 font-jp text-sm font-bold text-[#FF6A1A] shadow-[0_0_18px_rgba(255,77,0,0.22)] transition-transform group-hover:scale-105">
            {IDENTITY.kanji}
          </span>
          <div className="leading-tight">
            <span className="block font-mono text-xs font-semibold tracking-[0.22em] text-slate-100">
              {IDENTITY.handle}
            </span>
            <span className="block font-mono text-[10px] tracking-[0.14em] text-slate-400">
              {revealed ? IDENTITY.fullName.toUpperCase() : 'RONIN // BUILDER'}
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300/80"
        >
          <a href="#profile" className="hover:text-[#FF6A1A] transition-colors">
            Profile
          </a>
          <a href="#arsenal" className="hover:text-[#FF6A1A] transition-colors">
            Arsenal
          </a>
          <a href="#disciplines" className="hover:text-[#FF6A1A] transition-colors">
            Skills
          </a>
          <a href="#chronicle" className="hover:text-[#FF6A1A] transition-colors">
            Chronicle
          </a>
          <a href="#summon" className="hover:text-[#FF6A1A] transition-colors">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-2">
          {revealed && (
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-300 backdrop-blur-md hover:border-[#FF4D00]/60 hover:text-white transition-colors"
              title="Reset to Samurai silhouette"
            >
              <RotateCcw className="h-3 w-3 text-[#FF6A1A]" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          )}
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute katana sound effects' : 'Mute katana sound effects'}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/45 text-slate-300 backdrop-blur-md hover:border-[#FF4D00]/60 hover:text-white transition-colors"
          >
            {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          </button>
        </div>
      </header>

      {/* Atmospheric Radial Ember Halo Behind 3D Samurai */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-[47%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[95px] transition-all duration-1000 ${
          revealed
            ? 'h-[420px] w-[640px] bg-[#FF4500]/22'
            : 'h-[440px] w-[440px] bg-[#FF4500]/16'
        }`}
      />

      {/* Monumental Background Display Typography (Occluded Behind 3D Samurai Canvas) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden px-2"
      >
        <div
          key={backdropWord}
          className={`monument-word font-monument uppercase leading-none tracking-[-0.015em] text-center whitespace-nowrap transition-all duration-700 ${
            revealed && mode !== 'samurai'
              ? 'text-[16vw] sm:text-[15.5vw] lg:text-[14.5vw] -translate-y-[6%] opacity-20'
              : revealed
              ? 'text-[17vw] sm:text-[16.5vw] lg:text-[15.5vw] -translate-y-[8%] opacity-90'
              : 'text-[18.5vw] sm:text-[17.5vw] lg:text-[16.8vw] -translate-y-[9%] opacity-95'
          }`}
        >
          {backdropWord}
        </div>
      </div>

      {/* Soft Central Volumetric Depth Shadow behind Samurai Bust (smooth organic occlusion, zero hard edges) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#090B10]/85 blur-[62px] transition-opacity duration-700 z-[5] ${
          mode === 'samurai' ? 'h-[430px] w-[310px] opacity-90' : 'h-[260px] w-[420px] opacity-55'
        }`}
      />

      {/* Subtle Vertical Japanese Watermark Stamp (Left Margin) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-1/2 z-20 hidden -translate-y-1/2 lg:flex flex-col items-center gap-3 text-slate-400/50"
      >
        <span className="h-12 w-px bg-gradient-to-b from-transparent via-[#FF4D00]/50 to-transparent" />
        <span className="font-jp text-xs tracking-[0.45em] [writing-mode:vertical-rl]">
          武士道・電脳剣士
        </span>
        <span className="h-12 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
      </div>

      {/* Subtle Interactive Hint (Right Margin) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 lg:flex flex-col items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-slate-400/55"
      >
        <span className="[writing-mode:vertical-rl]">DRAG TO ORBIT 3D</span>
        <span className="h-10 w-px bg-gradient-to-b from-[#FF4D00]/60 to-transparent" />
      </div>

      {/* Layer 2: Interactive 3D WebGL Samurai & Name Particle Sculpture */}
      <SamuraiCanvas mode={mode} slashToken={slashToken} />

      {/* Synchronized Katana Slash Flash Overlay */}
      {slashAnimating && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
        >
          <div className="katana-slash-beam" />
        </div>
      )}

      {/* Subtle Lower Mist Gradient Vignette matching reference photograph */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-44 bg-gradient-to-t from-[#090C12] via-[#2A303A]/20 to-transparent"
      />

      {/* Bottom Interactive Stage Controls & Name Reveal Identity Banner */}
      <div className="absolute inset-x-0 bottom-7 sm:bottom-9 z-30 flex flex-col items-center px-4">
        {!revealed ? (
          <div className="flex flex-col items-center gap-3">
            {/* Signature Sleek REVEAL Pill matching the reference screenshot */}
            <button
              type="button"
              onClick={handleReveal}
              className="group relative inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-[#1B1F27]/75 px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-slate-100 shadow-[0_8px_32px_rgba(0,0,0,0.55),0_0_24px_rgba(255,77,0,0.20)] backdrop-blur-md transition-all duration-300 hover:scale-[1.04] hover:border-[#FF5A1F]/80 hover:bg-[#231814]/85 hover:shadow-[0_0_38px_rgba(255,77,0,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D00] active:scale-[0.98]"
            >
              <Grid3X3 className="h-3.5 w-3.5 text-[#FF6A1A] transition-transform duration-300 group-hover:rotate-90" />
              <span>Reveal</span>
            </button>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-300/65">
              Click to unleash 3D name reveal • Drag figure to rotate
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 text-center max-w-2xl animate-reveal-fade">
            {/* Revealed Samurai Identity Stamp */}
            <div className="flex flex-col items-center gap-1.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FF4D00]/45 bg-[#0C0F16]/85 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF8C42] backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D00] animate-pulse" />
                <span>Identity Unlocked // {IDENTITY.kanji} {IDENTITY.handle}</span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.85)]">
                {IDENTITY.fullName}
                <span className="text-[#FF4D00]">.</span>
              </h1>
              <p className="font-mono text-[11px] sm:text-xs text-slate-300/90 max-w-lg">
                {IDENTITY.role} — RAIT Mumbai (8.65 CGPA) • HTB Captain #331386
              </p>
            </div>

            {/* 3D Sculpture Morph Switcher + Enter Portfolio CTA */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <div
                role="tablist"
                aria-label="3D Particle Sculpture Mode"
                className="inline-flex items-center rounded-full border border-white/15 bg-[#0C1018]/80 p-1 backdrop-blur-md"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'name'}
                  onClick={() => handleSwitchMode('name')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-all ${
                    mode === 'name'
                      ? 'bg-[#FF4D00] text-black font-bold shadow-[0_0_20px_rgba(255,77,0,0.45)]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Sparkles className="h-3 w-3" />
                  <span>Name: {IDENTITY.firstName}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'samurai'}
                  onClick={() => handleSwitchMode('samurai')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-all ${
                    mode === 'samurai'
                      ? 'bg-[#FF4D00] text-black font-bold shadow-[0_0_20px_rgba(255,77,0,0.45)]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <span className="font-jp text-xs leading-none">侍</span>
                  <span>Samurai</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'crest'}
                  onClick={() => handleSwitchMode('crest')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-all ${
                    mode === 'crest'
                      ? 'bg-[#FF4D00] text-black font-bold shadow-[0_0_20px_rgba(255,77,0,0.45)]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <Swords className="h-3 w-3" />
                  <span>Katana</span>
                </button>
              </div>

              <a
                href="#profile"
                onClick={() => katanaAudio.playClick()}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md transition-all hover:border-[#FF4D00]/70 hover:bg-[#FF4D00]/20"
              >
                <span>Enter Dojo</span>
                <ChevronDown className="h-3.5 w-3.5 text-[#FF6A1A]" />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
