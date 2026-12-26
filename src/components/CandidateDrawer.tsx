import React from 'react';
import {
  X,
  ShieldCheck,
  Check,
  AlertTriangle,
  ArrowRight,
  Copy
} from 'lucide-react';
import { Candidate } from '../types';

interface CandidateDrawerProps {
  candidate: Candidate | null;
  isOpen: boolean;
  onClose: () => void;
}

export const CandidateDrawer: React.FC<CandidateDrawerProps> = ({
  candidate,
  isOpen,
  onClose,
}) => {
  if (!isOpen || !candidate) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/30 backdrop-blur-[2px] transition-opacity duration-200"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-2xl bg-white border-l border-border-hairline shadow-2xl flex flex-col justify-between overflow-y-auto">
          {/* Header */}
          <div className="p-6 border-b border-border-hairline bg-canvas-subtle/80 sticky top-0 z-10">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-ink-muted">CANDIDATE DOSSIER</span>
                <span className="text-border-dark">•</span>
                <span className="font-mono text-xs font-semibold text-ink-primary">{candidate.id}</span>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded text-ink-muted hover:text-ink-primary hover:bg-canvas-muted transition-colors"
                aria-label="Close drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <h3 className="text-xl font-bold text-ink-primary tracking-tight">
                    {candidate.name}
                  </h3>
                  <span className="px-2 py-0.5 rounded bg-accent-emeraldBg border border-accent-emeraldBorder text-accent-emerald text-xs font-mono font-medium flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {candidate.status}
                  </span>
                </div>
                <p className="text-xs text-ink-secondary mt-1">
                  {candidate.role} • <span className="font-mono">{candidate.experienceLevel} Level</span>
                </p>
                <p className="text-xs text-ink-muted font-mono mt-0.5">
                  Task: {candidate.taskName}
                </p>
              </div>

              {/* Score Box */}
              <div className="text-right flex-shrink-0">
                <div className="text-2xl font-bold font-mono text-ink-primary">
                  {candidate.overallScore} <span className="text-xs font-normal text-ink-muted">/ 10</span>
                </div>
                <div className="text-[11px] font-mono text-accent-emerald font-medium">
                  {candidate.testCount.passed}/{candidate.testCount.total} tests passing
                </div>
              </div>
            </div>
          </div>

          {/* Drawer Body */}
          <div className="p-6 space-y-6 flex-1 text-left">
            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 rounded border border-border-hairline bg-canvas-subtle font-mono">
                <div className="text-[10px] text-ink-muted uppercase">Duration</div>
                <div className="text-base font-semibold text-ink-primary mt-0.5">{candidate.durationMinutes}m</div>
                <div className="text-[10px] text-ink-muted">Budget: 90m</div>
              </div>

              <div className="p-3 rounded border border-border-hairline bg-canvas-subtle font-mono">
                <div className="text-[10px] text-ink-muted uppercase">AI Scrutiny</div>
                <div className="text-base font-semibold text-accent-emerald mt-0.5">{candidate.aiScrutinyScore}%</div>
                <div className="text-[10px] text-ink-muted">0% blind acceptance</div>
              </div>

              <div className="p-3 rounded border border-border-hairline bg-canvas-subtle font-mono">
                <div className="text-[10px] text-ink-muted uppercase">Unit & Stress Tests</div>
                <div className="text-base font-semibold text-ink-primary mt-0.5">
                  {candidate.testCount.passed}/{candidate.testCount.total}
                </div>
                <div className="text-[10px] text-accent-emerald">100% assertions ok</div>
              </div>
            </div>

            {/* Verified Verifications Tags */}
            <div>
              <div className="text-xs font-mono uppercase text-ink-muted tracking-wider mb-2 font-medium">
                VERIFIED ACTIONS
              </div>
              <div className="flex flex-wrap gap-2">
                {candidate.verifications.map((v, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-canvas-subtle border border-border-hairline text-xs font-mono text-ink-primary"
                  >
                    <Check className="w-3 h-3 text-accent-emerald stroke-[2.5]" />
                    {v}
                  </span>
                ))}
              </div>
            </div>

            {/* Architectural Highlights */}
            <div>
              <div className="text-xs font-mono uppercase text-ink-muted tracking-wider mb-2 font-medium">
                KEY ARCHITECTURAL DECISIONS & HIGHLIGHTS
              </div>
              <ul className="space-y-2">
                {candidate.highlights.map((h, i) => (
                  <li key={i} className="text-xs text-ink-secondary flex items-start gap-2 bg-canvas-subtle p-2.5 rounded border border-border-hairline leading-relaxed">
                    <span className="font-mono text-ink-muted text-[11px] mt-0.5">0{i + 1}.</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Key Tradeoff */}
            <div className="p-3.5 rounded bg-amber-50/50 border border-amber-200/70 text-xs">
              <div className="font-semibold text-amber-900 mb-1 flex items-center gap-1.5 font-mono text-[11.5px]">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                CONSCIOUS ARCHITECTURAL TRADEOFF
              </div>
              <p className="text-amber-800 leading-relaxed font-sans">
                {candidate.keyTradeoff}
              </p>
            </div>

            {/* 4-Layer Rubric Evaluation */}
            <div>
              <div className="text-xs font-mono uppercase text-ink-muted tracking-wider mb-3 font-medium">
                4-LAYER RUBRIC BREAKDOWN
              </div>
              <div className="space-y-3">
                {candidate.scorecardLayers.map((layer) => (
                  <div key={layer.id} className="p-3.5 rounded border border-border-hairline bg-white">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-ink-muted">{layer.layerNumber}</span>
                        <span className="text-xs font-semibold text-ink-primary">{layer.title}</span>
                      </div>
                      <span className="font-mono text-xs font-bold text-ink-primary">
                        {layer.score} / 10
                      </span>
                    </div>

                    {/* Minimal horizontal bar meter */}
                    <div className="w-full h-1.5 bg-canvas-muted rounded-full overflow-hidden mb-2">
                      <div
                        className="h-full bg-ink-primary rounded-full transition-all duration-300"
                        style={{ width: `${(layer.score / 10) * 100}%` }}
                      />
                    </div>

                    <p className="text-[11.5px] text-ink-secondary mb-2">{layer.summary}</p>

                    <div className="pt-2 border-t border-border-hairline/70 space-y-1">
                      {layer.rubricEvidence.map((ev, ei) => (
                        <div key={ei} className="text-[11px] text-ink-muted font-mono flex items-start gap-1.5">
                          <span className="text-accent-emerald">•</span>
                          <span>{ev}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Session Logs */}
            <div>
              <div className="text-xs font-mono uppercase text-ink-muted tracking-wider mb-3 font-medium">
                OBSERVED SESSION LOG TIMELINE
              </div>
              <div className="space-y-2 font-mono text-xs">
                {candidate.logs.map((log) => (
                  <div key={log.id} className="p-2.5 rounded bg-canvas-subtle border border-border-hairline flex items-start gap-3">
                    <span className="text-ink-muted text-[11px] mt-0.5">{log.timestamp}</span>
                    <div className="flex-1 font-sans">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="font-semibold text-ink-primary text-xs">{log.label}</span>
                        <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded border ${
                          log.status === 'verified'
                            ? 'bg-accent-emeraldBg text-accent-emerald border-accent-emeraldBorder'
                            : log.status === 'checked_ai'
                            ? 'bg-amber-50 text-amber-700 border-amber-200'
                            : 'bg-canvas-muted text-ink-muted border-border-hairline'
                        }`}>
                          {log.statusText}
                        </span>
                      </div>
                      <p className="text-[11.5px] text-ink-secondary leading-normal">{log.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Drawer Footer Actions */}
          <div className="p-4 border-t border-border-hairline bg-canvas-subtle flex items-center justify-between gap-3 sticky bottom-0">
            <button
              onClick={() => {
                navigator.clipboard?.writeText(JSON.stringify(candidate, null, 2));
                alert(`Exported candidate evidence dossier for ${candidate.name}`);
              }}
              className="px-3 py-1.5 rounded border border-border-hairline bg-white text-xs font-mono text-ink-secondary hover:text-ink-primary flex items-center gap-1.5"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Copy dossier JSON</span>
            </button>

            <button
              onClick={() => {
                alert(`Proceeding ${candidate.name} to Hiring Manager Round`);
                onClose();
              }}
              className="px-4 py-1.5 rounded bg-ink-primary text-white text-xs font-medium hover:bg-ink-secondary transition-colors flex items-center gap-1.5"
            >
              <span>Advance to Team Round</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
