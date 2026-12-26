import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);

  return (
    <section id="how-it-works" className="py-20 md:py-28 border-b border-border-hairline bg-canvas-subtle">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-14 text-left">
          <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted mb-2 font-semibold">
            METHODOLOGY
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-primary mb-3">
            Evidence-based evaluation in three deterministic steps
          </h2>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            Replace subjective interview debates with reproducible work logs. We observe how engineers debug, design, and critically steer AI under realistic constraints.
          </p>
        </div>

        {/* 3-Step Horizontal Grid with hairline dividers */}
        <div className="border border-border-hairline rounded-lg bg-white overflow-hidden shadow-subtle">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border-hairline">
            {/* Step 01 */}
            <div
              onClick={() => setActiveStep(1)}
              className={`p-7 flex flex-col justify-between cursor-pointer transition-colors ${
                activeStep === 1 ? 'bg-canvas-subtle/50' : 'hover:bg-canvas-subtle/30'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-2xl font-bold text-ink-primary tracking-tight">01</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white border border-border-hairline text-ink-secondary uppercase">
                    Setup in 60s
                  </span>
                </div>

                <h3 className="text-base font-semibold text-ink-primary mb-2">
                  Real-world task
                </h3>
                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed mb-6">
                  Paste a JD or pick a repo-backed simulation with noisy specs and an optional AI assistant. Pre-configured with realistic bugs, legacy code, and tests.
                </p>
              </div>

              {/* Step 1 Visual Micro-preview */}
              <div className="rounded border border-border-hairline bg-white p-3 space-y-2 text-left font-mono text-xs">
                <div className="flex items-center justify-between text-[11px] text-ink-muted pb-1.5 border-b border-border-hairline">
                  <span>Template Library</span>
                  <span className="text-accent-emerald">Ready</span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between p-1.5 rounded bg-canvas-subtle text-[11px] text-ink-primary">
                    <span className="truncate">Distributed Rate Limiter (Redis)</span>
                    <span className="text-ink-muted text-[10px]">75m</span>
                  </div>
                  <div className="flex items-center justify-between p-1.5 rounded bg-white border border-border-hairline text-[11px] text-ink-secondary">
                    <span className="truncate">Optimistic UI & WebSocket Sync</span>
                    <span className="text-ink-muted text-[10px]">60m</span>
                  </div>
                  <div className="flex items-center justify-between p-1.5 rounded bg-white border border-border-hairline text-[11px] text-ink-secondary">
                    <span className="truncate">Zero-Alloc TCP Packet Framer</span>
                    <span className="text-ink-muted text-[10px]">80m</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 02 */}
            <div
              onClick={() => setActiveStep(2)}
              className={`p-7 flex flex-col justify-between cursor-pointer transition-colors ${
                activeStep === 2 ? 'bg-canvas-subtle/50' : 'hover:bg-canvas-subtle/30'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-2xl font-bold text-ink-primary tracking-tight">02</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-accent-emeraldBg border border-accent-emeraldBorder text-accent-emerald uppercase font-medium">
                    No Surveillance
                  </span>
                </div>

                <h3 className="text-base font-semibold text-ink-primary mb-2">
                  Observed execution
                </h3>
                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed mb-6">
                  Every check, edit, prompt, and tradeoff is logged against your must-have rubric—no webcam surveillance, screen recordings, or invasive spyware.
                </p>
              </div>

              {/* Step 2 Visual Micro-preview */}
              <div className="rounded border border-border-hairline bg-white p-3 space-y-2 text-left font-mono text-xs">
                <div className="flex items-center justify-between text-[11px] text-ink-muted pb-1.5 border-b border-border-hairline">
                  <span>Audited Event Stream</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald" />
                </div>
                <div className="space-y-1.5 text-[11px]">
                  <div className="flex items-center gap-2 text-ink-secondary">
                    <span className="text-ink-muted text-[10px]">00:11:40</span>
                    <span className="truncate">Prompted AI for token bucket</span>
                  </div>
                  <div className="flex items-center gap-2 text-accent-emerald bg-accent-emeraldBg/40 px-1.5 py-0.5 rounded">
                    <span className="text-[10px]">00:14:18</span>
                    <span className="truncate font-medium">Caught AI race flaw & fixed</span>
                  </div>
                  <div className="flex items-center gap-2 text-ink-secondary">
                    <span className="text-ink-muted text-[10px]">00:26:10</span>
                    <span className="truncate">Passed 15/15 unit & stress tests</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 03 */}
            <div
              onClick={() => setActiveStep(3)}
              className={`p-7 flex flex-col justify-between cursor-pointer transition-colors ${
                activeStep === 3 ? 'bg-canvas-subtle/50' : 'hover:bg-canvas-subtle/30'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-2xl font-bold text-ink-primary tracking-tight">03</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-ink-primary text-white uppercase font-medium">
                    Evidence Citations
                  </span>
                </div>

                <h3 className="text-base font-semibold text-ink-primary mb-2">
                  Evidence-backed shortlist
                </h3>
                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed mb-6">
                  Candidates ranked with clickable citations linking every rubric conclusion directly to their session log, git diff, and execution trace.
                </p>
              </div>

              {/* Step 3 Visual Micro-preview */}
              <div className="rounded border border-border-hairline bg-white p-3 space-y-2 text-left font-mono text-xs">
                <div className="flex items-center justify-between text-[11px] text-ink-muted pb-1.5 border-b border-border-hairline">
                  <span>Candidate Dossier</span>
                  <span className="font-bold text-ink-primary">9.4 / 10</span>
                </div>
                <div className="p-2 rounded bg-canvas-subtle text-[11px] space-y-1 font-sans">
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="text-ink-secondary">Elena Rostova</span>
                    <span className="text-accent-emerald font-semibold">Shortlist</span>
                  </div>
                  <div className="text-[11px] text-ink-secondary leading-tight">
                    "Understood distributed state constraints. Replaced naive Redis with atomic Lua script [cite: log#3, commit#89f]."
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Banner inside the grid */}
          <div className="px-6 py-3.5 bg-canvas-subtle border-t border-border-hairline flex flex-wrap items-center justify-between text-xs text-ink-secondary">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-accent-emerald" />
              <span>Full compliance with privacy standards: candidate code is executed in ephemeral, isolated firecracker microVMs.</span>
            </div>
            <div className="font-mono text-[11px] text-ink-muted">
              Zero persistent data leakage
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
