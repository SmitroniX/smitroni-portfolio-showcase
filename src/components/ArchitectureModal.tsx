import React, { useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Gauge,
  Github,
  X,
} from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolio';

interface ArchitectureModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export const ArchitectureModal: React.FC<ArchitectureModalProps> = ({
  project,
  onClose,
  onSelectProject,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (project) {
      closeBtnRef.current?.focus();
    }
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const idx = PROJECTS.findIndex((p) => p.id === project.id);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight') {
        onSelectProject(PROJECTS[(idx + 1) % PROJECTS.length]);
      } else if (e.key === 'ArrowLeft') {
        onSelectProject(PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose, onSelectProject]);

  if (!project) return null;

  const idx = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} System Architecture Blueprint`}
        onClick={(e) => e.stopPropagation()}
        className="relative my-8 w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-[#0B0F17] shadow-2xl"
      >
        {/* Top Accent Line */}
        <div className="h-1 w-full bg-gradient-to-r from-[#FF4500] via-[#FF6A1A] to-[#F5A623]" />

        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 p-6">
          <div className="flex items-center gap-3.5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#FF4500]/45 bg-[#FF4500]/12 font-jp text-2xl font-bold text-[#FF6A1A]">
              {project.jpMark}
            </span>
            <div>
              <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF6A1A]">
                SYSTEM ARCHITECTURE BLUEPRINT // {project.category}
              </div>
              <h3 className="mt-1 font-display text-2xl font-bold text-white">{project.title}</h3>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close architecture blueprint"
            className="rounded-lg border border-white/15 bg-white/[0.04] p-2 text-slate-400 transition-colors hover:border-[#FF4500]/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* SLA & Runtime Spec Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0F1521] p-3.5">
              <Gauge className="h-5 w-5 text-[#FF6A1A] shrink-0" />
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Performance / SLA Benchmark
                </div>
                <div className="font-mono text-xs font-bold text-white">
                  {project.architecture.latencyOrSla}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0F1521] p-3.5">
              <Cpu className="h-5 w-5 text-[#F5A623] shrink-0" />
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Runtime & Deployment Footprint
                </div>
                <div className="font-mono text-xs font-bold text-white">
                  {project.architecture.footprint}
                </div>
              </div>
            </div>
          </div>

          {/* Pipeline Topology Diagram */}
          <div>
            <div className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-slate-300">
              Execution & Dataflow Pipeline
            </div>
            <p className="mb-4 text-xs sm:text-sm text-slate-400">
              {project.architecture.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.architecture.nodes.map((node) => (
                <div
                  key={node.stage}
                  className="rounded-xl border border-white/10 bg-[#080B10] p-4 transition-colors hover:border-[#FF4500]/45"
                >
                  <div className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#FF6A1A]">
                    {node.stage}
                  </div>
                  <div className="mt-1 font-display text-sm font-bold text-white">{node.title}</div>
                  <div className="mt-1 text-xs leading-relaxed text-slate-400">{node.detail}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Engineering Outcomes */}
          <div>
            <div className="mb-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-slate-300">
              Verified Engineering Decisions
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
              {project.highlights.map((hl) => (
                <li key={hl} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6A1A]" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stack */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-md border border-white/10 bg-[#121824] px-2.5 py-1 font-mono text-[11px] text-slate-200"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#080B10] px-6 py-4">
          <div className="flex items-center gap-2 font-mono text-xs">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              aria-label={`Previous blueprint: ${prevProject.title}`}
              className="inline-flex items-center gap-1 rounded-lg border border-white/12 bg-[#0F141F] px-3 py-1.5 text-slate-300 hover:border-[#FF4500]/50 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{prevProject.title}</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              aria-label={`Next blueprint: ${nextProject.title}`}
              className="inline-flex items-center gap-1 rounded-lg border border-white/12 bg-[#0F141F] px-3 py-1.5 text-slate-300 hover:border-[#FF4500]/50 hover:text-white"
            >
              <span className="hidden sm:inline">{nextProject.title}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-2.5 font-mono text-xs">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-3.5 py-2 text-slate-100 hover:border-[#FF4500]/60"
              >
                <Github className="h-3.5 w-3.5" />
                <span>{project.githubLabel || 'Repository'}</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF4500] px-4 py-2 font-bold text-black hover:bg-[#FF6A1A]"
              >
                <span>Open Live</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
