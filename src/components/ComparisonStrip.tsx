import React from 'react';
import { XCircle, CheckCircle2 } from 'lucide-react';
import { COMPARISON_DATA } from '../data/mockData';

export const ComparisonStrip: React.FC = () => {
  return (
    <section id="comparison" className="py-20 md:py-28 border-b border-border-hairline bg-canvas-subtle">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-14 text-left">
          <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted mb-2 font-semibold">
            SYSTEM COMPARISON
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-primary mb-3">
            Why high-trust engineering teams reject take-homes
          </h2>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            The era of memorized LeetCode puzzles and 15-hour unpaid homework is over. Here is how Aarohan changes the signal-to-noise ratio.
          </p>
        </div>

        {/* Minimalist 2-Column Side-by-Side Table */}
        <div className="border border-border-hairline rounded-lg bg-white overflow-hidden shadow-subtle text-left">
          {/* Header Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 border-b border-border-hairline bg-canvas-subtle/80 text-xs font-mono font-semibold text-ink-muted divide-y md:divide-y-0 md:divide-x divide-border-hairline">
            <div className="p-4 uppercase tracking-wider flex items-center justify-between">
              <span>Traditional CV & Take-Home Assignment</span>
              <span className="text-[10px] text-ink-muted font-normal">Past Approach</span>
            </div>
            <div className="p-4 uppercase tracking-wider flex items-center justify-between bg-white/50 text-ink-primary">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent-emerald inline-block" />
                <span>Aarohan Evidence-First Platform</span>
              </span>
              <span className="text-[10px] text-accent-emerald font-normal">Modern Standard</span>
            </div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-border-hairline">
            {COMPARISON_DATA.map((row, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-border-hairline text-xs sm:text-[13px] hover:bg-canvas-subtle/30 transition-colors"
              >
                {/* Traditional Side (Left) */}
                <div className="p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted font-semibold">
                        {row.category}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-canvas-muted border border-border-hairline text-ink-muted text-[10px] font-mono">
                        {row.traditional.indicator}
                      </span>
                    </div>
                    <h4 className="font-semibold text-ink-primary text-sm mb-1.5 flex items-center gap-1.5">
                      <XCircle className="w-3.5 h-3.5 text-ink-muted flex-shrink-0" />
                      <span>{row.traditional.headline}</span>
                    </h4>
                    <p className="text-xs text-ink-secondary leading-relaxed">
                      {row.traditional.description}
                    </p>
                  </div>
                </div>

                {/* Aarohan Side (Right) */}
                <div className="p-6 flex flex-col justify-between bg-white">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-ink-primary font-semibold">
                        {row.category}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-accent-emeraldBg border border-accent-emeraldBorder text-accent-emerald text-[10px] font-mono font-medium">
                        {row.aarohan.indicator}
                      </span>
                    </div>
                    <h4 className="font-semibold text-ink-primary text-sm mb-1.5 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent-emerald flex-shrink-0" />
                      <span>{row.aarohan.headline}</span>
                    </h4>
                    <p className="text-xs text-ink-secondary leading-relaxed">
                      {row.aarohan.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Table Strip */}
          <div className="p-4 bg-canvas-subtle border-t border-border-hairline flex flex-wrap items-center justify-between text-xs text-ink-secondary">
            <span className="font-mono text-[11px] text-ink-muted">
              Benchmark source: 1,420+ senior engineering evaluations conducted across US & EU tech hubs.
            </span>
            <span className="font-mono text-[11px] text-accent-emerald font-medium">
              4.9x faster time-to-offer with auditable confidence
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
