export interface SimulationLogItem {
  id: string;
  timestamp: string; // e.g. "00:04:12"
  actionType: 'git_checkout' | 'ai_prompt' | 'code_edit' | 'test_run' | 'verification' | 'refactor';
  label: string;
  description: string;
  status: 'verified' | 'checked_ai' | 'warning' | 'info';
  statusText: string;
  diffSnippet?: {
    file: string;
    additions: number;
    deletions: number;
    code: string;
  };
  aiTelemetry?: {
    prompt: string;
    returnedSnippet: string;
    flawDetected: string;
    actionTaken: string;
  };
}

export interface ScorecardLayer {
  id: string;
  layerNumber: string;
  title: string;
  score: number; // 0.0 to 10.0
  maxScore: number;
  weight: string;
  summary: string;
  metrics: {
    label: string;
    value: string;
    status: 'pass' | 'neutral' | 'flag';
  }[];
  rubricEvidence: string[];
}

export interface Candidate {
  id: string;
  name: string;
  initials: string;
  role: string;
  experienceLevel: 'Staff' | 'Senior II' | 'Senior' | 'Lead';
  taskName: string;
  completedAt: string;
  overallScore: number; // e.g. 9.4
  testCount: {
    passed: number;
    total: number;
  };
  aiScrutinyScore: number; // percentage of AI suggestions vetted/modified e.g. 92%
  status: 'Shortlisted' | 'Under Review' | 'Flagged';
  verifications: string[];
  durationMinutes: number;
  highlights: string[];
  keyTradeoff: string;
  scorecardLayers: ScorecardLayer[];
  logs: SimulationLogItem[];
}
