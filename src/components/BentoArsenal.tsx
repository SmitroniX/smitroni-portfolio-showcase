import React, { useState } from 'react';
import { ArrowUpRight, Github, Network } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { katanaAudio } from '../utils/katanaAudio';

type CategoryFilter = 'All' | ProjectItem['category'];
const CATEGORIES: CategoryFilter[] = ['All', 'Systems', 'Full Stack', 'Cloud & API', 'Dev Tools'];

interface BentoArsenalProps {
  onInspectProject: (project: ProjectItem) => void;
}

export const BentoArsenal: React.FC<BentoArsenalProps> = ({ onInspectProject }) => {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="arsenal" className="mx-auto max-w-6xl px-5 sm:px-8 py-20">
      <SectionHeading
        index="01"
        kanji="武器庫 // ARSENAL"
        title="Flagship Engineering Arsenal"
        subtitle="Production web platforms, native ARM64 C++/Java engines, and low-latency microservices — click Blueprint on any card to inspect its architecture."
      />

      {/* Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter projects by engineering domain"
        className="mb-8 flex flex-wrap items-center gap-2"
      >
        {CATEGORIES.map((cat) => {
          const active = cat === activeCategory;
          const count =
            cat === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length;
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
              className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-1.5 font-mono text-xs transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500] ${
                active
                  ? 'border-[#FF4500] bg-[#FF4500]/15 text-white font-semibold'
                  : 'border-white/10 bg-[#0C1018] text-slate-400 hover:border-white/25 hover:text-slate-200'
              }`}
            >
              <span>{cat}</span>
              <span
                className={`rounded px-1.5 py-0.5 text-[10px] ${
                  active ? 'bg-[#FF4500] text-black font-bold' : 'bg-white/[0.05] text-slate-500'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Purpose-Driven Bento Grid (4+2, 2+4, 3+3, 4+2 packing = 0 gaps) */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
        {filtered.map((project) => {
          const spanMode = activeCategory === 'All' ? project.featuredSpan || 'normal' : 'half';
          const isWide = spanMode === 'wide';
          const colClass =
            spanMode === 'wide'
              ? 'md:col-span-4'
              : spanMode === 'half'
              ? 'md:col-span-3'
              : 'md:col-span-2';
          return (
            <article
              key={project.id}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0C1018] p-6 transition-all duration-300 hover:border-[#FF4500]/55 ${colClass}`}
            >
              {/* Top Accent Bar */}
              <div className="absolute left-6 top-0 h-0.5 w-16 bg-gradient-to-r from-[#FF4500] to-[#F5A623]" />

              {/* Background Watermark Kanji */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-5 top-6 font-jp text-7xl font-bold text-[#FF4500]/[0.08] transition-colors group-hover:text-[#FF4500]/[0.14] select-none"
              >
                {project.jpMark}
              </span>

              <div>
                {/* Top Metadata Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#FF6A1A]">
                    {project.category} // {project.status}
                  </span>
                  <span className="rounded-full border border-[#FF4500]/40 bg-[#FF4500]/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-slate-100">
                    {project.metric}
                  </span>
                </div>

                {/* Title & Tagline */}
                <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#FF8C42] transition-colors">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-slate-200">{project.tagline}</p>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-400">
                  {project.description}
                </p>

                {/* Highlights (Expanded on Wide Bento Cards, Top 2 on Compact Cards) */}
                <ul className="mt-4 space-y-1.5 text-xs text-slate-300">
                  {(isWide ? project.highlights : project.highlights.slice(0, 2)).map((hl) => (
                    <li key={hl} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF4500]" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                {/* Mini Pipeline Strip on Wide Cards */}
                {isWide && (
                  <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2 rounded-xl border border-white/[0.07] bg-[#080B10] p-3">
                    {project.architecture.nodes.map((node) => (
                      <div key={node.stage} className="min-w-0">
                        <div className="font-mono text-[9px] font-bold tracking-wider text-[#F5A623]">
                          {node.stage}
                        </div>
                        <div className="mt-0.5 truncate font-mono text-[11px] font-semibold text-slate-200">
                          {node.title}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer: Stack Pills & Actions */}
              <div className="mt-6 border-t border-white/[0.08] pt-4 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-white/[0.07] bg-[#121824] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 font-mono text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      katanaAudio.playClick();
                      onInspectProject(project);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#FF4500]/45 bg-[#FF4500]/12 px-3 py-1.5 text-[11px] font-semibold text-[#FF8C42] transition-colors hover:bg-[#FF4500] hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500]"
                  >
                    <Network className="h-3.5 w-3.5" />
                    <span>Blueprint</span>
                  </button>

                  <div className="flex items-center gap-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>{project.githubLabel || 'Source'}</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#F5A623] hover:text-[#FFD07A] transition-colors"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
