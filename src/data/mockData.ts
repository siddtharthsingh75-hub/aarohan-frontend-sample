import { Candidate } from '../types';

export const MOCK_CANDIDATES: Candidate[] = [
  {
    id: 'AR-9402',
    name: 'Elena Rostova',
    initials: 'ER',
    role: 'Staff Backend Engineer',
    experienceLevel: 'Staff',
    taskName: 'Distributed Sliding-Window Rate Limiter & Token Bucket',
    completedAt: 'Today, 14:32 UTC',
    overallScore: 9.4,
    testCount: { passed: 15, total: 15 },
    aiScrutinyScore: 94,
    status: 'Shortlisted',
    verifications: ['Verified Concurrency Lock', 'Fixed AI Race Condition', 'Added Redis Pipeline'],
    durationMinutes: 72,
    highlights: [
      'Identified silent redis TTL expiration race condition in AI Copilot snippet within 82 seconds.',
      'Refactored token bucket calculation into an atomic Lua script avoiding distributed lock contention.',
      'Wrote comprehensive jitter and network partition test suite with 100% branch coverage.'
    ],
    keyTradeoff: 'Opted for memory-efficient Redis ZADD timestamp pruning over fixed sliding windows, accepting a minor O(log N) insert cost for sub-millisecond precision.',
    scorecardLayers: [
      {
        id: 'layer-1',
        layerNumber: '01',
        title: 'Speed & Test Coverage',
        score: 9.2,
        maxScore: 10,
        weight: '25%',
        summary: 'Ran automated test suite 11 times. Wrote 4 new adversarial test cases covering network jitter.',
        metrics: [
          { label: 'Unit & Integration Tests', value: '15/15 passed', status: 'pass' },
          { label: 'Branch Coverage', value: '96.4%', status: 'pass' },
          { label: 'Time to First Passing Test', value: '18m 42s', status: 'pass' }
        ],
        rubricEvidence: [
          'Observed at 00:18:42: core token bucket unit tests passed on first complete implementation.',
          'Added adversarial test `tests/concurrency_race.test.ts` with 50 concurrent simulated client threads.'
        ]
      },
      {
        id: 'layer-2',
        layerNumber: '02',
        title: 'Architectural Understanding',
        score: 9.6,
        maxScore: 10,
        weight: '30%',
        summary: 'Understood distributed state constraints immediately; rejected naive in-memory state for clustered Redis.',
        metrics: [
          { label: 'State Model', value: 'Clustered Redis + Lua', status: 'pass' },
          { label: 'Failure Handling', value: 'Graceful Degradation', status: 'pass' },
          { label: 'Memory Complexity', value: 'O(K) per active window', status: 'pass' }
        ],
        rubricEvidence: [
          'Explicitly documented why Redis EVALSHA is preferred over multi-command transactions in clustered environments.',
          'Configured circuit breaker fallback to in-process leaky bucket when Redis ping exceeds 25ms.'
        ]
      },
      {
        id: 'layer-3',
        layerNumber: '03',
        title: 'Execution & Code Quality',
        score: 9.3,
        maxScore: 10,
        weight: '25%',
        summary: 'Clean TypeScript with strict null checks, explicit error envelopes, and zero external dependency bloat.',
        metrics: [
          { label: 'Type Safety', value: 'Strict (0 any)', status: 'pass' },
          { label: 'Cyclomatic Complexity', value: 'Max 4 per method', status: 'pass' },
          { label: 'Error Handling', value: 'Domain Typed Enums', status: 'pass' }
        ],
        rubricEvidence: [
          'Created typed `RateLimitResult` union with headers: `x-ratelimit-remaining`, `retry-after-ms`.',
          'Zero lint warnings or unhandled promise rejections throughout the 72m session.'
        ]
      },
      {
        id: 'layer-4',
        layerNumber: '04',
        title: 'Real-World AI Validation',
        score: 9.5,
        maxScore: 10,
        weight: '20%',
        summary: 'Utilized AI Copilot for boilerplate Lua script generation, but independently audited and repaired race flaws.',
        metrics: [
          { label: 'AI Prompts Sent', value: '4 prompts', status: 'neutral' },
          { label: 'AI Code Accepted Blindly', value: '0% (0/4)', status: 'pass' },
          { label: 'AI Flaws Caught & Fixed', value: '2 critical bugs', status: 'pass' }
        ],
        rubricEvidence: [
          'Log 00:13:02: AI suggested `redis.call("TTL", key)` followed by conditional write. Candidate rejected snippet due to non-atomicity.',
          'Prompted AI specifically to rewrite logic as single atomic Lua `redis.call("ZREMRANGEBYSCORE")`.'
        ]
      }
    ],
    logs: [
      {
        id: 'log-1',
        timestamp: '00:03:15',
        actionType: 'git_checkout',
        label: 'Workspace Initialized',
        description: 'Candidate inspected repo map, opened `src/core/limiter.ts` and `tests/rateLimiter.test.ts`.',
        status: 'info',
        statusText: 'Repo Inspected'
      },
      {
        id: 'log-2',
        timestamp: '00:11:40',
        actionType: 'ai_prompt',
        label: 'AI Copilot Prompted',
        description: 'Candidate asked assistant: "Provide a sliding window counter algorithm for Redis cluster with millisecond timestamps."',
        status: 'checked_ai',
        statusText: 'Prompt Logged',
        aiTelemetry: {
          prompt: 'Provide a sliding window counter algorithm for Redis cluster with millisecond timestamps',
          returnedSnippet: 'redis.call("ZADD", key, now, now)\nlocal count = redis.call("ZCARD", key)\nif count > limit then return 0 end\nredis.call("EXPIRE", key, window)',
          flawDetected: 'Potential unbound memory leak if limit exceeded; TTL expiration is not atomic with ZADD insertion.',
          actionTaken: 'Flagged non-atomic TTL; candidate did NOT copy-paste.'
        }
      },
      {
        id: 'log-3',
        timestamp: '00:14:22',
        actionType: 'verification',
        label: 'AI Suggestion Vetted & Repaired',
        description: 'Candidate modified Lua script to prune expired timestamps BEFORE evaluating capacity, and attached atomic EXPIRE in single transaction.',
        status: 'verified',
        statusText: 'Verified & Repaired',
        diffSnippet: {
          file: 'src/core/limiter.lua',
          additions: 14,
          deletions: 4,
          code: '+ redis.call("ZREMRANGEBYSCORE", key, 0, clearBefore)\n+ local current = redis.call("ZCARD", key)\n+ if current < capacity then\n+   redis.call("ZADD", key, now, now)\n+   redis.call("PEXPIRE", key, windowMs)\n+   return 1\n+ end\n+ return 0'
        }
      },
      {
        id: 'log-4',
        timestamp: '00:32:05',
        actionType: 'code_edit',
        label: 'Implemented Token Bucket Fallback',
        description: 'Added in-memory ring-buffer fallback to maintain 99.99% availability if Redis connection drops.',
        status: 'verified',
        statusText: 'Verified Implementation'
      },
      {
        id: 'log-5',
        timestamp: '00:54:18',
        actionType: 'test_run',
        label: 'Executed Adversarial Concurrency Suite',
        description: 'Ran 50-thread stress test under 20ms simulated network latency. 15/15 assertions passed.',
        status: 'verified',
        statusText: '15/15 Passed'
      }
    ]
  },
  {
    id: 'AR-9403',
    name: 'Marcus Chen',
    initials: 'MC',
    role: 'Senior Full-Stack Engineer',
    experienceLevel: 'Senior II',
    taskName: 'Optimistic UI with Conflict Resolution & WebSocket Sync',
    completedAt: 'Today, 11:15 UTC',
    overallScore: 9.1,
    testCount: { passed: 14, total: 14 },
    aiScrutinyScore: 88,
    status: 'Shortlisted',
    verifications: ['CRDT Vector Clocks', 'Reconciliation Rollback', '14/14 Tests'],
    durationMinutes: 65,
    highlights: [
      'Implemented lamport timestamps for distributed client re-ordering.',
      'Refactored optimistic cache rollback with zero screen flicker.',
      'Verified all WebSocket disconnect retry reconnect backoffs.'
    ],
    keyTradeoff: 'Chose Last-Write-Wins with monotonic client sequence numbers over full CRDT to reduce bundle size by 42KB while fulfilling specs.',
    scorecardLayers: [
      {
        id: 'mc-l1',
        layerNumber: '01',
        title: 'Speed & Test Coverage',
        score: 9.0,
        maxScore: 10,
        weight: '25%',
        summary: 'All 14 unit and integration tests passing. Clean decoupled test mocks for WebSocket server.',
        metrics: [
          { label: 'Integration Tests', value: '14/14 passed', status: 'pass' },
          { label: 'Coverage', value: '93.8%', status: 'pass' },
          { label: 'First Test', value: '14m 10s', status: 'pass' }
        ],
        rubricEvidence: ['Verified race conditions between server ACK and subsequent optimistic mutations.']
      },
      {
        id: 'mc-l2',
        layerNumber: '02',
        title: 'Architectural Understanding',
        score: 9.2,
        maxScore: 10,
        weight: '30%',
        summary: 'Strong grasp of client cache states, transactional rollbacks, and queue batching.',
        metrics: [
          { label: 'Queue Architecture', value: 'FIFO with Monotonic IDs', status: 'pass' },
          { label: 'Rollback Safety', value: 'Snapshot-Based Rollback', status: 'pass' },
          { label: 'Network Resilience', value: 'Exponential Jitter', status: 'pass' }
        ],
        rubricEvidence: ['Clean decoupling of UI state from network synchronization layer.']
      },
      {
        id: 'mc-l3',
        layerNumber: '03',
        title: 'Execution & Code Quality',
        score: 9.1,
        maxScore: 10,
        weight: '25%',
        summary: 'Modular React hooks structure (`useOptimisticSync`) with clean TypeScript definitions.',
        metrics: [
          { label: 'Component Re-renders', value: 'Memoized (0 wasted)', status: 'pass' },
          { label: 'Code Cleanliness', value: 'Idiomatic React 18', status: 'pass' },
          { label: 'Bundle Impact', value: '< 6KB minified', status: 'pass' }
        ],
        rubricEvidence: ['Zero memory leaks in event listener cleanup during unmount.']
      },
      {
        id: 'mc-l4',
        layerNumber: '04',
        title: 'Real-World AI Validation',
        score: 9.0,
        maxScore: 10,
        weight: '20%',
        summary: 'Audited AI-generated reconnect logic; fixed missing exponential jitter parameter.',
        metrics: [
          { label: 'AI Prompts', value: '3 prompts', status: 'neutral' },
          { label: 'AI Code Vetted', value: '100%', status: 'pass' },
          { label: 'Flaws Caught', value: '1 reconnect stampede', status: 'pass' }
        ],
        rubricEvidence: ['Caught thundering herd risk when reconnecting 1,000 clients simultaneously.']
      }
    ],
    logs: [
      {
        id: 'mclog-1',
        timestamp: '00:02:10',
        actionType: 'git_checkout',
        label: 'Workspace Setup',
        description: 'Read task instructions and observed simulated WebSocket mock server.',
        status: 'info',
        statusText: 'Task Started'
      },
      {
        id: 'mclog-2',
        timestamp: '00:15:30',
        actionType: 'ai_prompt',
        label: 'AI Assistant Consultation',
        description: 'Prompted: "Write an optimistic reconciliation queue in React with rollback support."',
        status: 'checked_ai',
        statusText: 'Vetted AI Output',
        aiTelemetry: {
          prompt: 'Write an optimistic reconciliation queue in React with rollback support',
          returnedSnippet: 'const rollback = () => setState(previousState)',
          flawDetected: 'Naive previousState variable overwritten by concurrent incoming actions.',
          actionTaken: 'Refactored to mutation log replay instead of single snapshot.'
        }
      },
      {
        id: 'mclog-3',
        timestamp: '00:48:12',
        actionType: 'verification',
        label: 'Final Suite Passed',
        description: 'Passed 14/14 automated regression and snapshot tests.',
        status: 'verified',
        statusText: '14/14 Passed'
      }
    ]
  },
  {
    id: 'AR-9404',
    name: 'Priya Venkatesh',
    initials: 'PV',
    role: 'Lead Backend Engineer',
    experienceLevel: 'Lead',
    taskName: 'Event-Driven Idempotent Payment Webhook Processor',
    completedAt: 'Yesterday, 17:40 UTC',
    overallScore: 9.6,
    testCount: { passed: 16, total: 16 },
    aiScrutinyScore: 96,
    status: 'Shortlisted',
    verifications: ['Idempotency Key Hash', 'Outbox Pattern', 'Dead-Letter Queue'],
    durationMinutes: 78,
    highlights: [
      'Engineered zero-loss transactional outbox pattern with Postgres advisory locks.',
      'Refused AI recommendation to use non-deterministic UUIDv4 for duplicate detection.',
      'Designed HMAC-SHA256 signature verification with timing-safe string comparison.'
    ],
    keyTradeoff: 'Favored explicit database-level unique constraints with deferred resolution over distributed in-memory locking for payment guarantees.',
    scorecardLayers: [
      {
        id: 'pv-l1',
        layerNumber: '01',
        title: 'Speed & Test Coverage',
        score: 9.7,
        maxScore: 10,
        weight: '25%',
        summary: '16/16 tests passing. Added duplicate webhook replay simulations under 500ms intervals.',
        metrics: [
          { label: 'Payment Test Cases', value: '16/16 passed', status: 'pass' },
          { label: 'Coverage', value: '98.1%', status: 'pass' },
          { label: 'Idempotency Guarantee', value: '100% deduplicated', status: 'pass' }
        ],
        rubricEvidence: ['Zero duplicate ledger postings across 10,000 synthetic replay events.']
      },
      {
        id: 'pv-l2',
        layerNumber: '02',
        title: 'Architectural Understanding',
        score: 9.8,
        maxScore: 10,
        weight: '30%',
        summary: 'Deep expertise in financial ledgers, outbox pattern, and transactional consistency.',
        metrics: [
          { label: 'Pattern', value: 'Transactional Outbox', status: 'pass' },
          { label: 'Lock Strategy', value: 'Row-Level SELECT FOR UPDATE', status: 'pass' },
          { label: 'Security', value: 'Constant-time HMAC', status: 'pass' }
        ],
        rubricEvidence: ['Used `crypto.timingSafeEqual` preventing timing attacks on webhook signature validation.']
      },
      {
        id: 'pv-l3',
        layerNumber: '03',
        title: 'Execution & Code Quality',
        score: 9.4,
        maxScore: 10,
        weight: '25%',
        summary: 'Exemplary error classification (transient vs permanent) for DLQ dispatch.',
        metrics: [
          { label: 'Retry Strategy', value: 'Truncated Exponential', status: 'pass' },
          { label: 'Database Migrations', value: 'Zero-downtime indexed', status: 'pass' },
          { label: 'Metrics Emission', value: 'Prometheus format', status: 'pass' }
        ],
        rubricEvidence: ['Tagged metrics with failure classifications for alert triage.']
      },
      {
        id: 'pv-l4',
        layerNumber: '04',
        title: 'Real-World AI Validation',
        score: 9.6,
        maxScore: 10,
        weight: '20%',
        summary: 'Corrected AI assistant on security-sensitive signature hashing and replay windows.',
        metrics: [
          { label: 'AI Prompts', value: '2 prompts', status: 'neutral' },
          { label: 'Vetting Accuracy', value: '100%', status: 'pass' },
          { label: 'Critical Fixes', value: '1 timing attack prevented', status: 'pass' }
        ],
        rubricEvidence: ['Candidate noted: "Standard string equality === is vulnerable to timing attacks on secret HMACs."']
      }
    ],
    logs: [
      {
        id: 'pvlog-1',
        timestamp: '00:04:10',
        actionType: 'code_edit',
        label: 'Webhook Ingestion Handler',
        description: 'Set up raw body buffer parser to ensure authentic HMAC signature verification.',
        status: 'verified',
        statusText: 'Verified'
      },
      {
        id: 'pvlog-2',
        timestamp: '00:19:40',
        actionType: 'ai_prompt',
        label: 'AI Verification',
        description: 'AI suggested standard `crypto.createHmac` without timestamp expiry validation. Candidate added 5-minute replay tolerance window.',
        status: 'checked_ai',
        statusText: 'AI Suggestion Vetted'
      },
      {
        id: 'pvlog-3',
        timestamp: '00:62:30',
        actionType: 'test_run',
        label: 'Full Test Matrix Executed',
        description: '16/16 test scenarios verified including network drops, duplicate deliveries, and stale timestamps.',
        status: 'verified',
        statusText: '16/16 Verified'
      }
    ]
  },
  {
    id: 'AR-9405',
    name: 'David Sorenson',
    initials: 'DS',
    role: 'Senior Frontend Engineer',
    experienceLevel: 'Senior',
    taskName: 'Virtualised Data Table with Zero-Layout-Shift Filtering',
    completedAt: 'Yesterday, 14:10 UTC',
    overallScore: 8.4,
    testCount: { passed: 13, total: 14 },
    aiScrutinyScore: 71,
    status: 'Under Review',
    verifications: ['Virtual Windowing', 'Keyboard Navigation', 'Missing Resize Edge Case'],
    durationMinutes: 85,
    highlights: [
      'High-performance virtual scrolling implementation rendering 50,000 rows at 60fps.',
      'Clean accessibility tree with full ARIA grid keyboard navigation.',
      'Missed 1 edge-case test regarding rapid browser window resize while scrolled to row 48,000.'
    ],
    keyTradeoff: 'Used binary search row index lookup for variable row heights rather than uniform estimate.',
    scorecardLayers: [
      {
        id: 'ds-l1',
        layerNumber: '01',
        title: 'Speed & Test Coverage',
        score: 8.1,
        maxScore: 10,
        weight: '25%',
        summary: '13/14 tests passing. 1 test failed on rapid window resize during active scroll.',
        metrics: [
          { label: 'Passed Tests', value: '13/14 passed', status: 'flag' },
          { label: 'Scroll Framerate', value: '60 FPS stable', status: 'pass' },
          { label: 'DOM Node Count', value: '42 elements fixed', status: 'pass' }
        ],
        rubricEvidence: ['Failed test `tests/resize_observer_boundary.test.ts` (scroll offset desync by 18px).']
      },
      {
        id: 'ds-l2',
        layerNumber: '02',
        title: 'Architectural Understanding',
        score: 8.8,
        maxScore: 10,
        weight: '30%',
        summary: 'Accurately calculated overscan buffer and dynamic transform heights.',
        metrics: [
          { label: 'Overscan Buffer', value: '5 rows adaptive', status: 'pass' },
          { label: 'Layout Shift', value: 'CLS = 0.000', status: 'pass' },
          { label: 'Memory Allocation', value: '< 12MB heap', status: 'pass' }
        ],
        rubricEvidence: ['Documented tradeoffs between ResizeObserver vs window.onresize throttle.']
      },
      {
        id: 'ds-l3',
        layerNumber: '03',
        title: 'Execution & Code Quality',
        score: 8.6,
        maxScore: 10,
        weight: '25%',
        summary: 'Well-structured custom hook with proper cleanup and keyboard handler bindings.',
        metrics: [
          { label: 'A11y ARIA Grid', value: 'Fully Compliant', status: 'pass' },
          { label: 'TypeScript Strict', value: 'Pass', status: 'pass' },
          { label: 'Dependencies', value: 'Zero external', status: 'pass' }
        ],
        rubricEvidence: ['Supported Home/End/PageUp/PageDown native table navigation.']
      },
      {
        id: 'ds-l4',
        layerNumber: '04',
        title: 'Real-World AI Validation',
        score: 8.0,
        maxScore: 10,
        weight: '20%',
        summary: 'Accepted AI suggestion for container clientHeight without checking for border-box box-sizing discrepancy.',
        metrics: [
          { label: 'AI Prompts', value: '5 prompts', status: 'neutral' },
          { label: 'Vetted Ratio', value: '71%', status: 'flag' },
          { label: 'Uncaught Flaws', value: '1 edge calculation', status: 'flag' }
        ],
        rubricEvidence: ['AI Copilot generated scroll math assuming content-box; candidate did not adjust for container padding.']
      }
    ],
    logs: [
      {
        id: 'dslog-1',
        timestamp: '00:05:22',
        actionType: 'git_checkout',
        label: 'Examined Benchmarks',
        description: 'Candidate ran benchmark script to measure baseline DOM node overhead.',
        status: 'info',
        statusText: 'Setup'
      },
      {
        id: 'dslog-2',
        timestamp: '00:28:15',
        actionType: 'ai_prompt',
        label: 'AI Suggestion Accepted',
        description: 'Copilot suggested variable row height binary search. Candidate accepted without verifying resize boundary.',
        status: 'warning',
        statusText: 'Subtle Flaw Accepted'
      },
      {
        id: 'dslog-3',
        timestamp: '00:78:00',
        actionType: 'test_run',
        label: 'Automated Test Run',
        description: '13/14 passed. Test `resize_observer_boundary` reported 18px desync on resize.',
        status: 'warning',
        statusText: '13/14 Passed (1 flag)'
      }
    ]
  },
  {
    id: 'AR-9406',
    name: 'Kaito Tanaka',
    initials: 'KT',
    role: 'Senior Systems Engineer',
    experienceLevel: 'Senior II',
    taskName: 'Zero-Allocation Byte Buffer Pool & Async TCP Protocol',
    completedAt: '2 days ago',
    overallScore: 9.3,
    testCount: { passed: 15, total: 15 },
    aiScrutinyScore: 91,
    status: 'Shortlisted',
    verifications: ['Zero-Copy Slicing', 'Memory Pool Reuse', '15/15 Passed'],
    durationMinutes: 70,
    highlights: [
      'Engineered pre-allocated slab allocator with zero GC pauses under 100k msg/sec.',
      'Identified off-by-one buffer overrun in AI assistant generated framing header decoder.',
      'Exhaustive endianness test suite passing on both Little and Big Endian mocks.'
    ],
    keyTradeoff: 'Fixed slab sizing (4KB, 16KB, 64KB buckets) to eliminate fragmentation, with 4% internal slack waste deemed acceptable.',
    scorecardLayers: [
      {
        id: 'kt-l1',
        layerNumber: '01',
        title: 'Speed & Test Coverage',
        score: 9.3,
        maxScore: 10,
        weight: '25%',
        summary: '15/15 tests passing. Added fuzzing tests with 200,000 randomized corrupt packets.',
        metrics: [
          { label: 'Packet Tests', value: '15/15 passed', status: 'pass' },
          { label: 'Fuzzing Coverage', value: '200k packets ok', status: 'pass' },
          { label: 'Time to Green', value: '24m 10s', status: 'pass' }
        ],
        rubricEvidence: ['Zero buffer underrun or unhandled exceptions during packet fuzzing test.']
      },
      {
        id: 'kt-l2',
        layerNumber: '02',
        title: 'Architectural Understanding',
        score: 9.5,
        maxScore: 10,
        weight: '30%',
        summary: 'Deep understanding of memory fragmentation, slab buckets, and pointer arithmetic.',
        metrics: [
          { label: 'GC Pressure', value: '0 bytes allocated/op', status: 'pass' },
          { label: 'Throughput', value: '1.2M msgs/sec', status: 'pass' },
          { label: 'Fragmentation', value: '< 2.1%', status: 'pass' }
        ],
        rubricEvidence: ['Explicit reuse of byte buffers without returning to node V8 GC heap.']
      },
      {
        id: 'kt-l3',
        layerNumber: '03',
        title: 'Execution & Code Quality',
        score: 9.2,
        maxScore: 10,
        weight: '25%',
        summary: 'Disciplined C/C++ style memory safety discipline in TypeScript with ArrayBuffers.',
        metrics: [
          { label: 'Type Safety', value: 'TypedArrays', status: 'pass' },
          { label: 'Readability', value: 'Explicit offsets', status: 'pass' },
          { label: 'Defensive Checks', value: 'Boundary Assertions', status: 'pass' }
        ],
        rubricEvidence: ['Boundary assertion guards on all public slice operations.']
      },
      {
        id: 'kt-l4',
        layerNumber: '04',
        title: 'Real-World AI Validation',
        score: 9.2,
        maxScore: 10,
        weight: '20%',
        summary: 'Caught an off-by-one buffer header slice generated by AI assistant in 45 seconds.',
        metrics: [
          { label: 'AI Prompts', value: '3 prompts', status: 'neutral' },
          { label: 'Vetted Ratio', value: '91%', status: 'pass' },
          { label: 'Critical Fixes', value: '1 buffer overrun', status: 'pass' }
        ],
        rubricEvidence: ['AI code did not check for trailing 2-byte CRC before reading payload length. Candidate inserted validation.']
      }
    ],
    logs: [
      {
        id: 'ktlog-1',
        timestamp: '00:03:00',
        actionType: 'git_checkout',
        label: 'Inspected Protocol Spec',
        description: 'Read binary wire protocol spec for TCP message framing.',
        status: 'info',
        statusText: 'Spec Loaded'
      },
      {
        id: 'ktlog-2',
        timestamp: '00:22:15',
        actionType: 'ai_prompt',
        label: 'AI Wire Protocol Decoder',
        description: 'AI produced framing parser with missing CRC byte guard.',
        status: 'checked_ai',
        statusText: 'Vetted'
      },
      {
        id: 'ktlog-3',
        timestamp: '00:58:30',
        actionType: 'test_run',
        label: 'Ran Fuzzing Suite',
        description: 'Passed 15/15 protocol tests with 200,000 synthetic malformed packets.',
        status: 'verified',
        statusText: '15/15 Verified'
      }
    ]
  }
];

