import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HeroProductPreview } from './HeroProductPreview';

interface HeroProps {
  onCreateAssessment: () => void;
  onViewSampleReport: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onCreateAssessment, onViewSampleReport }) => {
  return (
    <section className="relative pt-12 pb-20 md:pt-18 md:pb-28 border-b border-border-hairline overflow-hidden">
      {/* Subtle Swiss grid background pattern */}
      <div className="absolute inset-0 swiss-grid-bg opacity-40 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Top pill badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-border-hairline bg-canvas-subtle mb-6 text-xs text-ink-secondary">
          <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald inline-block" />
          <span className="font-mono text-[11px] font-medium text-ink-primary">EVIDENCE-BASED HIRING</span>
          <span className="text-border-dark">•</span>
          <span className="text-ink-muted">Say goodbye to LeetCode trivia & inflated CVs</span>
        </div>

        {/* Hero Headline & Subheading */}
        <div className="max-w-3xl mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-ink-primary leading-[1.12] mb-5">
            Stop reading polished resumes.{' '}
            <span className="text-ink-secondary font-medium block sm:inline">
              Watch how candidates actually work.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl font-normal">
            Aarohan runs bounded, production-grade work simulations with real codebases, noisy requirements, and sandboxed AI. Every decision, test run, and tradeoff is audited into an evidence-backed shortlist.
          </p>
        </div>

        {/* Two CTAs only */}
        <div className="flex flex-wrap items-center gap-3.5 mb-14">
          <button
            onClick={onCreateAssessment}
            className="h-11 px-5 rounded-[5px] bg-ink-primary text-white text-[13.5px] font-medium hover:bg-ink-secondary transition-colors duration-150 flex items-center gap-2 shadow-crisp"
          >
            <span>Create an assessment</span>
            <ArrowRight className="w-4 h-4 opacity-90" />
          </button>

          <button
            onClick={onViewSampleReport}
            className="h-11 px-5 rounded-[5px] bg-white border border-border-hairline text-ink-primary text-[13.5px] font-medium hover:bg-canvas-subtle transition-colors duration-150 flex items-center gap-2"
          >
            <span>View sample report</span>
            <ArrowUpRight className="w-4 h-4 text-ink-muted" />
          </button>

          <div className="hidden sm:flex items-center gap-2 text-xs text-ink-muted ml-2 font-mono">
            <span className="text-ink-primary font-medium">60–90m</span> candidate time
            <span className="text-border-dark">•</span>
            <span className="text-ink-primary font-medium">0s</span> local setup
          </div>
        </div>

        {/* Centerpiece: Hero Product Preview */}
        <div className="relative">
          <HeroProductPreview />
        </div>

        {/* Trust & Evidence Footnote Strip */}
        <div className="mt-12 pt-8 border-t border-border-hairline grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted mb-1">EVALUATION METRIC</div>
            <div className="text-lg font-bold font-mono text-ink-primary">1,420+</div>
            <p className="text-xs text-ink-secondary mt-0.5">Vetted senior engineers placed with auditable logs</p>
          </div>

          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted mb-1">AI TELEMETRY</div>
            <div className="text-lg font-bold font-mono text-ink-primary">100% Audited</div>
            <p className="text-xs text-ink-secondary mt-0.5">Logs whether candidates blindly paste or verify flaws</p>
          </div>

          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted mb-1">CANDIDATE DROP-OFF</div>
            <div className="text-lg font-bold font-mono text-accent-emerald">&lt; 8.2%</div>
            <p className="text-xs text-ink-secondary mt-0.5">Versus 65%+ on traditional 12-hour take-homes</p>
          </div>

          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted mb-1">REVIEW EFFORT</div>
            <div className="text-lg font-bold font-mono text-ink-primary">5 mins / report</div>
            <p className="text-xs text-ink-secondary mt-0.5">Direct citations linking rubric scores to git diffs</p>
          </div>
        </div>
      </div>
    </section>
  );
};
