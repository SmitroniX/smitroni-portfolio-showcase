import React, { useState } from 'react';
import {
  ArrowRight,
  Code2,
  FileDown,
  Github,
  Linkedin,
  Shield,
  Sparkles,
  Swords,
  Terminal,
} from 'lucide-react';
import { IDENTITY } from '../data/portfolio';
import { SamuraiCanvas, SculptureMode } from './SamuraiCanvas';
import { katanaAudio } from '../utils/katanaAudio';

export const StudioHero: React.FC = () => {
  const [mode, setMode] = useState<SculptureMode>('samurai');
  const [slashToken, setSlashToken] = useState(0);
  const [slashAnimating, setSlashAnimating] = useState(false);

  const switchSculpture = (next: SculptureMode) => {
    if (next === mode) return;
    katanaAudio.playKatanaReveal();
    setMode(next);
    setSlashToken((t) => t + 1);
    setSlashAnimating(true);
    window.setTimeout(() => setSlashAnimating(false), 620);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.07] hero-ronin-surface bg-ronin-grid"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-12 pb-14 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT 7 COLS: Immediate High-Clarity Engineering Identity */}
          <div className="lg:col-span-7 space-y-6">
            {/* Availability & Location Badge */}
            <div className="inline-flex flex-wrap items-center gap-2 rounded-xl sm:rounded-full border border-white/12 bg-[#0E131D]/90 px-3.5 py-1.5 font-mono text-[11px] text-slate-300">
              <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-semibold text-slate-100">{IDENTITY.availability}</span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-400">{IDENTITY.location}</span>
            </div>

            {/* Primary H1 Identity */}
            <div>
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[#FF6A1A]">
                <span className="h-0.5 w-8 bg-gradient-to-r from-[#FF4500] to-[#F5A623]" />
                <span>{IDENTITY.kanji} {IDENTITY.kanjiMeaning}</span>
              </div>
              <h1 className="mt-3 font-display text-4xl sm:text-6xl font-bold tracking-tight text-white">
                {IDENTITY.fullName}
                <span className="text-[#FF4500]">.</span>
              </h1>
              <p className="mt-2 font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#F5A623]">
                {IDENTITY.role}
              </p>
            </div>

            {/* Thesis & Bio */}
            <p className="font-display text-lg sm:text-xl font-medium leading-relaxed text-slate-100">
              {IDENTITY.headline}
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-slate-400 max-w-2xl">
              {IDENTITY.bio}
            </p>

            {/* Primary Action Bar */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#arsenal"
                className="inline-flex items-center gap-2 rounded-lg bg-[#FF4500] px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-black transition-all hover:bg-[#FF6A1A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500]"
              >
                <span>Explore Arsenal</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>

              <a
                href="#terminal"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0F141F] px-4 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-slate-100 transition-colors hover:border-[#FF4500]/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500]"
              >
                <Terminal className="h-3.5 w-3.5 text-[#FF6A1A]" />
                <span>Interactive CLI</span>
              </a>

              <a
                href={IDENTITY.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/[0.03] px-4 py-3 font-mono text-xs text-slate-300 transition-colors hover:border-white/30 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500]"
              >
                <FileDown className="h-3.5 w-3.5 text-[#F5A623]" />
                <span>Resume PDF</span>
              </a>
            </div>

            {/* Verified Profile Links Strip */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 border-t border-white/[0.08] font-mono text-xs text-slate-400">
              <a
                href={IDENTITY.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Github className="h-3.5 w-3.5 text-[#FF6A1A]" />
                <span>GitHub/@SmitroniX</span>
              </a>
              <a
                href={IDENTITY.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Linkedin className="h-3.5 w-3.5 text-[#FF6A1A]" />
                <span>LinkedIn</span>
              </a>
              <a
                href={IDENTITY.socials.hackthebox}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Shield className="h-3.5 w-3.5 text-[#F5A623]" />
                <span>HTB sudo Unknown #331386</span>
              </a>
              <a
                href={IDENTITY.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Code2 className="h-3.5 w-3.5 text-emerald-400" />
                <span>LeetCode</span>
              </a>
            </div>
          </div>

          {/* RIGHT 5 COLS: Framed Interactive 3D WebGL Particle Forge Stage */}
          <div className="lg:col-span-5">
            <div className="relative h-[400px] sm:h-[440px] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#0B0F17]/90 shadow-2xl">
              {/* Top Vermilion Hairline */}
              <div className="absolute inset-x-0 top-0 z-20 h-0.5 bg-gradient-to-r from-[#FF4500] via-[#FF6A1A] to-[#F5A623]" />

              {/* Viewport Telemetry Header */}
              <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400 pointer-events-none">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF4500]" />
                  <span>GLSL PARTICLE FORGE</span>
                </span>
                <span className="text-slate-500">DRAG TO ORBIT 3D</span>
              </div>

              {/* Subtle Radial Ember Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF4500]/15 blur-3xl"
              />

              {/* Interactive 3D Canvas */}
              <SamuraiCanvas mode={mode} slashToken={slashToken} />

              {/* Katana Slash Beam on Mode Morph */}
              {slashAnimating && (
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
                  <div className="katana-slash-beam" />
                </div>
              )}

              {/* Bottom 3-Mode Morph Switcher */}
              <div className="absolute inset-x-0 bottom-3 z-20 flex justify-center px-3">
                <div
                  role="tablist"
                  aria-label="3D Particle Sculpture Mode"
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#080B10]/90 p-1 backdrop-blur-md"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'samurai'}
                    onClick={() => switchSculpture('samurai')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-all ${
                      mode === 'samurai'
                        ? 'bg-[#FF4500] font-bold text-black'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <span className="font-jp text-xs leading-none">侍</span>
                    <span>Ronin</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'name'}
                    onClick={() => switchSculpture('name')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-all ${
                      mode === 'name'
                        ? 'bg-[#FF4500] font-bold text-black'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <Sparkles className="h-3 w-3" />
                    <span>ASMIT</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'crest'}
                    onClick={() => switchSculpture('crest')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-all ${
                      mode === 'crest'
                        ? 'bg-[#FF4500] font-bold text-black'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <Swords className="h-3 w-3" />
                    <span>Katana</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Bento Engineering Telemetry HUD (Matching GitHub Profile README) */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {IDENTITY.stats.map((stat, i) => (
            <div
              key={stat.label}
              className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0C1018]/90 p-5 transition-colors hover:border-[#FF4500]/45"
            >
              <div
                className="absolute left-5 top-0 h-0.5 w-14"
                style={{
                  backgroundColor: i % 3 === 0 ? '#FF4500' : i % 3 === 1 ? '#FF6A1A' : '#F5A623',
                }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-3 font-jp text-5xl font-bold text-[#FF4500]/[0.11] select-none"
              >
                {stat.kanji}
              </span>
              <div className="font-display text-3xl font-bold tracking-tight text-white">
                {stat.value}
              </div>
              <div className="mt-1 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF6A1A]">
                {stat.label}
              </div>
              <div className="mt-3 border-t border-white/[0.07] pt-2.5 font-mono text-xs text-slate-400">
                {stat.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
