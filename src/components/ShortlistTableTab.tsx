import React, { useState } from 'react';
import {
  ShieldCheck,
  Check,
  Search,
  ChevronRight,
  AlertCircle
} from 'lucide-react';
import { Candidate } from '../types';

interface ShortlistTableTabProps {
  candidates: Candidate[];
  onSelectCandidate: (candidate: Candidate) => void;
  onOpenDrawer: (candidate: Candidate) => void;
  selectedCandidateId: string;
}

export const ShortlistTableTab: React.FC<ShortlistTableTabProps> = ({
  candidates,
  onSelectCandidate,
  onOpenDrawer,
  selectedCandidateId,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'Shortlisted' | 'Under Review'>('all');

  const filteredCandidates = candidates.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.taskName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-4 text-left">
      {/* Search and Filter Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-canvas-subtle border border-border-hairline rounded-lg">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-ink-muted absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search candidates by name, role, or task..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-white border border-border-hairline rounded text-xs text-ink-primary placeholder:text-ink-muted focus:outline-none focus:border-ink-primary"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-ink-muted">STATUS:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="px-2.5 py-1.5 bg-white border border-border-hairline rounded text-xs font-mono text-ink-primary focus:outline-none"
          >
            <option value="all">All Candidates ({candidates.length})</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Under Review">Under Review</option>
          </select>
        </div>
      </div>

      {/* Crisp Second Talent / CodeSubmit-style Data Table */}
      <div className="border border-border-hairline rounded-lg bg-white overflow-hidden shadow-crisp">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border-hairline bg-canvas-subtle/80 text-[11px] font-mono text-ink-muted uppercase tracking-wider">
                <th className="py-3 px-4 font-semibold">Candidate</th>
                <th className="py-3 px-4 font-semibold">Role & Level</th>
                <th className="py-3 px-4 font-semibold">Simulation Task</th>
                <th className="py-3 px-4 font-semibold text-center">Tests</th>
                <th className="py-3 px-4 font-semibold text-center">AI Vetting</th>
                <th className="py-3 px-4 font-semibold text-right">Score</th>
                <th className="py-3 px-4 font-semibold text-center">Status</th>
                <th className="py-3 px-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-hairline text-xs">
              {filteredCandidates.map((c) => {
                const isSelected = c.id === selectedCandidateId;

                return (
                  <tr
                    key={c.id}
                    onClick={() => onSelectCandidate(c)}
                    className={`transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-canvas-subtle'
                        : 'hover:bg-canvas-subtle/50'
                    }`}
                  >
                    {/* Candidate Name & ID */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded bg-canvas-muted border border-border-hairline flex items-center justify-center font-mono font-semibold text-[11px] text-ink-primary">
                          {c.initials}
                        </div>
                        <div>
                          <div className="font-semibold text-ink-primary text-xs hover:underline">
                            {c.name}
                          </div>
                          <div className="text-[10px] font-mono text-ink-muted">
                            {c.id} • {c.completedAt}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Role & Level */}
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-ink-primary text-xs">{c.role}</div>
                      <div className="text-[10px] font-mono text-ink-muted">{c.experienceLevel}</div>
                    </td>

                    {/* Task */}
                    <td className="py-3.5 px-4 max-w-[200px]">
                      <div className="truncate font-mono text-[11.5px] text-ink-secondary" title={c.taskName}>
                        {c.taskName}
                      </div>
                      <div className="text-[10px] text-ink-muted font-mono">{c.durationMinutes}m duration</div>
                    </td>

                    {/* Tests */}
                    <td className="py-3.5 px-4 text-center">
                      <span className={`inline-flex items-center gap-1 font-mono text-[11px] font-semibold px-2 py-0.5 rounded border ${
                        c.testCount.passed === c.testCount.total
                          ? 'bg-accent-emeraldBg text-accent-emerald border-accent-emeraldBorder'
                          : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}>
                        {c.testCount.passed === c.testCount.total ? (
                          <Check className="w-3 h-3 stroke-[2.5]" />
                        ) : (
                          <AlertCircle className="w-3 h-3" />
                        )}
                        <span>{c.testCount.passed}/{c.testCount.total}</span>
                      </span>
                    </td>

                    {/* AI Vetting */}
                    <td className="py-3.5 px-4 text-center">
                      <span className="font-mono text-xs font-semibold text-ink-primary">
                        {c.aiScrutinyScore}%
                      </span>
                      <span className="block text-[10px] font-mono text-ink-muted">audited</span>
                    </td>

                    {/* Overall Score */}
                    <td className="py-3.5 px-4 text-right">
                      <span className="font-mono text-sm font-bold text-ink-primary">
                        {c.overallScore}
                      </span>
                      <span className="text-[10px] font-mono text-ink-muted"> /10</span>
                    </td>

                    {/* Status Pill */}
                    <td className="py-3.5 px-4 text-center">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono font-medium border ${
                        c.status === 'Shortlisted'
                          ? 'bg-accent-emeraldBg text-accent-emerald border-accent-emeraldBorder'
                          : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}>
                        {c.status === 'Shortlisted' && <ShieldCheck className="w-3 h-3" />}
                        <span>{c.status}</span>
                      </span>
                    </td>

                    {/* Action button */}
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenDrawer(c);
                        }}
                        className="px-2.5 py-1 rounded border border-border-hairline bg-white hover:bg-canvas-subtle text-ink-primary text-xs font-mono font-medium transition-colors shadow-crisp inline-flex items-center gap-1"
                      >
                        <span>Evidence</span>
                        <ChevronRight className="w-3.5 h-3.5 text-ink-muted" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Table footer strip */}
        <div className="px-4 py-2.5 bg-canvas-subtle border-t border-border-hairline flex flex-wrap items-center justify-between text-xs text-ink-muted font-mono">
          <div>
            Showing {filteredCandidates.length} of {candidates.length} vetted candidates
          </div>
          <div className="flex items-center gap-2 text-ink-secondary">
            <span>Click any row to switch active candidate, or "Evidence" for slide-over dossier</span>
          </div>
        </div>
      </div>
    </div>
  );
};
