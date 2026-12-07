import React, { useEffect, useState } from 'react';
import { Activity, ArrowUpRight, GitBranch, Star } from 'lucide-react';
import { CAPABILITY_DOMAINS, IDENTITY } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

interface LiveRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
}

const EXCLUDED_REPOS = new Set(['achievement-sandbox', 'SmitroniX', 'roblox-script-']);

export const CapabilityMatrix: React.FC = () => {
  const [repos, setRepos] = useState<LiveRepo[]>([]);
  const [publicCount, setPublicCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const [uRes, rRes] = await Promise.all([
          fetch('https://api.github.com/users/SmitroniX'),
          fetch('https://api.github.com/users/SmitroniX/repos?sort=pushed&per_page=14'),
        ]);
        if (!cancelled && uRes.ok) {
          const u = await uRes.json();
          if (typeof u.public_repos === 'number') setPublicCount(u.public_repos);
        }
        if (!cancelled && rRes.ok) {
          const list: LiveRepo[] = await rRes.json();
          const cleaned = list
            .filter((r) => !r.fork && !EXCLUDED_REPOS.has(r.name))
            .slice(0, 4);
          setRepos(cleaned);
        }
      } catch {
        // Fallback cleanly to static baseline when offline or rate-limited
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="capabilities" className="mx-auto max-w-6xl px-5 sm:px-8 py-20 border-t border-white/[0.06]">
      <SectionHeading
        index="02"
        kanji="技術 // CAPABILITIES"
        title="Systems Capability Matrix"
        subtitle="Proof-backed engineering disciplines verified in production — replacing arbitrary percentage bars with real benchmarks."
      />

      {/* 2x2 Proof-Backed Capability Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {CAPABILITY_DOMAINS.map((domain) => (
          <div
            key={domain.id}
            className="rounded-2xl border border-white/10 bg-[#0C1018] p-6 transition-colors hover:border-[#FF4500]/45"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#FF4500]/40 bg-[#FF4500]/12 font-jp text-lg font-bold text-[#FF6A1A]">
                  {domain.jpMark}
                </span>
                <div>
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#FF6A1A]">
                    {domain.tag}
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                    {domain.title}
                  </h3>
                </div>
              </div>
            </div>

            <p className="mt-3 text-xs sm:text-sm text-slate-400 leading-relaxed">
              {domain.summary}
            </p>

            <div className="mt-5 space-y-3 border-t border-white/[0.07] pt-4">
              {domain.capabilities.map((cap) => (
                <div
                  key={cap.area}
                  className="rounded-xl border border-white/[0.06] bg-[#080B10] p-3.5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-display text-sm font-semibold text-slate-100">
                      {cap.area}
                    </span>
                    <span className="font-mono text-[10px] text-[#F5A623]">{cap.stack}</span>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-slate-400">
                    <span className="text-[#FF6A1A]">↳ Proof:</span> {cap.proof}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Live GitHub Telemetry Feed */}
      <div className="mt-8 rounded-2xl border border-white/10 bg-[#0C1018] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <Activity className="h-4 w-4 text-emerald-400" />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-white">
              LIVE GITHUB TELEMETRY // @SMITRONIX
            </span>
            {publicCount !== null && (
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                {publicCount} Public Repos
              </span>
            )}
          </div>
          <a
            href={`${IDENTITY.socials.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-[#FF6A1A] hover:text-white transition-colors"
          >
            <span>All Repositories</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {loading ? (
          <div
            role="status"
            aria-busy="true"
            aria-label="Loading recent GitHub repositories"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
          >
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-24 rounded-xl bg-white/[0.04] animate-pulse" />
            ))}
          </div>
        ) : repos.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {repos.map((r) => (
              <a
                key={r.id}
                href={r.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#080B10] p-4 transition-colors hover:border-[#FF4500]/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-slate-100 group-hover:text-[#FF8C42] truncate">
                      <GitBranch className="h-3.5 w-3.5 shrink-0 text-[#FF6A1A]" />
                      <span className="truncate">{r.name}</span>
                    </span>
                    {r.stargazers_count > 0 && (
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#F5A623]">
                        <Star className="h-3 w-3" />
                        {r.stargazers_count}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs text-slate-400">
                    {r.description || 'Active open-source engineering repository.'}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-slate-500">
                  <span>{r.language || 'Systems'}</span>
                  <span>Updated {new Date(r.pushed_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <p className="font-mono text-xs text-slate-400">
            Explore 60+ open-source repositories live on{' '}
            <a
              href={IDENTITY.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FF6A1A] underline"
            >
              github.com/SmitroniX
            </a>
            .
          </p>
        )}
      </div>
    </section>
  );
};
