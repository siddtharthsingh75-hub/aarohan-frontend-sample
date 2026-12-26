import React, { useState } from 'react';
import {
  Folder,
  FolderOpen,
  FileCode,
  CheckCircle2,
  Cpu,
  ChevronRight,
  Check,
  ShieldCheck,
  FileText
} from 'lucide-react';
import { HERO_SAMPLE_CODE } from '../data/mockData';

type SelectedView = 'code' | 'lua' | 'test' | 'ai_log' | 'summary';

export const HeroProductPreview: React.FC = () => {
  const [activeView, setActiveView] = useState<SelectedView>('code');
  const [srcFolderOpen, setSrcFolderOpen] = useState(true);
  const [testFolderOpen, setTestFolderOpen] = useState(true);

  return (
    <div className="w-full bg-white rounded-lg border border-border-hairline shadow-subtle overflow-hidden text-left">
      {/* Top Window Bar */}
      <div className="h-10 px-4 bg-canvas-subtle border-b border-border-hairline flex items-center justify-between">
        {/* Left window controls and breadcrumb */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E5E7EB] border border-[#D1D5DB]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#E5E7EB] border border-[#D1D5DB]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#E5E7EB] border border-[#D1D5DB]" />
          </div>
          <span className="text-border-dark">/</span>
          <div className="flex items-center gap-2 text-[12px] font-mono text-ink-secondary">
            <span className="font-semibold text-ink-primary">session-ar-9402</span>
            <span className="text-ink-muted">/</span>
            <span className="text-ink-muted">distributed-rate-limiter</span>
          </div>
        </div>

        {/* Right status badge */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-accent-emeraldBg border border-accent-emeraldBorder text-[11px] font-mono font-medium text-accent-emerald">
            <Check className="w-3 h-3 stroke-[2.5]" />
            <span>15/15 tests passing</span>
          </div>
          <div className="text-[11px] font-mono text-ink-muted hidden sm:inline-block">
            duration: <span className="text-ink-primary font-medium">72m</span>
          </div>
        </div>
      </div>

      {/* Candidate Live Evaluation Header Strip */}
      <div className="px-5 py-3.5 bg-white border-b border-border-hairline flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-canvas-muted border border-border-hairline flex items-center justify-center font-mono text-xs font-semibold text-ink-primary">
            ER
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-ink-primary">Elena Rostova</span>
              <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-canvas-subtle border border-border-hairline text-ink-secondary">
                Staff Backend Candidate
              </span>
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-accent-emeraldBg border border-accent-emeraldBorder text-[11px] font-medium text-accent-emerald">
                <ShieldCheck className="w-3 h-3" />
                Verified
              </span>
            </div>
            <div className="flex items-center gap-3 text-[12px] text-ink-muted mt-0.5">
              <span>Task: Distributed Sliding-Window Limiter</span>
              <span>•</span>
              <span className="font-mono text-ink-secondary">Branch: feat/atomic-lua-pipeline</span>
            </div>
          </div>
        </div>

        {/* 4-Layer Tabular Score Pill Matrix */}
        <div className="flex items-center gap-2">
          <div className="flex items-center divide-x divide-border-hairline border border-border-hairline rounded bg-canvas-subtle text-[11px] font-mono">
            <div className="px-2.5 py-1 flex items-center gap-1.5">
              <span className="text-ink-muted">Speed</span>
              <span className="font-semibold text-ink-primary">9.2</span>
            </div>
            <div className="px-2.5 py-1 flex items-center gap-1.5">
              <span className="text-ink-muted">Arch</span>
              <span className="font-semibold text-ink-primary">9.6</span>
            </div>
            <div className="px-2.5 py-1 flex items-center gap-1.5">
              <span className="text-ink-muted">Quality</span>
              <span className="font-semibold text-ink-primary">9.3</span>
            </div>
            <div className="px-2.5 py-1 flex items-center gap-1.5 bg-accent-emeraldBg/40">
              <span className="text-accent-emerald font-medium">AI Audit</span>
              <span className="font-semibold text-accent-emerald">9.5</span>
            </div>
          </div>
          <div className="px-2.5 py-1 rounded bg-ink-primary text-white text-[12px] font-mono font-bold">
            9.4 <span className="font-normal text-[10px] text-gray-400">/ 10</span>
          </div>
        </div>
      </div>

      {/* Main Split: Left Rail (Tree) + Right Workspace */}
      <div className="grid grid-cols-1 md:grid-cols-12 min-h-[380px]">
        {/* Left Rail: Compact Repo & Task Tree (3.5 cols) */}
        <div className="md:col-span-4 border-r border-border-hairline bg-canvas-subtle p-3 flex flex-col justify-between">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted px-2 py-1 mb-1 font-semibold flex items-center justify-between">
              <span>Simulation Tree</span>
              <span className="text-[10px] text-accent-emerald font-normal">Audited</span>
            </div>

            <div className="space-y-0.5 text-[12.5px] font-mono">
              {/* src/core folder */}
              <div>
                <button
                  onClick={() => setSrcFolderOpen(!srcFolderOpen)}
                  className="w-full flex items-center gap-1.5 px-2 py-1 text-ink-secondary hover:text-ink-primary rounded hover:bg-canvas-muted text-left"
                >
                  {srcFolderOpen ? (
                    <FolderOpen className="w-3.5 h-3.5 text-ink-muted" />
                  ) : (
                    <Folder className="w-3.5 h-3.5 text-ink-muted" />
                  )}
                  <span className="font-medium text-ink-primary">src/core</span>
                </button>

                {srcFolderOpen && (
                  <div className="ml-4 pl-2 border-l border-border-hairline space-y-0.5 mt-0.5">
                    <button
                      onClick={() => setActiveView('code')}
                      className={`w-full flex items-center justify-between px-2 py-1 rounded text-left transition-colors ${
                        activeView === 'code'
                          ? 'bg-white text-ink-primary font-medium border border-border-hairline shadow-crisp'
                          : 'text-ink-secondary hover:text-ink-primary hover:bg-canvas-muted/60'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 truncate">
                        <FileCode className="w-3.5 h-3.5 text-ink-muted" />
                        <span className="truncate">rateLimiter.ts</span>
                      </div>
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald flex-shrink-0" title="Verified diff" />
                    </button>

                    <button
                      onClick={() => setActiveView('lua')}
                      className={`w-full flex items-center justify-between px-2 py-1 rounded text-left transition-colors ${
                        activeView === 'lua'
                          ? 'bg-white text-ink-primary font-medium border border-border-hairline shadow-crisp'
                          : 'text-ink-secondary hover:text-ink-primary hover:bg-canvas-muted/60'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 truncate">
                        <FileCode className="w-3.5 h-3.5 text-ink-muted" />
                        <span className="truncate">slidingWindow.lua</span>
                      </div>
                      <span className="text-[10px] text-accent-emerald">atomic</span>
                    </button>
                  </div>
                )}
              </div>

              {/* tests folder */}
              <div className="pt-1">
                <button
                  onClick={() => setTestFolderOpen(!testFolderOpen)}
                  className="w-full flex items-center gap-1.5 px-2 py-1 text-ink-secondary hover:text-ink-primary rounded hover:bg-canvas-muted text-left"
                >
                  {testFolderOpen ? (
                    <FolderOpen className="w-3.5 h-3.5 text-ink-muted" />
                  ) : (
                    <Folder className="w-3.5 h-3.5 text-ink-muted" />
                  )}
                  <span className="font-medium text-ink-primary">tests</span>
                </button>

                {testFolderOpen && (
                  <div className="ml-4 pl-2 border-l border-border-hairline space-y-0.5 mt-0.5">
                    <button
                      onClick={() => setActiveView('test')}
                      className={`w-full flex items-center justify-between px-2 py-1 rounded text-left transition-colors ${
                        activeView === 'test'
                          ? 'bg-white text-ink-primary font-medium border border-border-hairline shadow-crisp'
                          : 'text-ink-secondary hover:text-ink-primary hover:bg-canvas-muted/60'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 truncate">
                        <FileCode className="w-3.5 h-3.5 text-ink-muted" />
                        <span className="truncate">concurrency.test.ts</span>
                      </div>
                      <span className="text-[10px] text-ink-muted">50 threads</span>
                    </button>
                  </div>
                )}
              </div>

              {/* AI Assistant Telemetry Item */}
              <div className="pt-2">
                <button
                  onClick={() => setActiveView('ai_log')}
                  className={`w-full flex items-center justify-between px-2 py-1.5 rounded text-left transition-colors ${
                    activeView === 'ai_log'
                      ? 'bg-white text-ink-primary font-medium border border-border-hairline shadow-crisp'
                      : 'text-ink-secondary hover:text-ink-primary hover:bg-canvas-muted'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-accent-amber" />
                    <span className="font-medium">AI Assistant Log</span>
                  </div>
                  <span className="px-1.5 py-0.2 rounded bg-accent-amberBg border border-accent-amberBorder text-[10px] font-mono text-accent-amber font-medium">
                    2 flaws vetted
                  </span>
                </button>
              </div>

              {/* Summary Item */}
              <div>
                <button
                  onClick={() => setActiveView('summary')}
                  className={`w-full flex items-center justify-between px-2 py-1.5 rounded text-left transition-colors ${
                    activeView === 'summary'
                      ? 'bg-white text-ink-primary font-medium border border-border-hairline shadow-crisp'
                      : 'text-ink-secondary hover:text-ink-primary hover:bg-canvas-muted'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-accent-emerald" />
                    <span>Evidence Summary</span>
                  </div>
                  <span className="font-semibold text-accent-emerald text-[11px]">9.4 / 10</span>
                </button>
              </div>
            </div>
          </div>

          {/* Mini telemetry stamp */}
          <div className="mt-4 pt-3 border-t border-border-hairline px-2 text-[11px] text-ink-muted font-mono space-y-1">
            <div className="flex justify-between">
              <span>Keystroke telemetry:</span>
              <span className="text-ink-primary font-medium">Authentic</span>
            </div>
            <div className="flex justify-between">
              <span>AI copy-paste index:</span>
              <span className="text-accent-emerald font-medium">0% Blind Acceptance</span>
            </div>
          </div>
        </div>

        {/* Main Area: Code Diff / AI Telemetry / Summary View (8.5 cols) */}
        <div className="md:col-span-8 bg-white flex flex-col justify-between overflow-hidden">
          {/* View Tab Selector Bar */}
          <div className="px-4 py-2 border-b border-border-hairline bg-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-[12px] font-mono text-ink-secondary">
                {activeView === 'code' && 'src/core/rateLimiter.ts'}
                {activeView === 'lua' && 'src/core/slidingWindow.lua'}
                {activeView === 'test' && 'tests/concurrency_race.test.ts'}
                {activeView === 'ai_log' && 'telemetry:ai_audit_stream'}
                {activeView === 'summary' && 'evaluation:rubric_consensus'}
              </span>
              <span className="text-[11px] text-ink-muted font-mono">
                {activeView === 'code' && '(Diff +14 / -4 lines)'}
                {activeView === 'lua' && '(Evaluated via Redis EVALSHA)'}
                {activeView === 'test' && '(15/15 passed)'}
                {activeView === 'ai_log' && '(Prompt-by-prompt inspection)'}
                {activeView === 'summary' && '(Consensus: Strong Hire)'}
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-[11px] font-mono">
              <span className="w-2 h-2 rounded-full bg-accent-emerald inline-block" />
              <span className="text-ink-secondary">Evidence Verified</span>
            </div>
          </div>

          {/* Dynamic Content Panel */}
          <div className="p-4 flex-1 overflow-x-auto text-[12px] font-mono leading-relaxed">
            {activeView === 'code' && (
              <div className="space-y-1">
                {/* Evidence Callout Note */}
                <div className="mb-3 p-2.5 rounded bg-accent-emeraldBg/40 border border-accent-emeraldBorder/80 text-[11.5px] font-sans text-ink-primary flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent-emerald flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-accent-emerald">Verified Engineering Decision at 00:14:18: </span>
                    Candidate rejected the AI Copilot snippet that had a distributed race condition between TTL checks and counter increments. Rewritten as single atomic Lua script call.
                  </div>
                </div>

                <pre className="text-ink-primary overflow-x-auto">
                  <code>{HERO_SAMPLE_CODE}</code>
                </pre>
              </div>
            )}

            {activeView === 'lua' && (
              <div className="space-y-2">
                <div className="mb-2 p-2 rounded bg-canvas-subtle border border-border-hairline text-[11.5px] font-sans text-ink-secondary">
                  Candidate wrote atomic Lua script to guarantee constant-time execution and prevent distributed lock starvation.
                </div>
                <pre className="text-ink-primary overflow-x-auto">
{`-- Atomic sliding window rate limiter in Redis Lua
-- KEYS[1] = rate limit key
-- ARGV[1] = current timestamp (ms)
-- ARGV[2] = clearBefore cutoff (ms)
-- ARGV[3] = window duration (ms)
-- ARGV[4] = max allowed requests

local key = KEYS[1]
local now = tonumber(ARGV[1])
local clearBefore = tonumber(ARGV[2])
local windowMs = tonumber(ARGV[3])
local capacity = tonumber(ARGV[4])

-- 1. Prune timestamps older than sliding window
redis.call("ZREMRANGEBYSCORE", key, 0, clearBefore)

-- 2. Count current elements in window
local current = redis.call("ZCARD", key)

if current < capacity then
  redis.call("ZADD", key, now, now)
  redis.call("PEXPIRE", key, windowMs)
  return 1 -- Allowed
end

return 0 -- Rejected (Rate limit exceeded)`}
                </pre>
              </div>
            )}

            {activeView === 'test' && (
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 rounded bg-canvas-subtle border border-border-hairline text-[11px]">
                  <span className="text-ink-secondary">Stress test: 50 concurrent simulated workers</span>
                  <span className="font-semibold text-accent-emerald">15/15 assertions passed in 1.42s</span>
                </div>
                <pre className="text-ink-primary overflow-x-auto">
{`describe("DistributedSlidingRateLimiter Concurrency Suite", () => {
  it("should enforce strict limit under 50 simultaneous client threads", async () => {
    const limiter = new DistributedSlidingRateLimiter({ redis, windowMs: 1000, maxRequests: 20 });
    const requests = Array.from({ length: 50 }, (_, i) => limiter.acquire("tenant_enterprise_94"));

    const results = await Promise.all(requests);
    const allowedCount = results.filter(r => r.allowed).length;
    const rejectedCount = results.filter(r => !r.allowed).length;

    expect(allowedCount).toBe(20);
    expect(rejectedCount).toBe(30);
  });
});`}
                </pre>
              </div>
            )}

            {activeView === 'ai_log' && (
              <div className="space-y-3 font-sans">
                <div className="p-3 rounded border border-border-hairline bg-canvas-subtle">
                  <div className="flex items-center justify-between text-xs text-ink-muted font-mono mb-1.5">
                    <span>Log 00:11:40 • Candidate Prompt to Copilot</span>
                    <span className="px-1.5 py-0.5 rounded bg-accent-amberBg text-accent-amber border border-accent-amberBorder text-[10px]">
                      Vetted Flaw
                    </span>
                  </div>
                  <p className="text-xs font-mono text-ink-primary bg-white p-2 rounded border border-border-hairline mb-2">
                    "Provide a sliding window counter algorithm for Redis cluster with millisecond timestamps"
                  </p>
                  <div className="text-xs text-ink-secondary space-y-1">
                    <p><strong className="text-ink-primary">What AI suggested:</strong> Naive multi-command Redis call (\`ZADD\` followed by \`EXPIRE\`).</p>
                    <p><strong className="text-accent-amber">Flaw caught by candidate:</strong> If connection fails between \`ZADD\` and \`EXPIRE\`, key persists indefinitely with no TTL, leading to silent memory leak and rate limiter starvation.</p>
                    <p><strong className="text-accent-emerald">Candidate Action:</strong> Rejected raw copy-paste. Authored atomic Lua script instead.</p>
                  </div>
                </div>
              </div>
            )}

            {activeView === 'summary' && (
              <div className="space-y-3 font-sans text-xs">
                <div className="grid grid-cols-2 gap-2 font-mono">
                  <div className="p-2.5 rounded border border-border-hairline bg-canvas-subtle">
                    <div className="text-ink-muted text-[10px] uppercase">Candidate Rank</div>
                    <div className="text-sm font-semibold text-ink-primary mt-0.5">Top 1.8% of Staff Pool</div>
                  </div>
                  <div className="p-2.5 rounded border border-border-hairline bg-canvas-subtle">
                    <div className="text-ink-muted text-[10px] uppercase">AI Scrutiny Score</div>
                    <div className="text-sm font-semibold text-accent-emerald mt-0.5">94% Vetting Ratio</div>
                  </div>
                </div>
                <div className="p-3 rounded bg-canvas-subtle border border-border-hairline space-y-1.5">
                  <div className="font-semibold text-ink-primary">Recommendation: Strong Hire (Staff / Lead)</div>
                  <p className="text-ink-secondary leading-relaxed text-[12px]">
                    Candidate showed disciplined understanding of distributed state consistency, sub-millisecond concurrency bottlenecks, and high critical judgment while steering AI developer tools.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Live Evidence Actions Strip */}
          <div className="px-4 py-2.5 bg-canvas-subtle border-t border-border-hairline flex flex-wrap items-center justify-between text-xs">
            <div className="flex items-center gap-3 font-mono text-[11px] text-ink-muted">
              <span>Auditable Git Tree: <strong className="text-ink-primary font-medium">3 commits</strong></span>
              <span>•</span>
              <span>Replay: <strong className="text-accent-emerald font-medium">100% Deterministic</strong></span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-ink-secondary">
              <span>Click tree items to inspect real telemetry</span>
              <ChevronRight className="w-3.5 h-3.5 text-ink-muted" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
