import React, { useState } from 'react';
import { X, Check, ArrowRight } from 'lucide-react';

interface AssessmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AssessmentModal: React.FC<AssessmentModalProps> = ({ isOpen, onClose }) => {
  const [selectedRole, setSelectedRole] = useState('distributed');
  const [aiEnabled, setAiEnabled] = useState(true);
  const [injectBug, setInjectBug] = useState(true);
  const [timeBudget, setTimeBudget] = useState('75');
  const [deployed, setDeployed] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-xl bg-white border border-border-hairline rounded-lg shadow-2xl overflow-hidden z-10 text-left">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-border-hairline bg-canvas-subtle/80 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">SIMULATION BUILDER</span>
              <span className="text-border-dark">•</span>
              <span className="font-mono text-xs text-accent-emerald">v2.4 Runner</span>
            </div>
            <h3 className="text-base font-bold text-ink-primary tracking-tight mt-0.5">
              Create a new technical assessment
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-ink-muted hover:text-ink-primary hover:bg-canvas-muted"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-5 text-xs">
          {deployed ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-accent-emeraldBg border border-accent-emeraldBorder text-accent-emerald flex items-center justify-center mx-auto">
                <Check className="w-6 h-6 stroke-[2.5]" />
              </div>
              <div>
                <h4 className="text-base font-bold text-ink-primary">Simulation MicroVM Deployed</h4>
                <p className="text-xs text-ink-secondary mt-1 max-w-sm mx-auto">
                  Isolated environment #sim-9841 initialized with pre-warmed repository, tests, and audited AI telemetry logger.
                </p>
              </div>
              <div className="p-3 bg-canvas-subtle rounded border border-border-hairline font-mono text-[11px] text-ink-primary max-w-md mx-auto truncate">
                https://eval.aarohan.dev/session/sim-9841-e940
              </div>
              <div className="pt-2">
                <button
                  onClick={() => {
                    setDeployed(false);
                    onClose();
                  }}
                  className="px-4 py-2 rounded bg-ink-primary text-white font-medium hover:bg-ink-secondary transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Step 1: Select Simulation Repo Template */}
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted font-semibold mb-2">
                  1. SELECT REPOSITORY WORKSPACE
                </label>
                <div className="space-y-2">
                  <div
                    onClick={() => setSelectedRole('distributed')}
                    className={`p-3 rounded border cursor-pointer transition-colors ${
                      selectedRole === 'distributed'
                        ? 'border-ink-primary bg-canvas-subtle/80'
                        : 'border-border-hairline hover:bg-canvas-subtle/40'
                    }`}
                  >
                    <div className="flex items-center justify-between font-medium text-ink-primary mb-0.5">
                      <span className="font-semibold">Distributed Rate Limiter & Token Bucket</span>
                      <span className="font-mono text-[10px] text-ink-muted">TypeScript + Redis</span>
                    </div>
                    <p className="text-[11.5px] text-ink-secondary">
                      Tests concurrency locks, Lua scripting, memory bounds, and adversarial jitter testing.
                    </p>
                  </div>

                  <div
                    onClick={() => setSelectedRole('fullstack')}
                    className={`p-3 rounded border cursor-pointer transition-colors ${
                      selectedRole === 'fullstack'
                        ? 'border-ink-primary bg-canvas-subtle/80'
                        : 'border-border-hairline hover:bg-canvas-subtle/40'
                    }`}
                  >
                    <div className="flex items-center justify-between font-medium text-ink-primary mb-0.5">
                      <span className="font-semibold">Optimistic UI with Conflict Resolution</span>
                      <span className="font-mono text-[10px] text-ink-muted">React 18 + WebSockets</span>
                    </div>
                    <p className="text-[11.5px] text-ink-secondary">
                      Tests client-side rollback queues, CRDT vector clocks, and zero-flicker reconciliation.
                    </p>
                  </div>

                  <div
                    onClick={() => setSelectedRole('backend')}
                    className={`p-3 rounded border cursor-pointer transition-colors ${
                      selectedRole === 'backend'
                        ? 'border-ink-primary bg-canvas-subtle/80'
                        : 'border-border-hairline hover:bg-canvas-subtle/40'
                    }`}
                  >
                    <div className="flex items-center justify-between font-medium text-ink-primary mb-0.5">
                      <span className="font-semibold">Event-Driven Payment Webhook Ingestion</span>
                      <span className="font-mono text-[10px] text-ink-muted">Node.js + PostgreSQL</span>
                    </div>
                    <p className="text-[11.5px] text-ink-secondary">
                      Tests transactional outbox pattern, HMAC signature safety, and deduplication idempotency.
                    </p>
                  </div>
                </div>
              </div>

              {/* Step 2: AI Telemetry Configuration */}
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted font-semibold mb-2">
                  2. AI CO-PILOT CONFIGURATION
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="p-3 rounded border border-border-hairline bg-canvas-subtle flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={aiEnabled}
                      onChange={(e) => setAiEnabled(e.target.checked)}
                      className="mt-0.5 rounded border-border-hairline"
                    />
                    <div>
                      <span className="font-semibold text-ink-primary block">Enable Sandboxed AI</span>
                      <span className="text-[11px] text-ink-secondary block mt-0.5">
                        Log full prompt & suggestion telemetry
                      </span>
                    </div>
                  </label>

                  <label className="p-3 rounded border border-border-hairline bg-canvas-subtle flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={injectBug}
                      onChange={(e) => setInjectBug(e.target.checked)}
                      className="mt-0.5 rounded border-border-hairline"
                    />
                    <div>
                      <span className="font-semibold text-ink-primary block">Subtle Flaw Injection</span>
                      <span className="text-[11px] text-ink-secondary block mt-0.5">
                        Tests if candidate audits generated code
                      </span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Step 3: Duration & Budget */}
              <div className="flex items-center justify-between p-3 rounded border border-border-hairline bg-canvas-subtle">
                <div>
                  <span className="font-semibold text-ink-primary block">Candidate Time Bounding</span>
                  <span className="text-[11px] text-ink-secondary">Hard stop to prevent 15-hour take-home burnout</span>
                </div>
                <div className="flex items-center gap-1 font-mono">
                  <select
                    value={timeBudget}
                    onChange={(e) => setTimeBudget(e.target.value)}
                    className="p-1 border border-border-hairline rounded bg-white font-medium text-xs text-ink-primary focus:outline-none"
                  >
                    <option value="60">60 mins</option>
                    <option value="75">75 mins</option>
                    <option value="90">90 mins</option>
                  </select>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded text-xs font-medium text-ink-secondary hover:text-ink-primary"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => setDeployed(true)}
                  className="px-4 py-2 rounded bg-ink-primary text-white text-xs font-medium hover:bg-ink-secondary transition-colors flex items-center gap-1.5 shadow-crisp"
                >
                  <span>Launch Simulation MicroVM</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
