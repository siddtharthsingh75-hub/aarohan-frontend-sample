import React from 'react';
import { Candidate } from '../types';

interface ScorecardTabProps {
  candidate: Candidate;
}

export const ScorecardTab: React.FC<ScorecardTabProps> = ({ candidate }) => {
  return (
    <div className="space-y-6 text-left">
      {/* Overview summary banner */}
      <div className="p-5 rounded-lg bg-canvas-subtle border border-border-hairline flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-ink-muted mb-1">
            EVALUATION SUMMARY & FIT SCORE
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold font-mono text-ink-primary tracking-tight">
              {candidate.overallScore}
            </span>
            <span className="text-sm font-mono text-ink-muted">/ 10.0 (Weighted Average)</span>
            <span className="px-2 py-0.5 rounded bg-accent-emeraldBg border border-accent-emeraldBorder text-accent-emerald text-xs font-mono font-medium">
              Rank: Top 1.8%
            </span>
          </div>
          <p className="text-xs text-ink-secondary mt-1.5 max-w-xl">
            Candidate scored in the 98th percentile across distributed state understanding and autonomous bug correction under AI suggestions.
          </p>
        </div>

        {/* Quick layer pills */}
        <div className="flex flex-col sm:flex-row gap-2 font-mono text-xs">
          <div className="px-3 py-2 rounded bg-white border border-border-hairline">
            <span className="text-ink-muted block text-[10px]">TOTAL TESTS</span>
            <span className="font-semibold text-accent-emerald">{candidate.testCount.passed} of {candidate.testCount.total} Passed</span>
          </div>
          <div className="px-3 py-2 rounded bg-white border border-border-hairline">
            <span className="text-ink-muted block text-[10px]">EVALUATION STATUS</span>
            <span className="font-semibold text-ink-primary">Strong Hire (Staff)</span>
          </div>
        </div>
      </div>

      {/* 4-Layer CareerID-Style Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {candidate.scorecardLayers.map((layer) => (
          <div
            key={layer.id}
            className="border border-border-hairline rounded-lg bg-white p-5 flex flex-col justify-between shadow-crisp"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold px-1.5 py-0.5 rounded bg-canvas-subtle border border-border-hairline text-ink-secondary">
                    {layer.layerNumber}
                  </span>
                  <h4 className="text-sm font-semibold text-ink-primary">
                    {layer.title}
                  </h4>
                </div>
                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="text-ink-muted text-[11px]">Weight {layer.weight}</span>
                  <span className="font-bold text-ink-primary text-sm">{layer.score}</span>
                  <span className="text-ink-muted text-[11px]">/ 10</span>
                </div>
              </div>

              {/* Minimal horizontal bar meter */}
              <div className="w-full h-2 bg-canvas-muted rounded-full overflow-hidden mb-3.5">
                <div
                  className="h-full bg-ink-primary rounded-full transition-all duration-300"
                  style={{ width: `${(layer.score / layer.maxScore) * 100}%` }}
                />
              </div>

              {/* Summary description */}
              <p className="text-xs text-ink-secondary leading-relaxed mb-4">
                {layer.summary}
              </p>

              {/* Metrics row */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                {layer.metrics.map((m, idx) => (
                  <div key={idx} className="p-2 rounded bg-canvas-subtle border border-border-hairline">
                    <span className="text-[10px] text-ink-muted block truncate font-mono">
                      {m.label}
                    </span>
                    <span className={`text-[11.5px] font-mono font-medium block mt-0.5 truncate ${
                      m.status === 'pass' ? 'text-ink-primary' : m.status === 'flag' ? 'text-accent-amber font-semibold' : 'text-ink-secondary'
                    }`}>
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Rubric Citations */}
            <div className="pt-3 border-t border-border-hairline space-y-1.5 font-mono text-[11px]">
              <span className="text-[10px] uppercase tracking-wider text-ink-muted block font-semibold">
                AUDITED EVIDENCE CITATIONS
              </span>
              {layer.rubricEvidence.map((ev, idx) => (
                <div key={idx} className="flex items-start gap-1.5 text-ink-secondary leading-normal">
                  <span className="text-accent-emerald flex-shrink-0">•</span>
                  <span>{ev}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
