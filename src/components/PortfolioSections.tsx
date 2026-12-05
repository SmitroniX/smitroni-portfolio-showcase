import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Github,
  Linkedin,
  MapPin,
  Shield,
  Terminal,
} from 'lucide-react';
import {
  EXPERIENCES,
  IDENTITY,
  PROJECTS,
  ProjectItem,
  SKILL_DOMAINS,
} from '../data/portfolio';
import { katanaAudio } from '../utils/katanaAudio';

type CategoryFilter = 'All' | ProjectItem['category'];
const CATEGORIES: CategoryFilter[] = ['All', 'Systems', 'Full Stack', 'Cloud & API', 'Dev Tools'];

const SectionHeader: React.FC<{
  index: string;
  kanji: string;
  title: string;
  subtitle: string;
}> = ({ index, kanji, title, subtitle }) => (
  <div className="mb-10">
    <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF6A1A]">
      <span>{index}</span>
      <span className="h-px w-8 bg-[#FF4D00]/60" />
      <span className="font-jp text-xs text-[#FF8C42]">{kanji}</span>
    </div>
    <div className="mt-2 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
        {title}
      </h2>
      <p className="font-mono text-xs text-slate-400 max-w-md">{subtitle}</p>
    </div>
    <div className="mt-5 h-px w-full bg-gradient-to-r from-[#FF4D00]/65 via-white/10 to-transparent" />
  </div>
);

