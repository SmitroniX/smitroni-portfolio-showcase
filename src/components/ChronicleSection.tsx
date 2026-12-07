import React from 'react';
import { MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export const ChronicleSection: React.FC = () => {
  return (
    <section id="chronicle" className="mx-auto max-w-6xl px-5 sm:px-8 py-20 border-t border-white/[0.06]">
      <SectionHeading
        index="04"
        kanji="歴 // CHRONICLE"
        title="Experience & Academic Record"
        subtitle="Production software engineering internships, competitive offensive security captaincy, and computer engineering."
      />

      <div className="relative space-y-5">
        {/* Vertical Spine on Desktop */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute left-[188px] top-4 bottom-4 w-px bg-gradient-to-b from-[#FF4500]/70 via-white/15 to-transparent"
        />

        {EXPERIENCES.map((exp, idx) => (
          <div
            key={`${exp.org}-${exp.period}`}
            className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
          >
            {/* Left Period & Location Column */}
            <div className="md:col-span-3 md:text-right md:pr-6 pt-1">
              <div className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#FF6A1A]">
                {exp.period}
              </div>
              <div className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] text-slate-500">
                <MapPin className="h-3 w-3 text-slate-500" />
                <span>{exp.location}</span>
              </div>
            </div>

            {/* Right Card Column */}
            <div className="relative md:col-span-9">
              {/* Node Dot */}
              <span
                aria-hidden="true"
                className="hidden md:block absolute -left-[22px] top-5 h-3 w-3 rounded-full border-2 bg-[#070A0F]"
                style={{
                  borderColor: idx % 2 === 0 ? '#FF4500' : '#F5A623',
                }}
              />

              <div className="rounded-2xl border border-white/10 bg-[#0C1018] p-6 transition-colors hover:border-[#FF4500]/45">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                      {exp.role}
                    </h3>
                    <div className="mt-0.5 font-mono text-xs font-semibold text-[#F5A623]">
                      {exp.org}
                    </div>
                  </div>
                  <span className="rounded-md border border-[#FF4500]/40 bg-[#FF4500]/12 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-100">
                    {exp.badge}
                  </span>
                </div>

                <p className="mt-3 text-xs sm:text-sm text-slate-300">{exp.summary}</p>

                <ul className="mt-3.5 space-y-1.5 text-xs sm:text-sm text-slate-400">
                  {exp.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#FF6A1A]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5 pt-1">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/[0.07] bg-[#121824] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
