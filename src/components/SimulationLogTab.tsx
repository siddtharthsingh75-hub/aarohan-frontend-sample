import React, { useState } from 'react';
import {
  Cpu,
  CheckCircle2,
  FileCode2,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Candidate } from '../types';

interface SimulationLogTabProps {
  candidate: Candidate;
}

export const SimulationLogTab: React.FC<SimulationLogTabProps> = ({ candidate }) => {
  const [filter, setFilter] = useState<'all' | 'ai' | 'code' | 'tests'>('all');
  const [expandedDiffs, setExpandedDiffs] = useState<Record<string, boolean>>({
    'log-3': true,
  });

  const toggleDiff = (id: string) => {
    setExpandedDiffs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredLogs = candidate.logs.filter((log) => {
    if (filter === 'ai') return log.actionType === 'ai_prompt' || log.aiTelemetry;
    if (filter === 'code') return log.actionType === 'code_edit' || log.actionType === 'verification' || log.diffSnippet;
    if (filter === 'tests') return log.actionType === 'test_run';
    return true;
  });

  return (
    <div className="space-y-6 text-left">
      {/* Top Filter and Meta Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-lg bg-canvas-subtle border border-border-hairline">
        <div className="flex items-center gap-3">
          <div className="text-xs font-mono uppercase tracking-wider text-ink-muted">
            FILTER TIMELINE:
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setFilter('all')}
              className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${
                filter === 'all'
                  ? 'bg-ink-primary text-white font-medium'
                  : 'bg-white border border-border-hairline text-ink-secondary hover:text-ink-primary'
              }`}
            >
              All Events ({candidate.logs.length})
            </button>
            <button
              onClick={() => setFilter('ai')}
              className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${
                filter === 'ai'
                  ? 'bg-ink-primary text-white font-medium'
                  : 'bg-white border border-border-hairline text-ink-secondary hover:text-ink-primary'
              }`}
            >
              AI Telemetry
            </button>
            <button
              onClick={() => setFilter('code')}
              className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${
                filter === 'code'
                  ? 'bg-ink-primary text-white font-medium'
                  : 'bg-white border border-border-hairline text-ink-secondary hover:text-ink-primary'
              }`}
            >
              Code Diffs
            </button>
            <button
              onClick={() => setFilter('tests')}
              className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${
                filter === 'tests'
                  ? 'bg-ink-primary text-white font-medium'
                  : 'bg-white border border-border-hairline text-ink-secondary hover:text-ink-primary'
              }`}
            >
              Test Assertions
            </button>
          </div>
        </div>

        {/* Telemetry pill */}
        <div className="flex items-center gap-3 text-xs font-mono">
          <div className="flex items-center gap-1.5 text-accent-emerald">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>0% Blind AI Acceptance</span>
          </div>
          <span className="text-border-dark">•</span>
          <div className="text-ink-muted">
            Keystroke rate: <span className="text-ink-primary font-medium">Authentic</span>
          </div>
        </div>
      </div>

      {/* WorkProbe-Style Event Timeline */}
      <div className="relative pl-6 sm:pl-8 border-l border-border-hairline space-y-6">
        {filteredLogs.map((log) => {
          const isExpanded = !!expandedDiffs[log.id];

          return (
            <div key={log.id} className="relative group">
              {/* Timeline marker */}
              <div
                className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full border-2 bg-white flex items-center justify-center ${
                  log.status === 'verified'
                    ? 'border-accent-emerald'
                    : log.status === 'checked_ai'
                    ? 'border-accent-amber'
                    : log.status === 'warning'
                    ? 'border-red-500'
                    : 'border-border-dark'
                }`}
              >
                <div
                  className={`w-1.5 h-1.5 rounded-full ${
                    log.status === 'verified'
                      ? 'bg-accent-emerald'
                      : log.status === 'checked_ai'
                      ? 'bg-accent-amber'
                      : log.status === 'warning'
                      ? 'bg-red-500'
                      : 'bg-ink-muted'
                  }`}
                />
              </div>

              {/* Event Card */}
              <div className="border border-border-hairline rounded-lg bg-white overflow-hidden shadow-crisp">
                {/* Event Header */}
                <div className="px-4 py-3 bg-canvas-subtle/60 border-b border-border-hairline flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-mono font-semibold text-ink-primary">
                      {log.timestamp}
                    </span>
                    <span className="text-border-dark">•</span>
                    <span className="text-xs font-semibold text-ink-primary">{log.label}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[11px] font-mono px-2 py-0.5 rounded border ${
                        log.status === 'verified'
                          ? 'bg-accent-emeraldBg text-accent-emerald border-accent-emeraldBorder font-medium'
                          : log.status === 'checked_ai'
                          ? 'bg-accent-amberBg text-accent-amber border-accent-amberBorder font-medium'
                          : log.status === 'warning'
                          ? 'bg-red-50 text-red-700 border-red-200 font-medium'
                          : 'bg-canvas-muted text-ink-muted border-border-hairline'
                      }`}
                    >
                      {log.statusText}
                    </span>
                  </div>
                </div>

                {/* Event Description */}
                <div className="p-4 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                  <p>{log.description}</p>

                  {/* AI Telemetry Deep-dive Box */}
                  {log.aiTelemetry && (
                    <div className="mt-3.5 p-3.5 rounded border border-accent-amberBorder bg-accent-amberBg/30 space-y-2.5">
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <div className="flex items-center gap-1.5 font-semibold text-accent-amber">
                          <Cpu className="w-3.5 h-3.5" />
                          <span>AI Telemetry Inspector (Copilot API Session)</span>
                        </div>
                        <span className="text-ink-muted">latency: 412ms</span>
                      </div>

                      <div className="bg-white p-2.5 rounded border border-border-hairline font-mono text-xs text-ink-primary">
                        <span className="text-ink-muted text-[10px] block mb-1 uppercase tracking-wider font-sans">
                          Prompt sent by candidate:
                        </span>
                        "{log.aiTelemetry.prompt}"
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                        <div className="bg-white p-2.5 rounded border border-border-hairline">
                          <span className="text-amber-800 font-semibold block mb-0.5">
                            Identified Flaw in AI Code:
                          </span>
                          <span className="text-ink-secondary">
                            {log.aiTelemetry.flawDetected}
                          </span>
                        </div>
                        <div className="bg-white p-2.5 rounded border border-border-hairline">
                          <span className="text-accent-emerald font-semibold block mb-0.5">
                            Candidate Human Intervention:
                          </span>
                          <span className="text-ink-secondary">
                            {log.aiTelemetry.actionTaken}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Diff Snippet Box */}
                  {log.diffSnippet && (
                    <div className="mt-3.5 border border-border-hairline rounded bg-canvas-subtle overflow-hidden font-mono text-xs">
                      <div
                        onClick={() => toggleDiff(log.id)}
                        className="px-3 py-1.5 bg-canvas-muted/80 border-b border-border-hairline flex items-center justify-between cursor-pointer hover:bg-canvas-muted"
                      >
                        <div className="flex items-center gap-2">
                          <FileCode2 className="w-3.5 h-3.5 text-ink-muted" />
                          <span className="font-semibold text-ink-primary">{log.diffSnippet.file}</span>
                          <span className="text-accent-emerald text-[11px]">+{log.diffSnippet.additions}</span>
                          <span className="text-red-500 text-[11px]">-{log.diffSnippet.deletions}</span>
                        </div>
                        <button className="text-ink-muted hover:text-ink-primary">
                          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                        </button>
                      </div>

                      {isExpanded && (
                        <pre className="p-3 bg-white text-ink-primary overflow-x-auto text-[11.5px] leading-relaxed">
                          <code>{log.diffSnippet.code}</code>
                        </pre>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
