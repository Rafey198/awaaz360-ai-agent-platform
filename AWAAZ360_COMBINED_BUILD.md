# Awaaz360 Combined Build Flow

Use **two sources together** in every session:

| Source | What to read | Why |
|--------|----------------|-----|
| `AWAAZ360_BUILD_GUIDE.pdf` | Human prompts (Opening + 1–26) | Intent, order, what the phase should achieve |
| `FILE_BY_FILE_REBUILD_PROMPTS.md` | Exact code per file | Byte-accurate implementation |

**Rule for the AI:** Read the human prompt first for context. Then create each file in that phase using the **Full Code** block from the markdown. Do not improvise when exact code exists.

---

## Session starter (paste in a new Cursor chat)

```text
Create Awaaz360 in this folder.

You have two references:
1. AWAAZ360_BUILD_GUIDE.pdf — human prompts for order and intent
2. FILE_BY_FILE_REBUILD_PROMPTS.md — exact full code per file

For each phase:
- Read the human prompt from the PDF
- Implement every file listed for that phase using the exact code from the markdown

Work one phase at a time. After each phase, say only: done + what's next.
Start with the Opening Prompt, then Phase 1.
```

---

## Phase map: Human prompt → Exact files

### Opening (PDF only)
Read the PDF opening prompt. Confirm stack and 12-agent architecture before writing files.

---

### Prompt 1 — Project foundation
**Human intent:** Next.js 16, deps, TS config, env template, dark theme base, gitignore, eslint, postcss.

**Exact files from markdown (steps 1–8, 121):**
1. `package.json`
2. `.env.example`
3. `.gitignore`
4. `eslint.config.mjs`
5. `next-env.d.ts`
6. `next.config.ts`
7. `postcss.config.mjs`
8. `tsconfig.json`
9. `app/globals.css` *(theme — can be done here or with layout)*

---

### Prompt 2 — App shell and navigation
**Human intent:** Sidebar, top bar, animated grid, root layout, navigation to all routes.

**Exact files (steps 73–80, 81–84, 122):**
- `components/ui/*` (all 8 primitives — needed by shell)
- `components/layout/AnimatedGrid.tsx`
- `components/layout/AppShell.tsx`
- `components/layout/Sidebar.tsx`
- `components/layout/TopBar.tsx`
- `app/layout.tsx`

---

### Prompt 3 — Shared types and validation
**Human intent:** All Zod schemas and CaseState types.

**Exact files (step 9):**
- `lib/schemas/agentSchemas.ts`

---

### Prompt 4 — Helpers and fallbacks
**Human intent:** Utils, JSON repair, exports, rule-based fallbacks, test scenarios.

**Exact files (steps 10–16):**
- `lib/constants/testScenarios.ts`
- `lib/utils/cn.ts`
- `lib/utils/documentExtraction.ts`
- `lib/utils/exportUtils.ts`
- `lib/utils/formatDate.ts`
- `lib/utils/jsonRepair.ts`
- `lib/utils/ruleBasedAgents.ts`

---

### Prompt 5 — Industry profiles
**Human intent:** Industry-wise routing definitions.

**Exact files (step 17):**
- `lib/industry/profiles.ts`

---

### Prompt 6 — Demo policy documents
**Human intent:** RAG knowledge base text files for all industries.

**Exact files (steps 18–35):**
- All `data/demo-documents/*.txt` and `data/demo-documents/README.md`

---

### Prompt 7 — RAG engine
**Human intent:** Chunking, vector store, retrieval, demo doc loader.

**Exact files (steps 36–39):**
- `lib/rag/chunker.ts`
- `lib/rag/demoDocuments.ts`
- `lib/rag/retriever.ts`
- `lib/rag/vectorStore.ts`

---

### Prompt 8 — Evidence and scoring
**Human intent:** Evidence matching, readiness score, gates, risk, timeline, privacy.

**Exact files (steps 43–49):**
- `lib/evidence/evidenceMatcher.ts`
- `lib/evidence/evidenceRequirements.ts`
- `lib/privacy/redactor.ts`
- `lib/scoring/caseReadinessScore.ts`
- `lib/scoring/qualityGates.ts`
- `lib/scoring/riskRadar.ts`
- `lib/timeline/caseTimeline.ts`

---

### Prompt 9 — Civic passport and demo case
**Human intent:** Accountability passport, pitch storage, pre-baked demo case.

**Exact files (steps 40–42):**
- `lib/civic/accountabilityPassport.ts`
- `lib/civic/caseConnectionMap.ts`
- `lib/demo/demoResponse.ts`

---

### Prompt 10 — LLM providers
**Human intent:** Gemini, OpenAI, xAI adapters + unified client + agent runner.

**Exact files (steps 50–55):**
- `lib/ai/providers/gemini.ts`
- `lib/ai/providers/openai.ts`
- `lib/ai/providers/xai.ts`
- `lib/ai/agentRunner.ts`
- `lib/ai/aiClient.ts`
- `lib/ai/runAgentSafely.ts`