export const PortfolioSections: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mumbaiTime, setMumbaiTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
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
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const handleCopyEmail = () => {
    katanaAudio.playClick();
    navigator.clipboard?.writeText(IDENTITY.email).catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="relative z-10 bg-[#090C12] text-slate-100">
      {/* 01 // PROFILE & METRICS */}
      <section id="profile" className="mx-auto max-w-6xl px-5 sm:px-8 pt-24 pb-20">
        <SectionHeader
          index="01"
          kanji="武士道 // BUSHIDO"
          title="Engineering Discipline"
          subtitle="Low-level precision, zero-bloat web systems, and offensive security craftsmanship."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Editorial Bio */}
          <div className="lg:col-span-7 space-y-5">
            <p className="font-display text-xl sm:text-2xl font-medium leading-snug text-white">
              {IDENTITY.headline}
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-slate-300">
              {IDENTITY.bio}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={IDENTITY.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => katanaAudio.playClick()}
                className="inline-flex items-center gap-2 rounded-lg bg-[#FF4D00] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-black transition-all hover:bg-[#FF6A1A]"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>Download Resume</span>
              </a>

              <a
                href={IDENTITY.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 font-mono text-xs text-slate-200 transition-colors hover:border-[#FF4D00]/60 hover:text-white"
              >
                <Github className="h-3.5 w-3.5 text-[#FF6A1A]" />
                <span>@SmitroniX</span>
              </a>

              <a
                href={IDENTITY.socials.hackthebox}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 font-mono text-xs text-slate-200 transition-colors hover:border-[#FF4D00]/60 hover:text-white"
              >
                <Shield className="h-3.5 w-3.5 text-[#F5A623]" />
                <span>HTB Squad #331386</span>
              </a>
            </div>
          </div>

          {/* Forge Stats Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
            {IDENTITY.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/[0.08] bg-[#10141D] p-5 transition-colors hover:border-[#FF4D00]/45"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                  {stat.label}
                </div>
                <div className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D00]" />
                  <span>{stat.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 02 // FORGED ARSENAL (PROJECTS) */}
      <section id="arsenal" className="mx-auto max-w-6xl px-5 sm:px-8 py-20">
        <SectionHeader
          index="02"
          kanji="武器庫 // ARSENAL"
          title="Forged Systems & Projects"
          subtitle="Production web platforms, native C++/Java engines, and low-latency APIs."
        />

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-8 flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((cat) => {
            const active = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  katanaAudio.playClick();
                  setActiveCategory(cat);
                }}
                className={`rounded-md border px-3.5 py-1.5 font-mono text-xs transition-all ${
                  active
                    ? 'border-[#FF4D00] bg-[#FF4D00]/15 text-[#FF8C42] font-semibold'
                    : 'border-white/10 bg-[#10141D] text-slate-400 hover:border-white/25 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredProjects.map((project, idx) => (
            <article
              key={project.id}
              className={`group relative flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#10141D] p-6 transition-all duration-300 hover:border-[#FF4D00]/55 ${
                idx === 0 && activeCategory === 'All' ? 'md:col-span-2' : ''
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#FF4D00]/40 bg-[#FF4D00]/10 font-jp text-lg font-bold text-[#FF6A1A]">
                      {project.jpMark}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-xl font-bold text-white group-hover:text-[#FF8C42] transition-colors">
                          {project.title}
                        </h3>
                        <span className="rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-300">
                          {project.category}
                        </span>
                      </div>
                      <p className="mt-0.5 font-mono text-xs text-[#F5A623]">{project.metric}</p>
                    </div>
                  </div>

                  <span className="hidden sm:inline-block shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                    {project.status}
                  </span>
                </div>

                <p className="mt-4 text-sm font-medium text-slate-200">{project.tagline}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {project.description}
                </p>

                <ul className="mt-4 space-y-1.5 text-xs text-slate-300">
                  {project.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#FF4D00]" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 font-mono text-xs">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Source</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#FF6A1A] hover:text-[#FFA35C] transition-colors"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 03 // DISCIPLINES (SKILLS) */}
      <section id="disciplines" className="mx-auto max-w-6xl px-5 sm:px-8 py-20">
        <SectionHeader
          index="03"
          kanji="技術 // DISCIPLINES"
          title="Technical Mastery"
          subtitle="Tempered across native mobile bridges, full-stack web, cloud infra, and CTF exploitation."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SKILL_DOMAINS.map((domain) => (
            <div
              key={domain.id}
              className="rounded-xl border border-white/[0.08] bg-[#10141D] p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-md border border-[#FF4D00]/40 bg-[#FF4D00]/10 font-jp text-base font-bold text-[#FF6A1A]">
                    {domain.jpMark}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{domain.title}</h3>
                    <p className="text-xs text-slate-400">{domain.summary}</p>
                  </div>
                </div>
                <span className="font-mono text-sm font-bold text-[#FF6A1A] tabular-nums">
                  {domain.score}%
                </span>
              </div>

              <div className="mt-5 space-y-3.5">
                {domain.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span className="font-mono font-semibold text-slate-200">{skill.name}</span>
                      <span className="font-mono text-[10px] text-slate-400 truncate">
                        {skill.note}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#B81D13] via-[#FF4D00] to-[#F5A623]"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 04 // CHRONICLE (EXPERIENCE TIMELINE) */}
      <section id="chronicle" className="mx-auto max-w-6xl px-5 sm:px-8 py-20">
        <SectionHeader
          index="04"
          kanji="歴 // CHRONICLE"
          title="Experience & Leadership"
          subtitle="Production internships, competitive security captaincy, and systems engineering."
        />

        <div className="relative border-l border-white/15 pl-6 sm:pl-9 space-y-8">
          {EXPERIENCES.map((exp) => (
            <div key={`${exp.org}-${exp.period}`} className="relative">
              {/* Vermilion Sword-Spine Node */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] sm:-left-[43px] top-1.5 h-3 w-3 rounded-full border-2 border-[#FF4D00] bg-[#090C12] shadow-[0_0_12px_rgba(255,77,0,0.7)]"
              />

              <div className="rounded-xl border border-white/[0.08] bg-[#10141D] p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{exp.role}</h3>
                    <div className="font-mono text-xs text-[#FF8C42]">{exp.org}</div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-400">
                    <span>{exp.period}</span>
                    <span className="rounded border border-[#FF4D00]/35 bg-[#FF4D00]/10 px-2 py-0.5 text-[10px] text-[#FF8C42]">
                      {exp.badge}
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-sm text-slate-300">{exp.summary}</p>

                <ul className="mt-3 space-y-1.5 text-xs text-slate-400">
                  {exp.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#F5A623]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 05 // SUMMON (CONTACT & FOOTER) */}
      <section id="summon" className="mx-auto max-w-6xl px-5 sm:px-8 pt-16 pb-24">
        <div className="rounded-2xl border border-[#FF4D00]/30 bg-gradient-to-br from-[#141118] via-[#10141D] to-[#0B0E15] p-8 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF6A1A]">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{IDENTITY.availability}</span>
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-white">
                Ready to Forge Something Sharp?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Open for software engineering internships, high-performance systems contracts, and
                security research collaborations.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#FF4D00] px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-black transition-all hover:bg-[#FF6A1A]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Copied: {IDENTITY.email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>{IDENTITY.email}</span>
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2">
                <a
                  href={IDENTITY.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-mono text-xs text-slate-200 hover:border-[#FF4D00]/60 hover:text-white transition-colors"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={IDENTITY.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-mono text-xs text-slate-200 hover:border-[#FF4D00]/60 hover:text-white transition-colors"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={IDENTITY.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-mono text-xs text-slate-200 hover:border-[#FF4D00]/60 hover:text-white transition-colors"
                >
                  <Terminal className="h-3.5 w-3.5" />
                  <span>LeetCode</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <footer className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/[0.07] pt-6 font-mono text-[11px] text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-jp text-[#FF6A1A]">{IDENTITY.kanji}</span>
            <span>
              {IDENTITY.fullName} (@{IDENTITY.handle}) — 3D Samurai Portfolio
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3 w-3 text-[#FF6A1A]" />
              <span>{IDENTITY.location}</span>
            </span>
            <span className="tabular-nums text-slate-400">{mumbaiTime}</span>
          </div>
        </footer>
      </section>
    </div>
  );
};
