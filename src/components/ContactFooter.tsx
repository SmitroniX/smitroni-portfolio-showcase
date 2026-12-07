import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  FileDown,
  Github,
  Linkedin,
  MapPin,
  Shield,
} from 'lucide-react';
import { IDENTITY } from '../data/portfolio';
import { katanaAudio } from '../utils/katanaAudio';

export const ContactFooter: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [mumbaiTime, setMumbaiTime] = useState('');

  useEffect(() => {
    const tick = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setMumbaiTime(`${formatted} IST`);
      } catch {
        setMumbaiTime('IST');
      }
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const copyEmail = () => {
    katanaAudio.playClick();
    navigator.clipboard?.writeText(IDENTITY.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 sm:px-8 pt-16 pb-20 border-t border-white/[0.06]">
      <div className="relative overflow-hidden rounded-2xl border border-[#FF4500]/35 bg-[#0C1018] p-8 sm:p-10">
        <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-[#FF4500] via-[#FF6A1A] to-[#F5A623]" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-8 bottom-2 font-jp text-8xl font-bold text-[#FF4500]/[0.07] select-none"
        >
          侍
        </span>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF6A1A]">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{IDENTITY.availability}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Build High-Velocity Systems Together.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-400 max-w-xl">
              Available for software engineering internships, distributed backend & native systems
              roles, and security engineering collaborations.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#FF4500] px-4 py-3 font-mono text-xs font-bold uppercase tracking-[0.12em] text-black transition-colors hover:bg-[#FF6A1A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Copied Email</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>{IDENTITY.email}</span>
                  </>
                )}
              </button>

              <a
                href={IDENTITY.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#121824] px-4 py-3 font-mono text-xs font-semibold text-white transition-colors hover:border-[#FF4500]/60"
              >
                <FileDown className="h-4 w-4 text-[#F5A623]" />
                <span>Resume</span>
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
              <a
                href={IDENTITY.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-[#080B10] px-3 py-2.5 text-slate-300 hover:border-[#FF4500]/50 hover:text-white transition-colors"
              >
                <Github className="h-3.5 w-3.5 text-[#FF6A1A]" />
                <span>GitHub</span>
              </a>
              <a
                href={IDENTITY.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-[#080B10] px-3 py-2.5 text-slate-300 hover:border-[#FF4500]/50 hover:text-white transition-colors"
              >
                <Linkedin className="h-3.5 w-3.5 text-[#FF6A1A]" />
                <span>LinkedIn</span>
              </a>
              <a
                href={IDENTITY.socials.hackthebox}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-[#080B10] px-3 py-2.5 text-slate-300 hover:border-[#FF4500]/50 hover:text-white transition-colors"
              >
                <Shield className="h-3.5 w-3.5 text-[#F5A623]" />
                <span>HTB</span>
              </a>
              <a
                href={IDENTITY.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-[#080B10] px-3 py-2.5 text-slate-300 hover:border-[#FF4500]/50 hover:text-white transition-colors"
              >
                <Code2 className="h-3.5 w-3.5 text-emerald-400" />
                <span>LeetCode</span>
                <ArrowUpRight className="h-3 w-3 text-slate-500" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/[0.08] pt-6 font-mono text-xs text-slate-500">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
          <span className="font-jp text-sm font-bold text-[#FF6A1A]">{IDENTITY.kanji}</span>
          <span className="text-slate-300 font-semibold">{IDENTITY.fullName}</span>
          <span>·</span>
          <span>@{IDENTITY.handle}</span>
          <span className="hidden sm:inline">·</span>
          <span className="hidden sm:inline italic text-slate-400">
            "Code with precision. Break boundaries. Ship systems that endure."
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#FF6A1A]" />
            <span>{IDENTITY.location}</span>
          </span>
          <span className="tabular-nums text-slate-400">{mumbaiTime}</span>
        </div>
      </footer>
    </section>
  );
};
