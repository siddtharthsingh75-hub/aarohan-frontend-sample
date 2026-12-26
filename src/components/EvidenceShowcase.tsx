import React, { useState } from 'react';
import {
  History,
  Layers,
  Users
} from 'lucide-react';
import { MOCK_CANDIDATES } from '../data/mockData';
import { Candidate } from '../types';
import { SimulationLogTab } from './SimulationLogTab';
import { ScorecardTab } from './ScorecardTab';
import { ShortlistTableTab } from './ShortlistTableTab';
import { CandidateDrawer } from './CandidateDrawer';

type ActiveTab = 'log' | 'scorecard' | 'shortlist';

export const EvidenceShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('log');
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate>(MOCK_CANDIDATES[0]);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [drawerCandidate, setDrawerCandidate] = useState<Candidate | null>(null);

  const handleOpenDrawer = (candidate: Candidate) => {
    setDrawerCandidate(candidate);
    setDrawerOpen(true);
  };

  return (
    <section id="evidence" className="py-20 md:py-28 border-b border-border-hairline bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4 text-left">
          <div className="max-w-2xl">
            <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted mb-2 font-semibold">
              PRODUCT DEMO & EVIDENCE ENGINE
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-primary mb-3">
              Explore the evidence-backed evaluation workflow
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Toggle between raw simulation execution logs, multi-layer rubrics, and the final shortlisting table. Every metric links back to code and test telemetry.
            </p>
          </div>

          {/* Quick Active Candidate Selector */}
          <div className="flex items-center gap-2 p-1.5 rounded-lg border border-border-hairline bg-canvas-subtle font-mono text-xs">
            <span className="text-ink-muted pl-2 text-[11px]">ACTIVE PROFILE:</span>
            <select
              value={selectedCandidate.id}
              onChange={(e) => {
                const found = MOCK_CANDIDATES.find((c) => c.id === e.target.value);
                if (found) setSelectedCandidate(found);
              }}
              className="bg-white border border-border-hairline rounded px-2.5 py-1 text-ink-primary font-medium text-xs focus:outline-none"
            >
              {MOCK_CANDIDATES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.role.split(' ')[0]} - {c.overallScore}/10)
                </option>
              ))}
            </select>
            <button
              onClick={() => handleOpenDrawer(selectedCandidate)}
              className="px-2.5 py-1 rounded bg-ink-primary text-white text-xs hover:bg-ink-secondary transition-colors"
            >
              Dossier
            </button>
          </div>
        </div>

        {/* 3-Tab Master Nav Header */}
        <div className="border border-border-hairline rounded-lg bg-canvas-subtle p-1.5 flex flex-wrap items-center justify-between gap-2 mb-6">
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setActiveTab('log')}
              className={`px-4 py-2 rounded-[5px] text-xs sm:text-[13px] font-medium transition-all flex items-center gap-2 ${
                activeTab === 'log'
                  ? 'bg-white text-ink-primary border border-border-hairline shadow-crisp font-semibold'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              <History className="w-3.5 h-3.5" />
              <span>Simulation Log</span>
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-canvas-subtle border border-border-hairline text-ink-muted hidden sm:inline-block">
                WorkProbe style
              </span>
            </button>

            <button
              onClick={() => setActiveTab('scorecard')}
              className={`px-4 py-2 rounded-[5px] text-xs sm:text-[13px] font-medium transition-all flex items-center gap-2 ${
                activeTab === 'scorecard'
                  ? 'bg-white text-ink-primary border border-border-hairline shadow-crisp font-semibold'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Multi-Layer Scorecard</span>
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-canvas-subtle border border-border-hairline text-ink-muted hidden sm:inline-block">
                CareerID style
              </span>
            </button>

            <button
              onClick={() => setActiveTab('shortlist')}
              className={`px-4 py-2 rounded-[5px] text-xs sm:text-[13px] font-medium transition-all flex items-center gap-2 ${
                activeTab === 'shortlist'
                  ? 'bg-white text-ink-primary border border-border-hairline shadow-crisp font-semibold'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Shortlist Table</span>
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-canvas-subtle border border-border-hairline text-ink-muted hidden sm:inline-block">
                Second Talent style
              </span>
            </button>
          </div>

          {/* Quick info right side */}
          <div className="hidden lg:flex items-center gap-2 px-3 text-xs font-mono text-ink-muted">
            <span>Citations verified against Git worktree SHA</span>
          </div>
        </div>

        {/* Tab Content Display */}
        <div className="min-h-[440px]">
          {activeTab === 'log' && (
            <SimulationLogTab candidate={selectedCandidate} />
          )}

          {activeTab === 'scorecard' && (
            <ScorecardTab candidate={selectedCandidate} />
          )}

          {activeTab === 'shortlist' && (
            <ShortlistTableTab
              candidates={MOCK_CANDIDATES}
              selectedCandidateId={selectedCandidate.id}
              onSelectCandidate={(c) => setSelectedCandidate(c)}
              onOpenDrawer={handleOpenDrawer}
            />
          )}
        </div>
      </div>

      {/* Slide-Over Candidate Drawer */}
      <CandidateDrawer
        candidate={drawerCandidate}
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </section>
  );
};
