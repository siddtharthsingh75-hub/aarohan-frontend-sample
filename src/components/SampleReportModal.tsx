import React from 'react';
import { X, ShieldCheck, Printer } from 'lucide-react';
import { MOCK_CANDIDATES } from '../data/mockData';

interface SampleReportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SampleReportModal: React.FC<SampleReportModalProps> = ({ isOpen, onClose }) => {
  const candidate = MOCK_CANDIDATES[0]; // Elena Rostova

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-3xl bg-white border border-border-hairline rounded-lg shadow-2xl overflow-hidden z-10 text-left max-h-[90vh] flex flex-col justify-between">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-border-hairline bg-canvas-subtle/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded bg-ink-primary flex items-center justify-center text-white text-[11px] font-mono">
              ▲
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold text-ink-primary">AAROHAN VERIFIED DOSSIER</span>
                <span className="text-border-dark">•</span>
                <span className="font-mono text-xs text-ink-muted">REPORT #AR-9402</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="px-2.5 py-1 rounded border border-border-hairline bg-white text-xs font-mono text-ink-secondary hover:text-ink-primary flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded text-ink-muted hover:text-ink-primary hover:bg-canvas-muted"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs text-ink-secondary">
          {/* Candidate Card */}
          <div className="p-5 rounded-lg border border-border-hairline bg-canvas-subtle/50 flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="text-lg font-bold text-ink-primary tracking-tight">{candidate.name}</h2>
                <span className="px-2 py-0.5 rounded bg-accent-emeraldBg border border-accent-emeraldBorder text-accent-emerald text-xs font-mono font-medium flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Verified Shortlist
                </span>
              </div>
              <p className="text-xs text-ink-secondary mt-1">
                Target Role: <strong className="text-ink-primary font-medium">{candidate.role}</strong> ({candidate.experienceLevel})
              </p>
              <p className="text-xs text-ink-muted font-mono mt-0.5">
                Evaluation Task: {candidate.taskName} (72m logged)
              </p>
            </div>

            <div className="text-right font-mono">
              <div className="text-2xl font-bold text-ink-primary">9.4 <span className="text-xs font-normal text-ink-muted">/ 10</span></div>
              <div className="text-xs text-accent-emerald font-semibold">15/15 Tests Passing</div>
              <div className="text-[10px] text-ink-muted">AI Vetting: 94%</div>
            </div>
          </div>

          {/* Hiring Committee Verdict */}
          <div className="p-4 rounded border border-accent-emeraldBorder bg-accent-emeraldBg/30 text-ink-primary">
            <div className="font-semibold text-xs text-accent-emerald uppercase tracking-wider font-mono mb-1">
              CONSENSUS HIRING RECOMMENDATION: STRONG HIRE
            </div>
            <p className="leading-relaxed text-xs text-ink-secondary">
              Elena demonstrated top-tier engineering discipline. When presented with ambiguous distributed state requirements, she evaluated tradeoffs between Redis EVALSHA versus multi-command locks, chose memory-bounded ZADD pruning, and independently identified a race condition in Copilot's suggested code within 82 seconds.
            </p>
          </div>

          {/* 4-Layer Rubric Matrix */}
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-ink-muted font-semibold mb-3">
              EVALUATION SCORECARD BREAKDOWN
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {candidate.scorecardLayers.map((l) => (
                <div key={l.id} className="p-3.5 rounded border border-border-hairline bg-white">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-ink-primary">{l.title}</span>
                    <span className="font-mono font-bold text-ink-primary">{l.score} / 10</span>
                  </div>
                  <div className="w-full h-1.5 bg-canvas-muted rounded-full overflow-hidden mb-2">
                    <div className="h-full bg-ink-primary rounded-full" style={{ width: `${(l.score / 10) * 100}%` }} />
                  </div>
                  <p className="text-[11.5px] text-ink-secondary leading-normal">{l.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Audit Citations */}
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-ink-muted font-semibold mb-2">
              AUDITABLE GIT & TELEMETRY CITATIONS
            </div>
            <div className="p-3 rounded border border-border-hairline bg-canvas-subtle font-mono text-[11px] space-y-1.5">
              <div className="flex items-center justify-between text-ink-secondary">
                <span>Commit #3b91a: Atomic Lua sliding window implementation</span>
                <span className="text-accent-emerald font-semibold">Verified</span>
              </div>
              <div className="flex items-center justify-between text-ink-secondary">
                <span>AI Prompt Log #2: Copilot non-atomic TTL flaw caught</span>
                <span className="text-accent-amber font-semibold">Flagged & Repaired</span>
              </div>
              <div className="flex items-center justify-between text-ink-secondary">
                <span>Test Suite: 50 concurrent client threads stress verified</span>
                <span className="text-accent-emerald font-semibold">15/15 Pass (1.42s)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border-hairline bg-canvas-subtle flex items-center justify-between">
          <span className="text-[11px] font-mono text-ink-muted">
            SHA256: 7f8a92b1049281c70e2819bc91a4e109
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded bg-ink-primary text-white text-xs font-medium hover:bg-ink-secondary"
          >
            Close Report
          </button>
        </div>
      </div>
    </div>
  );
};