---

### Prompt 11 — Input and classification agents
**Exact files (steps 56, 62):**
- `lib/ai/agents/classificationAgent.ts`
- `lib/ai/agents/inputAgent.ts`

---

### Prompt 12 — Document and evidence agents
**Exact files (steps 59, 60, 61, 63):**
- `lib/ai/agents/evidenceAgent.ts`
- `lib/ai/agents/evidenceRequirementAgent.ts`
- `lib/ai/agents/followUpQuestionAgent.ts`
- `lib/ai/agents/ocrDocumentAgent.ts`

---

### Prompt 13 — Policy and planning agents
**Exact files (steps 64, 65):**
- `lib/ai/agents/plannerAgent.ts`
- `lib/ai/agents/ragPolicyAgent.ts`

---

### Prompt 14 — Drafting and verification agents
**Exact files (steps 58, 67):**
- `lib/ai/agents/draftingAgent.ts`
- `lib/ai/agents/verificationAgent.ts`

---

### Prompt 15 — Simulation agents
**Exact files (steps 57, 66):**
- `lib/ai/agents/counterArgumentAgent.ts`
- `lib/ai/agents/resolutionSimulatorAgent.ts`

---

### Prompt 16 — Master orchestrator
**Exact files (step 68):**
- `lib/ai/agents/orchestrator.ts`

---

### Prompt 17 — API endpoints
**Exact files (steps 69–72):**
- `app/api/demo/route.ts`
- `app/api/documents/route.ts`
- `app/api/process/route.ts`
- `app/api/upload/route.ts`

---

### Prompt 18 — UI components
*(If not done in Prompt 2, create now.)*
- `components/ui/*` (steps 73–80)

---

### Prompt 19 — Landing and architecture pages
**Exact files (steps 85–89, 123, 126):**
- `components/architecture/ArchitectureDiagram.tsx`
- `components/home/HeroMotion.tsx`
- `components/home/ProblemSection.tsx`
- `components/home/UniquePitchSection.tsx`
- `components/home/WorkflowPreview.tsx`
- `app/architecture/page.tsx`
- `app/page.tsx`

---

### Prompt 20 — Case input and agent trace
**Exact files (steps 93, 96, 101, 116, 119, 120, 124):**
- `components/case/AgentTrace.tsx`
- `components/case/CaseInput.tsx`
- `components/case/DemoToggle.tsx`
- `components/case/ProcessingModeBanner.tsx`
- `components/case/ScenarioButtons.tsx`
- `components/case/VoiceInput.tsx`
- `components/case/VoiceControls.tsx`
- `app/case/page.tsx` *(partial — wire input + trace first)*

---

### Prompt 21 — Case results panels
**Exact files (steps 92, 94–99, 102–115, 118, 124):**
- All remaining `components/case/*`
- Complete `app/case/page.tsx` with all tabs

---

### Prompt 22 — Export and connection map
**Covered in Prompt 21 files:**
- `CaseConnectionMap.tsx`, `BeforeAfterCase.tsx`, `ExportButtons.tsx`, `EvidenceUploadWizard.tsx`

---

### Prompt 23 — Policy library page
**Exact files (step 125):**
- `app/documents/page.tsx`

---

### Prompt 24 — Judge pitch studio
**Exact files (steps 90–91, 127):**
- `components/pitch/AccountabilityPassportCard.tsx`
- `components/pitch/JudgePitchStudio.tsx`
- `app/pitch/page.tsx`

---

### Prompt 25 — Streamlit version
**Exact files (steps 129–138):**
- Entire `streamlit_deploy/` folder
- Copy `data/demo-documents/*.txt` → `streamlit_deploy/data/demo-documents/`

---

### Prompt 26 — Documentation and final check
**Exact files (step 128):**
- `README.md`

**Then run:**
```bash
npm install
npm run build
npm run dev
```
Test: `/case` → Demo Mode → Load Electricity Demo.

---

## Per-file workflow (repeat every time)

```
1. Read human prompt for current phase (PDF)
2. For each file in that phase:
   a. Open ## File: <path> in FILE_BY_FILE_REBUILD_PROMPTS.md
   b. Read ### Purpose and ### Depends On
   c. Copy ### Full Code exactly into the new project
3. Verify imports resolve before next phase
```

---

## What this gives you

- **Human prompts** = you understand *why* and *in what order*
- **Markdown code** = you get the *exact same* Awaaz360 codebase
- **26 phases** instead of 138 chat turns (batch files per phase)

---

## Files to attach in Cursor

1. `AWAAZ360_BUILD_GUIDE.pdf`
2. `FILE_BY_FILE_REBUILD_PROMPTS.md`
3. `AWAAZ360_COMBINED_BUILD.md` (this file)

Optional: `PROJECT_REBUILD_PROMPTS.md` as a single-file backup of the entire codebase.
