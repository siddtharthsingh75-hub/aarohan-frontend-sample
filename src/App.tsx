import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { EvidenceShowcase } from './components/EvidenceShowcase';
import { ComparisonStrip } from './components/ComparisonStrip';
import { Footer } from './components/Footer';
import { AssessmentModal } from './components/AssessmentModal';
import { SampleReportModal } from './components/SampleReportModal';

export const App: React.FC = () => {
  const [assessmentModalOpen, setAssessmentModalOpen] = useState(false);
  const [sampleReportModalOpen, setSampleReportModalOpen] = useState(false);

  // Keyboard shortcut: close modals on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAssessmentModalOpen(false);
        setSampleReportModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-canvas text-ink-primary font-sans flex flex-col selection:bg-canvas-muted selection:text-ink-primary">
      {/* Top Navigation Bar */}
      <Navbar
        onCreateAssessment={() => setAssessmentModalOpen(true)}
        onViewSampleReport={() => setSampleReportModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* Section 1: Hero Section */}
        <Hero
          onCreateAssessment={() => setAssessmentModalOpen(true)}
          onViewSampleReport={() => setSampleReportModalOpen(true)}
        />

        {/* Section 2: How It Works */}
        <HowItWorks />

        {/* Section 3: Interactive Evidence & Evaluation Showcase */}
        <EvidenceShowcase />

        {/* Section 4: Comparison Strip */}
        <ComparisonStrip />

        {/* Optional Section: Pre-warmed Simulation Environments Strip */}
        <section id="simulations" className="py-20 border-b border-border-hairline bg-white text-left">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-2xl mb-12">
              <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted mb-2 font-semibold">
                CURATED SIMULATION REPOSITORIES
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-primary mb-3">
                Battle-tested repositories for every tier of engineering
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                Choose from pre-warmed production microVM templates, or connect your own private company GitHub repository with custom rubrics.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Card 1 */}
              <div className="p-6 rounded-lg border border-border-hairline bg-canvas-subtle hover:bg-white hover:border-border-dark transition-all shadow-crisp flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3 text-xs font-mono">
                    <span className="text-ink-muted">BACKEND / DISTRIBUTED</span>
                    <span className="px-2 py-0.5 rounded bg-white border border-border-hairline text-ink-primary font-medium">75 mins</span>
                  </div>
                  <h3 className="text-base font-semibold text-ink-primary mb-2">
                    Distributed Rate Limiter & Token Bucket
                  </h3>
                  <p className="text-xs text-ink-secondary leading-relaxed mb-4">
                    Candidates implement sliding-window rate limiting in Redis, evaluate race conditions, write atomic Lua scripts, and handle network partition fallbacks.
                  </p>
                </div>
                <div className="pt-4 border-t border-border-hairline flex items-center justify-between text-xs font-mono text-ink-muted">
                  <span>Stack: TypeScript, Redis, Vitest</span>
                  <span className="text-accent-emerald font-medium">15 Unit Tests</span>
                </div>
              </div>

              {/* Card 2 */}
              <div className="p-6 rounded-lg border border-border-hairline bg-canvas-subtle hover:bg-white hover:border-border-dark transition-all shadow-crisp flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3 text-xs font-mono">
                    <span className="text-ink-muted">FRONTEND / FULLSTACK</span>
                    <span className="px-2 py-0.5 rounded bg-white border border-border-hairline text-ink-primary font-medium">60 mins</span>
                  </div>
                  <h3 className="text-base font-semibold text-ink-primary mb-2">
                    Optimistic UI & WebSocket Sync Engine
                  </h3>
                  <p className="text-xs text-ink-secondary leading-relaxed mb-4">
                    Candidates construct optimistic UI state mutation queues, resolve concurrent server broadcast collisions, and handle reconnection backoff.
                  </p>
                </div>
                <div className="pt-4 border-t border-border-hairline flex items-center justify-between text-xs font-mono text-ink-muted">
                  <span>Stack: React 18, WebSockets, Jest</span>
                  <span className="text-accent-emerald font-medium">14 Unit Tests</span>
                </div>
              </div>

              {/* Card 3 */}
              <div className="p-6 rounded-lg border border-border-hairline bg-canvas-subtle hover:bg-white hover:border-border-dark transition-all shadow-crisp flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3 text-xs font-mono">
                    <span className="text-ink-muted">SYSTEMS / PROTOCOLS</span>
                    <span className="px-2 py-0.5 rounded bg-white border border-border-hairline text-ink-primary font-medium">80 mins</span>
                  </div>
                  <h3 className="text-base font-semibold text-ink-primary mb-2">
                    Zero-Allocation TCP Packet Framer
                  </h3>
                  <p className="text-xs text-ink-secondary leading-relaxed mb-4">
                    Candidates build a pre-allocated slab allocator for binary protocol parsing with zero garbage collection overhead and fuzzing protection.
                  </p>
                </div>
                <div className="pt-4 border-t border-border-hairline flex items-center justify-between text-xs font-mono text-ink-muted">
                  <span>Stack: Node Buffers, C++ Addons</span>
                  <span className="text-accent-emerald font-medium">15 Fuzz Tests</span>
                </div>
              </div>
            </div>

            {/* Bottom CTA Banner */}
            <div className="mt-12 p-8 rounded-lg border border-border-hairline bg-canvas-subtle flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-lg font-bold text-ink-primary tracking-tight">
                  Ready to upgrade your engineering hiring bar?
                </h3>
                <p className="text-xs sm:text-sm text-ink-secondary mt-1">
                  Deploy an assessment in 60 seconds or schedule a 15-minute proof-of-concept with your own repo.
                </p>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <button
                  onClick={() => setSampleReportModalOpen(true)}
                  className="px-4 py-2 rounded bg-white border border-border-hairline text-xs font-medium text-ink-primary hover:bg-canvas-subtle transition-colors"
                >
                  View Sample Report
                </button>
                <button
                  onClick={() => setAssessmentModalOpen(true)}
                  className="px-4 py-2 rounded bg-ink-primary text-white text-xs font-medium hover:bg-ink-secondary transition-colors shadow-crisp"
                >
                  Create Assessment
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Footer */}
      <Footer />

      {/* Modals */}
      <AssessmentModal
        isOpen={assessmentModalOpen}
        onClose={() => setAssessmentModalOpen(false)}
      />

      <SampleReportModal
        isOpen={sampleReportModalOpen}
        onClose={() => setSampleReportModalOpen(false)}
      />
    </div>
  );
};

export default App;