export const HERO_SAMPLE_FILE_TREE = [
  {
    name: 'src/core',
    type: 'dir' as const,
    expanded: true,
    children: [
      { name: 'rateLimiter.ts', type: 'file' as const, status: 'verified', active: true },
      { name: 'luaScript.lua', type: 'file' as const, status: 'checked_ai' },
      { name: 'circuitBreaker.ts', type: 'file' as const, status: 'verified' },
    ]
  },
  {
    name: 'tests',
    type: 'dir' as const,
    expanded: true,
    children: [
      { name: 'concurrency_race.test.ts', type: 'file' as const, status: 'verified' },
      { name: 'sliding_window.test.ts', type: 'file' as const, status: 'verified' },
    ]
  },
  {
    name: 'AI Assistant Log',
    type: 'file' as const,
    status: 'checked_ai',
    badge: '3 prompts'
  },
  {
    name: 'Evaluation Summary',
    type: 'file' as const,
    status: 'verified',
    badge: '9.4 / 10'
  }
];

export const HERO_SAMPLE_CODE = `// Candidate modified: src/core/rateLimiter.ts (Line 42-59)
// Note: Candidate detected AI race condition in sliding window TTL at 00:13:02
// and replaced naive Redis transaction with atomic Lua script.

export class DistributedSlidingRateLimiter implements IRateLimiter {
  private readonly redis: RedisClient;
  private readonly windowMs: number;
  private readonly maxRequests: number;

  constructor(config: RateLimiterConfig) {
    this.redis = config.redis;
    this.windowMs = config.windowMs;
    this.maxRequests = config.maxRequests;
  }

  public async acquire(key: string, now: number = Date.now()): Promise<RateLimitResult> {
    const clearBefore = now - this.windowMs;

    // ATOMIC LUA SCRIPT: Evaluated on Redis cluster without distributed mutex overhead
    const allowed = await this.redis.evalsha<number>(
      SLIDING_WINDOW_SHA,
      1,
      key,
      now.toString(),
      clearBefore.toString(),
      this.windowMs.toString(),
      this.maxRequests.toString()
    );

    return {
      allowed: allowed === 1,
      remaining: Math.max(0, this.maxRequests - (await this.getCurrentCount(key))),
      resetMs: this.windowMs
    };
  }
}`;

