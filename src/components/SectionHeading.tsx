import React from 'react';

interface SectionHeadingProps {
  index: string;
  kanji: string;
  title: string;
  subtitle: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  kanji,
  title,
  subtitle,
}) => (
  <div className="mb-10">
    <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF6A1A]">
      <span className="font-bold">{index}</span>
      <span className="h-px w-8 bg-[#FF4500]/70" />
      <span className="font-jp text-xs text-[#F5A623]">{kanji}</span>
    </div>
    <div className="mt-2.5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
        {title}
      </h2>
      <p className="font-mono text-xs text-slate-400 max-w-md leading-relaxed">{subtitle}</p>
    </div>
    <div className="mt-5 h-px w-full bg-gradient-to-r from-[#FF4500]/70 via-white/10 to-transparent" />
  </div>
);
