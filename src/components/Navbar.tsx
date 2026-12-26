import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onCreateAssessment: () => void;
  onViewSampleReport: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onCreateAssessment, onViewSampleReport }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'How it works', href: '#how-it-works' },
    { label: 'Simulations', href: '#simulations' },
    { label: 'Evidence & Logs', href: '#evidence' },
    { label: 'Comparison', href: '#comparison' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full h-14 bg-white/95 backdrop-blur-sm border-b border-border-hairline transition-all">
      <div className="max-w-6xl mx-auto h-full px-6 flex items-center justify-between">
        {/* Brand Mark + Wordmark */}
        <div className="flex items-center gap-6">
          <a href="#" className="flex items-center gap-2.5 group">
            {/* Minimalist geometric mark */}
            <div className="w-6 h-6 rounded bg-ink-primary flex items-center justify-center text-white text-[11px] font-mono font-bold tracking-tight">
              <span className="text-white">▲</span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-semibold text-[15px] tracking-tight text-ink-primary lowercase">aarohan</span>
              <span className="text-[10px] font-mono uppercase tracking-wider text-ink-muted border border-border-hairline px-1 py-0.2 rounded bg-canvas-subtle">
                v2.4
              </span>
            </div>
          </a>

          {/* Secondary badge: live status indicator */}
          <div className="hidden lg:flex items-center gap-1.5 pl-3 border-l border-border-hairline text-[11px] text-ink-muted font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald inline-block" />
            <span>Telemetry engine live</span>
          </div>
        </div>

        {/* Center Links */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[13px] font-medium text-ink-secondary hover:text-ink-primary transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onViewSampleReport}
            className="text-[13px] font-medium text-ink-secondary hover:text-ink-primary px-3 py-1.5 transition-colors duration-150"
          >
            Sample report
          </button>
          <button
            onClick={onCreateAssessment}
            className="text-[13px] font-medium bg-ink-primary text-white hover:bg-ink-secondary px-3.5 py-1.5 rounded-[5px] transition-colors duration-150 flex items-center gap-1.5 shadow-crisp"
          >
            <span>Start evaluation</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded border border-border-hairline text-ink-secondary hover:text-ink-primary"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-border-hairline bg-white px-6 py-4 flex flex-col gap-3 shadow-elevation">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-[14px] font-medium text-ink-secondary hover:text-ink-primary py-1"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-border-hairline flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onViewSampleReport();
              }}
              className="w-full text-left text-[13px] font-medium text-ink-secondary py-1.5"
            >
              View sample report
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onCreateAssessment();
              }}
              className="w-full text-center text-[13px] font-medium bg-ink-primary text-white py-2 rounded-[5px]"
            >
              Start evaluation
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
