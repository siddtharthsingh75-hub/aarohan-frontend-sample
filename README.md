# Aarohan (आरोहण) — Evidence-Based Technical Hiring Platform

A skill-first technical hiring and evidence-based candidate evaluation platform. Aarohan replaces memorized LeetCode puzzles and 15-hour unpaid homework assignments with bounded, production-grade work simulations, sandboxed AI developer assistants, and auditable evidence dossiers.

---

## Design System & Aesthetic Principles

- **Editorial Developer-Tool meets Swiss Grid:** Built to the visual standards of Linear, Stripe Docs, and Vercel. Calm, confident, restrained.
- **Strictly No "AI Slop":** Zero neon purple/cyan gradients, floating glassmorphic blobs, 3D generic illustrations, or pulsing badges.
- **Palette:**
  - **Canvas:** `#FFFFFF` primary canvas with `#F7F8FA` and `#F3F4F6` subtle surface and grid contrast.
  - **Hairline Borders:** Crisp `1px solid #E5E7EB` structural borders instead of heavy drop shadows.
  - **Ink:** `#111827` primary ink, `#4B5563` secondary text, `#6B7280` muted metadata.
  - **Disciplined Accents:** `#111827` charcoal-black for primary CTAs; `#059669` muted emerald strictly for verified/passing states; `#D97706` amber for warnings and in-progress inspection.
- **Typography:**
  - **Sans:** `Inter` with tight tracking (`-0.025em`) on headings and relaxed readability (`1.5–1.6`) on body text.
  - **Mono:** `JetBrains Mono` exclusively for IDs, scores, timestamps, test counts, and code/log snippets (`font-variant-numeric: tabular-nums`).

---

## Core Sections & Components

1. **Top Navigation Bar (`h-14`, sticky, `backdrop-blur-sm`, hairline border)**
   - Minimalist geometric brand mark (`▲ aarohan`)
   - Navigation links (`How it works`, `Simulations`, `Evidence & Logs`, `Comparison`)
   - Action buttons (`Sample report` ghost button + `Start evaluation` solid button)
   - Real-time telemetry status indicator (`Telemetry engine live`)

2. **Hero Section with Interactive Product Preview Centerpiece**
   - High-conviction headline: *"Stop reading polished resumes. Watch how candidates actually work."*
   - Two CTAs: `Create an assessment` and `View sample report`
   - **Interactive Mini-Dashboard Centerpiece:**
     - Left rail: Interactive repository tree (`src/core/rateLimiter.ts`, `slidingWindow.lua`, `concurrency.test.ts`, `AI Assistant Log`, `Summary`)
     - Main area: Candidate metadata header, 4-layer tabular score matrix (`Speed 9.2`, `Arch 9.6`, `Quality 9.3`, `AI Audit 9.5`), verified diff view with line annotations, and test outputs.

3. **How It Works (3-Step Horizontal Swiss Grid)**
   - `01 Real-world task` — Repository-backed simulations with realistic bugs and legacy code.
   - `02 Observed execution` — Every check, edit, and AI prompt logged without webcam surveillance.
   - `03 Evidence-backed shortlist` — Candidates ranked with clickable citations linking every score to code.

4. **Interactive Evidence & Evaluation Showcase (Tabbed Component)**
   - **Tab 1: Simulation Log (WorkProbe-style)** — Timestamped execution timeline with filterable categories (`All Events`, `AI Telemetry`, `Code Diffs`, `Test Assertions`), deep-dive AI prompt telemetry inspector, and expandable git diff snippets.
   - **Tab 2: Multi-Layer Scorecard (CareerID-style)** — 4-layer breakdown (*Speed & Coverage*, *Architectural Understanding*, *Execution & Code Quality*, *Real-World AI Validation*) using minimal horizontal bar meters and direct rubric evidence citations.
   - **Tab 3: Shortlist Table (Second Talent / CodeSubmit-style)** — Filterable data table displaying candidates, role fit, test pass rates, AI scrutiny percentages, and overall scores.
   - **Slide-Over Candidate Preview Drawer:** Opens on demand to show full candidate dossiers, architectural highlights, conscious tradeoffs, and hiring committee consensus recommendations.

5. **Comparison Strip (Minimalist 2-Column Table)**
   - Side-by-side comparison across *Engineering Signal*, *AI Tooling & Verification*, *Candidate Time*, and *Reviewer Effort*.

6. **Clean Footer**
   - 4-column structured navigation with system health status indicator (`MicroVM runners operational [99.98%]`).

7. **Interactive Modals**
   - **Simulation Builder Modal:** Interactive flow to configure and deploy a new microVM assessment.
   - **Sample Verified Dossier Modal:** Printable/PDF-exportable evaluation dossier for candidate hiring committees.

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```
