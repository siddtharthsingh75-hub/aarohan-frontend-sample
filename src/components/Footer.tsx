import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-border-hairline text-left">
      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* 4-Column Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Col 1 */}
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-ink-primary font-semibold mb-3">
              SIMULATIONS
            </div>
            <ul className="space-y-2 text-xs text-ink-secondary">
              <li><a href="#simulations" className="hover:text-ink-primary transition-colors">Distributed Rate Limiter</a></li>
              <li><a href="#simulations" className="hover:text-ink-primary transition-colors">Optimistic UI & WebSockets</a></li>
              <li><a href="#simulations" className="hover:text-ink-primary transition-colors">Zero-Alloc TCP Packet Buffer</a></li>
              <li><a href="#simulations" className="hover:text-ink-primary transition-colors">Idempotent Payment Webhook</a></li>
              <li><a href="#simulations" className="hover:text-ink-primary transition-colors">Virtualised Table with 0 CLS</a></li>
            </ul>
          </div>

          {/* Col 2 */}
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-ink-primary font-semibold mb-3">
              EVALUATION ENGINE
            </div>
            <ul className="space-y-2 text-xs text-ink-secondary">
              <li><a href="#evidence" className="hover:text-ink-primary transition-colors">4-Layer Rubric Scorecard</a></li>
              <li><a href="#evidence" className="hover:text-ink-primary transition-colors">AI Telemetry & Flaw Vetting</a></li>
              <li><a href="#evidence" className="hover:text-ink-primary transition-colors">Observed Keystroke Cadence</a></li>
              <li><a href="#evidence" className="hover:text-ink-primary transition-colors">Clickable Rubric Citations</a></li>
              <li><a href="#evidence" className="hover:text-ink-primary transition-colors">No Webcam / Anti-Spyware</a></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-ink-primary font-semibold mb-3">
              DOCUMENTATION
            </div>
            <ul className="space-y-2 text-xs text-ink-secondary">
              <li><a href="#" className="hover:text-ink-primary transition-colors flex items-center gap-1"><span>Architecture Whitepaper</span><ArrowUpRight className="w-3 h-3 text-ink-muted" /></a></li>
              <li><a href="#" className="hover:text-ink-primary transition-colors flex items-center gap-1"><span>ATS Webhooks API</span><ArrowUpRight className="w-3 h-3 text-ink-muted" /></a></li>
              <li><a href="#" className="hover:text-ink-primary transition-colors">Sample Dossier JSON</a></li>
              <li><a href="#" className="hover:text-ink-primary transition-colors">Candidate Privacy FAQ</a></li>
              <li><a href="#" className="hover:text-ink-primary transition-colors">Firecracker microVM Isolation</a></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-ink-primary font-semibold mb-3">
              ORGANIZATION
            </div>
            <ul className="space-y-2 text-xs text-ink-secondary">
              <li><a href="#" className="hover:text-ink-primary transition-colors">About Aarohan</a></li>
              <li><a href="#" className="hover:text-ink-primary transition-colors">Enterprise Pricing</a></li>
              <li><a href="#" className="hover:text-ink-primary transition-colors">SOC2 Type II Report</a></li>
              <li><a href="#" className="hover:text-ink-primary transition-colors">Security Disclosures</a></li>
              <li><a href="#" className="hover:text-ink-primary transition-colors">Contact Engineering</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar with system status */}
        <div className="pt-8 border-t border-border-hairline flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 rounded bg-ink-primary flex items-center justify-center text-white text-[9px] font-mono">
              ▲
            </div>
            <span className="font-semibold text-ink-primary lowercase">aarohan</span>
            <span>•</span>
            <span>© 2026 Aarohan Systems, Inc. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-4 font-mono text-[11px]">
            <div className="flex items-center gap-1.5 text-ink-secondary">
              <span className="w-2 h-2 rounded-full bg-accent-emerald inline-block" />
              <span>MicroVM runners operational [99.98%]</span>
            </div>
            <span className="text-border-dark">•</span>
            <a href="#" className="hover:text-ink-primary">Privacy</a>
            <a href="#" className="hover:text-ink-primary">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