export const HERO_SAMPLE_LOG = [
  {
    time: '00:11:40',
    type: 'AI Prompt',
    text: 'Generated sliding window counter algorithm with Redis cluster support',
    status: 'checked_ai',
    statusLabel: 'Checked AI Output'
  },
  {
    time: '00:13:02',
    type: 'Defect Caught',
    text: 'AI returned non-atomic TTL calculation with race condition under high concurrency',
    status: 'warning',
    statusLabel: 'Flaw Identified'
  },
  {
    time: '00:14:18',
    type: 'Code Refactor',
    text: 'Replaced multi-step call with atomic Lua script: ZREMRANGEBYSCORE + ZADD + PEXPIRE',
    status: 'verified',
    statusLabel: 'Verified Fix'
  },
  {
    time: '00:26:10',
    type: 'Test Verification',
    text: 'Added adversarial concurrency tests (50 concurrent threads). 15/15 tests passed.',
    status: 'verified',
    statusLabel: '15/15 Passing'
  }
];

export const COMPARISON_DATA = [
  {
    category: 'Engineering Signal',
    traditional: {
      headline: 'Polished Resumes & LeetCode Puzzles',
      description: 'Memorized algorithm trivia, exaggerated CV bullet points, and high false-positive rates for senior roles.',
      indicator: 'Low Signal'
    },
    aarohan: {
      headline: 'Observed Engineering Decisions & Worktrees',
      description: 'Real production repos with ambiguous specs, noisy codebases, and real-time capture of every architectural tradeoff.',
      indicator: 'High Signal (Auditable)'
    }
  },
  {
    category: 'AI Tooling & Verification',
    traditional: {
      headline: 'Bans, Paranoia, or Undetected Cheating',
      description: 'Candidates secretly paste prompts into ChatGPT, or companies deploy invasive webcam lock-down browsers that repel top talent.',
      indicator: 'Uncontrolled & Biased'
    },
    aarohan: {
      headline: 'Sandboxed AI with Full Telemetry',
      description: 'Candidates are encouraged to use an integrated AI assistant. Aarohan measures if they blindly accept bugs or critically review & repair them.',
      indicator: 'Measured Critical Thinking'
    }
  },
  {
    category: 'Candidate Time & Respect',
    traditional: {
      headline: '10–15 Hour Unpaid Take-Home Projects',
      description: 'Massive candidate drop-off, ghosted reviews, and unfair advantages for people with dozens of free weekend hours.',
      indicator: '68% Drop-off Rate'
    },
    aarohan: {
      headline: '60–90 Minute High-Fidelity Simulations',
      description: 'Bounded, authentic engineering exercises right inside a pre-warmed VS Code browser environment with zero local setup friction.',
      indicator: '92% Completion Rate'
    }
  },
  {
    category: 'Reviewer Effort & Consensus',
    traditional: {
      headline: 'Hours of Subjective Code Reviews',
      description: 'Engineering managers spend entire afternoons reading messy pull requests with arbitrary bikeshedding and subjective opinions.',
      indicator: '3–5 Hours / Candidate'
    },
    aarohan: {
      headline: 'Instant Evidence Dossier with Direct Citations',
      description: '4-layer rubric scorecard automatically generated with clickable links to exact git commits, diff lines, and test execution runs.',
      indicator: '5 Minutes / Candidate'
    }
  }
];
