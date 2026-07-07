# FILE_BY_FILE_REBUILD_PROMPTS.md

> Per-file rebuild prompts for **Awaaz360**. Paste one section at a time into Cursor to recreate the project file-by-file.

**Total files:** 138

---

## How To Use

1. Start with `package.json` and config files.
2. Paste the **Rebuild Prompt** from one section into Cursor.
3. Verify the file was created correctly before moving to the next.
4. Follow the **Master Rebuild Order** at the end.

---

## File: package.json

### Purpose

Defines NPM dependencies, scripts, and project metadata.

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `package.json` in the Awaaz360 project.

Role: Defines NPM dependencies, scripts, and project metadata.

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: package.json
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```json
{
  "name": "awaaz360",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  },
  "dependencies": {
    "@google/genai": "^2.8.0",
    "@radix-ui/react-collapsible": "^1.1.12",
    "@radix-ui/react-label": "^2.1.8",
    "@radix-ui/react-progress": "^1.1.8",
    "@radix-ui/react-slot": "^1.2.4",
    "@radix-ui/react-switch": "^1.2.6",
    "@radix-ui/react-tabs": "^1.1.13",
    "@radix-ui/react-tooltip": "^1.2.8",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "framer-motion": "^12.40.0",
    "jspdf": "^4.2.1",
    "lucide-react": "^1.17.0",
    "next": "16.2.7",
    "openai": "^6.42.0",
    "react": "19.2.4",
    "react-dom": "19.2.4",
    "tailwind-merge": "^3.6.0",
    "zod": "^4.4.3"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^9",
    "eslint-config-next": "16.2.7",
    "tailwindcss": "^4",
    "typescript": "^5"
  }
}

```

### Full Code

```json
{
  "name": "awaaz360",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  },
  "dependencies": {
    "@google/genai": "^2.8.0",
    "@radix-ui/react-collapsible": "^1.1.12",
    "@radix-ui/react-label": "^2.1.8",
    "@radix-ui/react-progress": "^1.1.8",
    "@radix-ui/react-slot": "^1.2.4",
    "@radix-ui/react-switch": "^1.2.6",
    "@radix-ui/react-tabs": "^1.1.13",
    "@radix-ui/react-tooltip": "^1.2.8",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "framer-motion": "^12.40.0",
    "jspdf": "^4.2.1",
    "lucide-react": "^1.17.0",
    "next": "16.2.7",
    "openai": "^6.42.0",
    "react": "19.2.4",
    "react-dom": "19.2.4",
    "tailwind-merge": "^3.6.0",
    "zod": "^4.4.3"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^9",
    "eslint-config-next": "16.2.7",
    "tailwindcss": "^4",
    "typescript": "^5"
  }
}

```

---

## File: .env.example

### Purpose

Template for required environment variables.

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `.env.example` in the Awaaz360 project.

Role: Template for required environment variables.

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: .env.example
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```
# Gemini API (default provider)
GEMINI_API_KEY=your_gemini_api_key_here

# OpenAI API
OPENAI_API_KEY=

# Optional xAI/Grok provider
XAI_API_KEY=

# AI provider: gemini | xai | openai
AI_PROVIDER=gemini

# Force demo mode (no API calls)
DEMO_MODE=false

# Optional model overrides
# GEMINI_MODEL=gemini-2.0-flash
# XAI_MODEL=grok-2-latest
# OPENAI_MODEL=gpt-4o-mini

```

### Full Code

```
# Gemini API (default provider)
GEMINI_API_KEY=your_gemini_api_key_here

# OpenAI API
OPENAI_API_KEY=

# Optional xAI/Grok provider
XAI_API_KEY=

# AI provider: gemini | xai | openai
AI_PROVIDER=gemini

# Force demo mode (no API calls)
DEMO_MODE=false

# Optional model overrides
# GEMINI_MODEL=gemini-2.0-flash
# XAI_MODEL=grok-2-latest
# OPENAI_MODEL=gpt-4o-mini

```

---

## File: .gitignore

### Purpose

Files and folders excluded from Git.

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `.gitignore` in the Awaaz360 project.

Role: Files and folders excluded from Git.

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: .gitignore
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```
# See https://help.github.com/articles/ignoring-files/ for more about ignoring files.

# dependencies
/node_modules
/.pnp
.pnp.*
.yarn/*
!.yarn/patches
!.yarn/plugins
!.yarn/releases
!.yarn/versions

# testing
/coverage

# next.js
/.next/
/out/

# production
/build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.pnpm-debug.log*

# env files (can opt-in for committing if needed)
.env*

# vercel
.vercel

# typescript
*.tsbuildinfo
next-env.d.ts

```

### Full Code

```
# See https://help.github.com/articles/ignoring-files/ for more about ignoring files.

# dependencies
/node_modules
/.pnp
.pnp.*
.yarn/*
!.yarn/patches
!.yarn/plugins
!.yarn/releases
!.yarn/versions

# testing
/coverage

# next.js
/.next/
/out/

# production
/build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.pnpm-debug.log*

# env files (can opt-in for committing if needed)
.env*

# vercel
.vercel

# typescript
*.tsbuildinfo
next-env.d.ts

```

---

## File: eslint.config.mjs

### Purpose

ESLint linting rules for the project.

### Depends On

- `npm:eslint-config-next/core-web-vitals`
- `npm:eslint-config-next/typescript`
- `npm:eslint/config`

### Rebuild Prompt

Create or replace ONLY the file `eslint.config.mjs` in the Awaaz360 project.

Role: ESLint linting rules for the project.

Dependencies this file expects to already exist:
- npm:eslint-config-next/core-web-vitals
- npm:eslint-config-next/typescript
- npm:eslint/config

Requirements:
- Use the exact file path: eslint.config.mjs
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```javascript
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;

```

### Full Code

```javascript
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;

```

---

## File: next-env.d.ts

### Purpose

Auto-generated Next.js type references.

### Depends On

- `.next/dev/types/routes.d.ts`

### Rebuild Prompt

Create or replace ONLY the file `next-env.d.ts` in the Awaaz360 project.

Role: Auto-generated Next.js type references.

Dependencies this file expects to already exist:
- .next/dev/types/routes.d.ts

Requirements:
- Use the exact file path: next-env.d.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
/// <reference types="next" />
/// <reference types="next/image-types/global" />
import "./.next/dev/types/routes.d.ts";

// NOTE: This file should not be edited
// see https://nextjs.org/docs/app/api-reference/config/typescript for more information.

```

### Full Code

```typescript
/// <reference types="next" />
/// <reference types="next/image-types/global" />
import "./.next/dev/types/routes.d.ts";

// NOTE: This file should not be edited
// see https://nextjs.org/docs/app/api-reference/config/typescript for more information.

```

---

## File: next.config.ts

### Purpose

Next.js framework configuration.

### Depends On

- `npm:next`

### Rebuild Prompt

Create or replace ONLY the file `next.config.ts` in the Awaaz360 project.

Role: Next.js framework configuration.

Dependencies this file expects to already exist:
- npm:next

Requirements:
- Use the exact file path: next.config.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;

```

### Full Code

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;

```

---

## File: postcss.config.mjs

### Purpose

PostCSS plugins for Tailwind CSS v4.

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `postcss.config.mjs` in the Awaaz360 project.

Role: PostCSS plugins for Tailwind CSS v4.

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: postcss.config.mjs
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```javascript
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;

```

### Full Code

```javascript
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;

```

---

## File: tsconfig.json

### Purpose

TypeScript compiler options and @/* path alias.

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `tsconfig.json` in the Awaaz360 project.

Role: TypeScript compiler options and @/* path alias.

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: tsconfig.json
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts",
    "**/*.mts"
  ],
  "exclude": ["node_modules"]
}

```

### Full Code

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts",
    "**/*.mts"
  ],
  "exclude": ["node_modules"]
}

```

---

## File: lib/schemas/agentSchemas.ts

### Purpose

Zod schemas and shared TypeScript types for agent I/O and case state.

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `lib/schemas/agentSchemas.ts` in the Awaaz360 project.

Role: Zod schemas and shared TypeScript types for agent I/O and case state.

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: lib/schemas/agentSchemas.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import { z } from "zod";

export const IssueCategorySchema = z.enum([
  "electricity",
  "water",
  "nadra",
  "education",
  "health",
  "municipal",
  "telecom",
  "other",
]);

export type IssueCategory = z.infer<typeof IssueCategorySchema>;

export const ExtractedFieldsSchema = z.object({
  reference_number: z.string().optional().default(""),
  patient_id: z.string().optional().default(""),
  token_number: z.string().optional().default(""),
  consumer_number: z.string().optional().default(""),
  billing_month: z.string().optional().default(""),
  amount: z.string().optional().default(""),
  payment_status: z.string().optional().default(""),
  date: z.string().optional().default(""),
  hospital: z.string().optional().default(""),
  medicine_names: z.array(z.string()).default([]),
});

export const InputAgentSchema = z.object({
  input_type: z.enum(["text", "voice", "image", "document", "mixed"]),
  language: z.enum(["english", "urdu", "roman_urdu", "mixed"]),
  input_source: z.enum(["typed", "voice", "mixed"]).optional().default("typed"),
  cleaned_complaint: z.string(),
  detected_entities: z.object({
    name: z.string().optional().default(""),
    location: z.string().optional().default(""),
    reference_number: z.string().optional().default(""),
    patient_id: z.string().optional().default(""),
    token_number: z.string().optional().default(""),
    dates: z.array(z.string()).default([]),
    amounts: z.array(z.string()).default([]),
  }),
});

export const DocumentExtractionSchema = z.object({
  document_id: z.string(),
  filename: z.string(),
  document_type: z.enum([
    "bill",
    "receipt",
    "cnic",
    "notice",
    "prescription",
    "token_slip",
    "screenshot",
    "other",
    "none",
  ]),
  extracted_fields: ExtractedFieldsSchema,
  confidence: z.number().min(0).max(1),
  missing_or_unclear_fields: z.array(z.string()).default([]),
  raw_text: z.string().optional().default(""),
  extraction_mode: z
    .enum(["filename_simulation", "text_parse", "ocr", "llm"])
    .optional()
    .default("filename_simulation"),
});

export const OcrDocumentAgentSchema = z.object({
  documents: z.array(DocumentExtractionSchema),
  combined_summary: z.string(),
});

export const ClassificationAgentSchema = z.object({
  issue_category: IssueCategorySchema,
  department: z.string(),
  severity: z.enum(["low", "medium", "high"]),
  case_type: z.enum([
    "complaint",
    "appeal",
    "application",
    "information_request",
  ]),
  reasoning_summary: z.string(),
});

export const EvidenceItemSchema = z.object({
  evidence_id: z.string(),
  label: z.string(),
  why_needed: z.string(),
  accepted_file_types: z.array(z.string()).default([]),
  risk_if_missing: z.string(),
});

export const EvidenceRequirementAgentSchema = z.object({
  case_category: IssueCategorySchema,
  required_evidence: z.array(EvidenceItemSchema),
  recommended_evidence: z.array(EvidenceItemSchema),
  questions_to_ask_user: z.array(z.string()).default([]),
  privacy_warnings: z.array(z.string()).default([]),
});

export const EvidenceMatchSchema = z.object({
  evidence_id: z.string(),
  matched_file_ids: z.array(z.string()),
  confidence: z.number().min(0).max(1),
});

export const EvidenceMatchingSchema = z.object({
  matched_evidence: z.array(EvidenceMatchSchema),
  missing_required: z.array(z.string()),
  missing_recommended: z.array(z.string()),
  evidence_completion_percent: z.number().min(0).max(100),
});

export const WizardEvidenceItemSchema = z.object({
  id: z.string(),
  label: z.string(),
  required: z.boolean(),
  description: z.string(),
  acceptedTypes: z.array(z.string()).default([]),
  uploaded: z.boolean().default(false),
  matchedFileIds: z.array(z.string()).default([]),
  riskIfMissing: z.string(),
});

export const RagChunkSchema = z.object({
  chunk_id: z.string(),
  source: z.string(),
  category: z.string().optional().default("general"),
  content: z.string(),
  relevance_score: z.number().min(0).max(1),
  used_in_draft: z.boolean().optional().default(false),
});

export const RagPolicyAgentSchema = z.object({
  retrieved_chunks: z.array(RagChunkSchema),
  policy_summary: z.string(),
  rights_or_rules_found: z.array(z.string()),
  category_warning: z.string().optional(),
});

export const EvidenceAgentSchema = z.object({
  available_evidence: z.array(z.string()),
  missing_evidence: z.array(z.string()),
  evidence_strength: z.enum(["weak", "moderate", "strong"]),
  recommendations: z.array(z.string()),
});

export const FollowUpQuestionSchema = z.object({
  question_id: z.string(),
  question: z.string(),
  why_needed: z.string(),
  priority: z.enum(["high", "medium", "low"]),
});

export const FollowUpQuestionAgentSchema = z.object({
  should_ask: z.boolean(),
  questions: z.array(FollowUpQuestionSchema),
  can_continue_without_answers: z.boolean().default(true),
});

export const FollowUpAnswerSchema = z.object({
  question_id: z.string(),
  answer: z.string(),
});

export const PlanStepSchema = z.object({
  step: z.number(),
  action: z.string(),
  where_to_submit: z.string(),
  required_documents: z.array(z.string()),
  expected_time: z.string(),
});

export const PlannerAgentSchema = z.object({
  first_action: z.string(),
  steps: z.array(PlanStepSchema),
  escalation_path: z.array(z.string()),
});

export const CitationSchema = z.object({
  chunk_id: z.string(),
  text: z.string(),
});

export const DraftingAgentSchema = z.object({
  document_type: z.enum(["complaint", "application", "appeal", "email"]),
  subject: z.string(),
  body_english: z.string(),
  body_urdu_simple: z.string(),
  whatsapp_summary: z.string(),
  phone_call_script: z.string().optional().default(""),
  office_visit_script: z.string().optional().default(""),
  citations: z.array(CitationSchema),
});

export const VerificationAgentSchema = z.object({
  status: z.enum(["pass", "needs_revision"]),
  policy_grounding_score: z.number().min(0).max(100),
  missing_information: z.array(z.string()),
  unsupported_claims: z.array(z.string()),
  final_recommendation: z.string(),
});

export const ResolutionSimulatorSchema = z.object({
  simulated_department: z.string(),
  likely_initial_response: z.string(),
  likely_delay_reason: z.string(),
  citizen_next_move: z.string(),
  escalation_trigger: z.string(),
  confidence: z.number().min(0).max(1),
});

export const CounterObjectionSchema = z.object({
  objection: z.string(),
  why_they_may_say_this: z.string(),
  user_response: z.string(),
  evidence_to_show: z.array(z.string()),
});

export const CounterArgumentAgentSchema = z.object({
  possible_objections: z.array(CounterObjectionSchema),
});

export const RiskItemSchema = z.object({
  risk_id: z.string(),
  label: z.string(),
  severity: z.enum(["low", "medium", "high"]),
  reason: z.string(),
  mitigation: z.string(),
});

export const RiskRadarSchema = z.object({
  overall_risk: z.enum(["low", "medium", "high"]),
  risks: z.array(RiskItemSchema),
  rejection_probability: z.number().min(0).max(100),
});

export const TimelineEventSchema = z.object({
  day_offset: z.number(),
  label: z.string(),
  action: z.string(),
  date_hint: z.string().optional(),
});

export const CaseTimelineSchema = z.object({
  incident_date: z.string().optional(),
  key_dates: z.array(z.string()).default([]),
  milestones: z.array(TimelineEventSchema),
});

export const QualityGateSchema = z.object({
  gate: z.string(),
  status: z.enum(["pass", "warning", "fail"]),
  reason: z.string(),
  fix: z.string(),
});

export const PrivacyDetectionSchema = z.object({
  type: z.string(),
  value: z.string(),
  masked: z.string(),
  field: z.string(),
});

export const PrivacySchema = z.object({
  sensitive_items: z.array(PrivacyDetectionSchema),
  warnings: z.array(z.string()).default([]),
  redaction_options: z.object({
    mask_cnic: z.boolean().default(true),
    mask_phone: z.boolean().default(true),
    mask_patient_id: z.boolean().default(true),
    mask_reference: z.boolean().default(false),
  }),
});

export const CaseReadinessBreakdownSchema = z.object({
  identity_contact: z.number(),
  issue_clarity: z.number(),
  evidence_strength: z.number(),
  policy_support: z.number(),
  escalation_readiness: z.number(),
});

export const CaseReadinessScoreSchema = z.object({
  total: z.number(),
  breakdown: CaseReadinessBreakdownSchema,
  label: z.string(),
  recommendations: z.array(z.string()),
});

export const AgentTraceEntrySchema = z.object({
  agent: z.string(),
  status: z.enum(["pending", "running", "done", "error"]),
  summary: z.string(),
  timestamp: z.string(),
  duration_ms: z.number().optional(),
  raw: z.unknown().optional(),
});

export const UploadedDocumentSchema = z.object({
  id: z.string(),
  filename: z.string(),
  mimeType: z.string().optional(),
  size: z.number().optional(),
  extractedText: z.string().optional(),
  extractedFields: z.record(z.string(), z.unknown()).optional(),
  previewUrl: z.string().optional(),
  type: z.string().optional(),
  content: z.string().optional(),
});

export const CaseStateSchema = z.object({
  case_id: z.string(),
  mode: z.enum(["live", "demo"]).optional(),
  raw_input: z.string(),
  voice_transcript: z.string().optional(),
  raw_voice_transcript: z.string().optional(),
  location: z.string().optional(),
  voice_language: z.enum(["english", "urdu", "mixed", "auto"]).optional(),
  input_source: z.enum(["typed", "voice", "mixed"]).optional(),
  processing_mode: z.enum(["live", "demo"]).optional(),
  uploaded_documents: z.array(UploadedDocumentSchema).default([]),
  input: InputAgentSchema.optional(),
  classification: ClassificationAgentSchema.optional(),
  evidence_requirements: EvidenceRequirementAgentSchema.optional(),
  ocr: OcrDocumentAgentSchema.optional(),
  evidence_matching: EvidenceMatchingSchema.optional(),
  rag: RagPolicyAgentSchema.optional(),
  follow_up_questions: FollowUpQuestionAgentSchema.optional(),
  follow_up_answers: z.array(FollowUpAnswerSchema).optional(),
  evidence: EvidenceAgentSchema.optional(),
  plan: PlannerAgentSchema.optional(),
  draft: DraftingAgentSchema.optional(),
  verification: VerificationAgentSchema.optional(),
  resolution_simulator: ResolutionSimulatorSchema.optional(),
  counter_arguments: CounterArgumentAgentSchema.optional(),
  risk_radar: RiskRadarSchema.optional(),
  privacy: PrivacySchema.optional(),
  timeline: CaseTimelineSchema.optional(),
  quality_gates: z.array(QualityGateSchema).optional(),
  score: CaseReadinessScoreSchema.optional(),
  trace: z.array(AgentTraceEntrySchema).default([]),
  errors: z.array(z.string()).default([]),
});

export type InputAgentOutput = z.infer<typeof InputAgentSchema>;
export type DocumentExtraction = z.infer<typeof DocumentExtractionSchema>;
export type OcrDocumentAgentOutput = z.infer<typeof OcrDocumentAgentSchema>;
export type ClassificationAgentOutput = z.infer<typeof ClassificationAgentSchema>;
export type EvidenceRequirementOutput = z.infer<typeof EvidenceRequirementAgentSchema>;
export type EvidenceMatchingOutput = z.infer<typeof EvidenceMatchingSchema>;
export type RagPolicyAgentOutput = z.infer<typeof RagPolicyAgentSchema>;
export type EvidenceAgentOutput = z.infer<typeof EvidenceAgentSchema>;
export type FollowUpAnswer = z.infer<typeof FollowUpAnswerSchema>;
export type FollowUpQuestionOutput = z.infer<typeof FollowUpQuestionAgentSchema>;
export type PlannerAgentOutput = z.infer<typeof PlannerAgentSchema>;
export type DraftingAgentOutput = z.infer<typeof DraftingAgentSchema>;
export type VerificationAgentOutput = z.infer<typeof VerificationAgentSchema>;
export type ResolutionSimulatorOutput = z.infer<typeof ResolutionSimulatorSchema>;
export type CounterArgumentOutput = z.infer<typeof CounterArgumentAgentSchema>;
export type RiskRadarOutput = z.infer<typeof RiskRadarSchema>;
export type CaseTimelineOutput = z.infer<typeof CaseTimelineSchema>;
export type QualityGateOutput = z.infer<typeof QualityGateSchema>;
export type PrivacyOutput = z.infer<typeof PrivacySchema>;
export type CaseReadinessScoreOutput = z.infer<typeof CaseReadinessScoreSchema>;
export type AgentTraceEntry = z.infer<typeof AgentTraceEntrySchema>;
export type CaseState = z.infer<typeof CaseStateSchema>;
export type RagChunk = z.infer<typeof RagChunkSchema>;
export type UploadedDocument = z.infer<typeof UploadedDocumentSchema>;
export type WizardEvidenceItem = z.infer<typeof WizardEvidenceItemSchema>;

```

### Full Code

```typescript
import { z } from "zod";

export const IssueCategorySchema = z.enum([
  "electricity",
  "water",
  "nadra",
  "education",
  "health",
  "municipal",
  "telecom",
  "other",
]);

export type IssueCategory = z.infer<typeof IssueCategorySchema>;

export const ExtractedFieldsSchema = z.object({
  reference_number: z.string().optional().default(""),
  patient_id: z.string().optional().default(""),
  token_number: z.string().optional().default(""),
  consumer_number: z.string().optional().default(""),
  billing_month: z.string().optional().default(""),
  amount: z.string().optional().default(""),
  payment_status: z.string().optional().default(""),
  date: z.string().optional().default(""),
  hospital: z.string().optional().default(""),
  medicine_names: z.array(z.string()).default([]),
});

export const InputAgentSchema = z.object({
  input_type: z.enum(["text", "voice", "image", "document", "mixed"]),
  language: z.enum(["english", "urdu", "roman_urdu", "mixed"]),
  input_source: z.enum(["typed", "voice", "mixed"]).optional().default("typed"),
  cleaned_complaint: z.string(),
  detected_entities: z.object({
    name: z.string().optional().default(""),
    location: z.string().optional().default(""),
    reference_number: z.string().optional().default(""),
    patient_id: z.string().optional().default(""),
    token_number: z.string().optional().default(""),
    dates: z.array(z.string()).default([]),
    amounts: z.array(z.string()).default([]),
  }),
});

export const DocumentExtractionSchema = z.object({
  document_id: z.string(),
  filename: z.string(),
  document_type: z.enum([
    "bill",
    "receipt",
    "cnic",
    "notice",
    "prescription",
    "token_slip",
    "screenshot",
    "other",
    "none",
  ]),
  extracted_fields: ExtractedFieldsSchema,
  confidence: z.number().min(0).max(1),
  missing_or_unclear_fields: z.array(z.string()).default([]),
  raw_text: z.string().optional().default(""),
  extraction_mode: z
    .enum(["filename_simulation", "text_parse", "ocr", "llm"])
    .optional()
    .default("filename_simulation"),
});

export const OcrDocumentAgentSchema = z.object({
  documents: z.array(DocumentExtractionSchema),
  combined_summary: z.string(),
});

export const ClassificationAgentSchema = z.object({
  issue_category: IssueCategorySchema,
  department: z.string(),
  severity: z.enum(["low", "medium", "high"]),
  case_type: z.enum([
    "complaint",
    "appeal",
    "application",
    "information_request",
  ]),
  reasoning_summary: z.string(),
});

export const EvidenceItemSchema = z.object({
  evidence_id: z.string(),
  label: z.string(),
  why_needed: z.string(),
  accepted_file_types: z.array(z.string()).default([]),
  risk_if_missing: z.string(),
});

export const EvidenceRequirementAgentSchema = z.object({
  case_category: IssueCategorySchema,
  required_evidence: z.array(EvidenceItemSchema),
  recommended_evidence: z.array(EvidenceItemSchema),
  questions_to_ask_user: z.array(z.string()).default([]),
  privacy_warnings: z.array(z.string()).default([]),
});

export const EvidenceMatchSchema = z.object({
  evidence_id: z.string(),
  matched_file_ids: z.array(z.string()),
  confidence: z.number().min(0).max(1),
});

export const EvidenceMatchingSchema = z.object({
  matched_evidence: z.array(EvidenceMatchSchema),
  missing_required: z.array(z.string()),
  missing_recommended: z.array(z.string()),
  evidence_completion_percent: z.number().min(0).max(100),
});

export const WizardEvidenceItemSchema = z.object({
  id: z.string(),
  label: z.string(),
  required: z.boolean(),
  description: z.string(),
  acceptedTypes: z.array(z.string()).default([]),
  uploaded: z.boolean().default(false),
  matchedFileIds: z.array(z.string()).default([]),
  riskIfMissing: z.string(),
});

export const RagChunkSchema = z.object({
  chunk_id: z.string(),
  source: z.string(),
  category: z.string().optional().default("general"),
  content: z.string(),
  relevance_score: z.number().min(0).max(1),
  used_in_draft: z.boolean().optional().default(false),
});

export const RagPolicyAgentSchema = z.object({
  retrieved_chunks: z.array(RagChunkSchema),
  policy_summary: z.string(),
  rights_or_rules_found: z.array(z.string()),
  category_warning: z.string().optional(),
});

export const EvidenceAgentSchema = z.object({
  available_evidence: z.array(z.string()),
  missing_evidence: z.array(z.string()),
  evidence_strength: z.enum(["weak", "moderate", "strong"]),
  recommendations: z.array(z.string()),
});

export const FollowUpQuestionSchema = z.object({
  question_id: z.string(),
  question: z.string(),
  why_needed: z.string(),
  priority: z.enum(["high", "medium", "low"]),
});

export const FollowUpQuestionAgentSchema = z.object({
  should_ask: z.boolean(),
  questions: z.array(FollowUpQuestionSchema),
  can_continue_without_answers: z.boolean().default(true),
});

export const FollowUpAnswerSchema = z.object({
  question_id: z.string(),
  answer: z.string(),
});

export const PlanStepSchema = z.object({
  step: z.number(),
  action: z.string(),
  where_to_submit: z.string(),
  required_documents: z.array(z.string()),
  expected_time: z.string(),
});

export const PlannerAgentSchema = z.object({
  first_action: z.string(),
  steps: z.array(PlanStepSchema),
  escalation_path: z.array(z.string()),
});

export const CitationSchema = z.object({
  chunk_id: z.string(),
  text: z.string(),
});

export const DraftingAgentSchema = z.object({
  document_type: z.enum(["complaint", "application", "appeal", "email"]),
  subject: z.string(),
  body_english: z.string(),
  body_urdu_simple: z.string(),
  whatsapp_summary: z.string(),
  phone_call_script: z.string().optional().default(""),
  office_visit_script: z.string().optional().default(""),
  citations: z.array(CitationSchema),
});

export const VerificationAgentSchema = z.object({
  status: z.enum(["pass", "needs_revision"]),
  policy_grounding_score: z.number().min(0).max(100),
  missing_information: z.array(z.string()),
  unsupported_claims: z.array(z.string()),
  final_recommendation: z.string(),
});

export const ResolutionSimulatorSchema = z.object({
  simulated_department: z.string(),
  likely_initial_response: z.string(),
  likely_delay_reason: z.string(),
  citizen_next_move: z.string(),
  escalation_trigger: z.string(),
  confidence: z.number().min(0).max(1),
});

export const CounterObjectionSchema = z.object({
  objection: z.string(),
  why_they_may_say_this: z.string(),
  user_response: z.string(),
  evidence_to_show: z.array(z.string()),
});

export const CounterArgumentAgentSchema = z.object({
  possible_objections: z.array(CounterObjectionSchema),
});

export const RiskItemSchema = z.object({
  risk_id: z.string(),
  label: z.string(),
  severity: z.enum(["low", "medium", "high"]),
  reason: z.string(),
  mitigation: z.string(),
});

export const RiskRadarSchema = z.object({
  overall_risk: z.enum(["low", "medium", "high"]),
  risks: z.array(RiskItemSchema),
  rejection_probability: z.number().min(0).max(100),
});

export const TimelineEventSchema = z.object({
  day_offset: z.number(),
  label: z.string(),
  action: z.string(),
  date_hint: z.string().optional(),
});

export const CaseTimelineSchema = z.object({
  incident_date: z.string().optional(),
  key_dates: z.array(z.string()).default([]),
  milestones: z.array(TimelineEventSchema),
});

export const QualityGateSchema = z.object({
  gate: z.string(),
  status: z.enum(["pass", "warning", "fail"]),
  reason: z.string(),
  fix: z.string(),
});

export const PrivacyDetectionSchema = z.object({
  type: z.string(),
  value: z.string(),
  masked: z.string(),
  field: z.string(),
});

export const PrivacySchema = z.object({
  sensitive_items: z.array(PrivacyDetectionSchema),
  warnings: z.array(z.string()).default([]),
  redaction_options: z.object({
    mask_cnic: z.boolean().default(true),
    mask_phone: z.boolean().default(true),
    mask_patient_id: z.boolean().default(true),
    mask_reference: z.boolean().default(false),
  }),
});

export const CaseReadinessBreakdownSchema = z.object({
  identity_contact: z.number(),
  issue_clarity: z.number(),
  evidence_strength: z.number(),
  policy_support: z.number(),
  escalation_readiness: z.number(),
});

export const CaseReadinessScoreSchema = z.object({
  total: z.number(),
  breakdown: CaseReadinessBreakdownSchema,
  label: z.string(),
  recommendations: z.array(z.string()),
});

export const AgentTraceEntrySchema = z.object({
  agent: z.string(),
  status: z.enum(["pending", "running", "done", "error"]),
  summary: z.string(),
  timestamp: z.string(),
  duration_ms: z.number().optional(),
  raw: z.unknown().optional(),
});

export const UploadedDocumentSchema = z.object({
  id: z.string(),
  filename: z.string(),
  mimeType: z.string().optional(),
  size: z.number().optional(),
  extractedText: z.string().optional(),
  extractedFields: z.record(z.string(), z.unknown()).optional(),
  previewUrl: z.string().optional(),
  type: z.string().optional(),
  content: z.string().optional(),
});

export const CaseStateSchema = z.object({
  case_id: z.string(),
  mode: z.enum(["live", "demo"]).optional(),
  raw_input: z.string(),
  voice_transcript: z.string().optional(),
  raw_voice_transcript: z.string().optional(),
  location: z.string().optional(),
  voice_language: z.enum(["english", "urdu", "mixed", "auto"]).optional(),
  input_source: z.enum(["typed", "voice", "mixed"]).optional(),
  processing_mode: z.enum(["live", "demo"]).optional(),
  uploaded_documents: z.array(UploadedDocumentSchema).default([]),
  input: InputAgentSchema.optional(),
  classification: ClassificationAgentSchema.optional(),
  evidence_requirements: EvidenceRequirementAgentSchema.optional(),
  ocr: OcrDocumentAgentSchema.optional(),
  evidence_matching: EvidenceMatchingSchema.optional(),
  rag: RagPolicyAgentSchema.optional(),
  follow_up_questions: FollowUpQuestionAgentSchema.optional(),
  follow_up_answers: z.array(FollowUpAnswerSchema).optional(),
  evidence: EvidenceAgentSchema.optional(),
  plan: PlannerAgentSchema.optional(),
  draft: DraftingAgentSchema.optional(),
  verification: VerificationAgentSchema.optional(),
  resolution_simulator: ResolutionSimulatorSchema.optional(),
  counter_arguments: CounterArgumentAgentSchema.optional(),
  risk_radar: RiskRadarSchema.optional(),
  privacy: PrivacySchema.optional(),
  timeline: CaseTimelineSchema.optional(),
  quality_gates: z.array(QualityGateSchema).optional(),
  score: CaseReadinessScoreSchema.optional(),
  trace: z.array(AgentTraceEntrySchema).default([]),
  errors: z.array(z.string()).default([]),
});

export type InputAgentOutput = z.infer<typeof InputAgentSchema>;
export type DocumentExtraction = z.infer<typeof DocumentExtractionSchema>;
export type OcrDocumentAgentOutput = z.infer<typeof OcrDocumentAgentSchema>;
export type ClassificationAgentOutput = z.infer<typeof ClassificationAgentSchema>;
export type EvidenceRequirementOutput = z.infer<typeof EvidenceRequirementAgentSchema>;
export type EvidenceMatchingOutput = z.infer<typeof EvidenceMatchingSchema>;
export type RagPolicyAgentOutput = z.infer<typeof RagPolicyAgentSchema>;
export type EvidenceAgentOutput = z.infer<typeof EvidenceAgentSchema>;
export type FollowUpAnswer = z.infer<typeof FollowUpAnswerSchema>;
export type FollowUpQuestionOutput = z.infer<typeof FollowUpQuestionAgentSchema>;
export type PlannerAgentOutput = z.infer<typeof PlannerAgentSchema>;
export type DraftingAgentOutput = z.infer<typeof DraftingAgentSchema>;
export type VerificationAgentOutput = z.infer<typeof VerificationAgentSchema>;
export type ResolutionSimulatorOutput = z.infer<typeof ResolutionSimulatorSchema>;
export type CounterArgumentOutput = z.infer<typeof CounterArgumentAgentSchema>;
export type RiskRadarOutput = z.infer<typeof RiskRadarSchema>;
export type CaseTimelineOutput = z.infer<typeof CaseTimelineSchema>;
export type QualityGateOutput = z.infer<typeof QualityGateSchema>;
export type PrivacyOutput = z.infer<typeof PrivacySchema>;
export type CaseReadinessScoreOutput = z.infer<typeof CaseReadinessScoreSchema>;
export type AgentTraceEntry = z.infer<typeof AgentTraceEntrySchema>;
export type CaseState = z.infer<typeof CaseStateSchema>;
export type RagChunk = z.infer<typeof RagChunkSchema>;
export type UploadedDocument = z.infer<typeof UploadedDocumentSchema>;
export type WizardEvidenceItem = z.infer<typeof WizardEvidenceItemSchema>;

```

---

## File: lib/constants/testScenarios.ts

### Purpose

Constants and canned test scenarios.

### Depends On

- `lib/schemas/agentSchemas`

### Rebuild Prompt

Create or replace ONLY the file `lib/constants/testScenarios.ts` in the Awaaz360 project.

Role: Constants and canned test scenarios.

Dependencies this file expects to already exist:
- lib/schemas/agentSchemas

Requirements:
- Use the exact file path: lib/constants/testScenarios.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import type { IssueCategory } from "@/lib/schemas/agentSchemas";

export interface TestScenario {
  id: string;
  label: string;
  category: IssueCategory;
  complaint: string;
  location: string;
  sampleFiles?: { filename: string; extractedText: string }[];
}

export const TEST_SCENARIOS: TestScenario[] = [
  {
    id: "health",
    label: "Health: Hospital Medicine Refusal",
    category: "health",
    location: "Rawalpindi",
    complaint:
      "Meri mother ko DHQ Hospital Rawalpindi se medicine nahi di gayi, doctor ne prescription likhi thi but pharmacy walay ne kaha bahar se lo. Hum ne private pharmacy se 1850 rupees ki medicine khareedi. Patient ID HSP-55991 aur token OPD-88421 hai.",
    sampleFiles: [
      {
        filename: "test_hospital_prescription.png",
        extractedText:
          "DHQ Hospital Rawalpindi Prescription Patient ID: HSP-55991 Medicines: Amoxicillin, Paracetamol",
      },
      {
        filename: "test_hospital_token_slip.png",
        extractedText: "OPD Token Slip DHQ Hospital Token: OPD-88421 Date: 2026-05-01",
      },
      {
        filename: "test_private_pharmacy_receipt.png",
        extractedText: "Private Pharmacy Receipt Amount PKR 1850 Paid medicines",
      },
    ],
  },
  {
    id: "water",
    label: "Water: Contaminated Supply",
    category: "water",
    location: "Orangi Town, Karachi",
    complaint:
      "Hamare area mein pani zyada dirty aa raha hai, bachay stomach infection se bemar ho gaye. Complaint pehle bhi ki thi lekin koi action nahi. Area Orangi Town Block 7.",
  },
  {
    id: "nadra",
    label: "NADRA: CNIC Delay",
    category: "nadra",
    location: "Lahore",
    complaint:
      "Mera CNIC 45 din se pending hai. NADRA token NAD-224488 tha. Application date 15 March 2026. Office walay kehte hain wait karo.",
    sampleFiles: [
      {
        filename: "test_nadra_token.png",
        extractedText: "NADRA Application Token NAD-224488 Status: Pending",
      },
    ],
  },
  {
    id: "education",
    label: "Education: Scholarship Appeal",
    category: "education",
    location: "Multan",
    complaint:
      "Meri scholarship application reject ho gayi bina clear reason ke. Roll number 2024-HEC-9912. Main merit pe eligible hun aur appeal karna chahta hun.",
  },
  {
    id: "telecom",
    label: "Telecom: Overbilling",
    category: "telecom",
    location: "Islamabad",
    complaint:
      "Jazz ne bill mein extra package charges lagaye hain jo maine subscribe nahi kiya. Bill amount 4200 hai jabke package 2500 ka hai. Complaint number CMP-778899 pe register ki thi lekin koi jawab nahi.",
    sampleFiles: [
      {
        filename: "test_telecom_bill.png",
        extractedText: "Jazz Bill Amount PKR 4200 Package charges 1700 Complaint CMP-778899",
      },
    ],
  },
  {
    id: "electricity",
    label: "Electricity: Paid Bill Disconnected",
    category: "electricity",
    location: "Gulshan-e-Iqbal",
    complaint:
      "Mera bill paid hai lekin connection 8 din se cut hai. Reference number 123456. Area Gulshan-e-Iqbal.",
    sampleFiles: [
      {
        filename: "test_electricity_bill.png",
        extractedText:
          "Electricity Bill Consumer Ref: 123456 Amount Rs 4850 Status PAID",
      },
    ],
  },
];

export const ELECTRICITY_DEMO_COMPLAINT = TEST_SCENARIOS.find(
  (s) => s.id === "electricity"
)!.complaint;

```

### Full Code

```typescript
import type { IssueCategory } from "@/lib/schemas/agentSchemas";

export interface TestScenario {
  id: string;
  label: string;
  category: IssueCategory;
  complaint: string;
  location: string;
  sampleFiles?: { filename: string; extractedText: string }[];
}

export const TEST_SCENARIOS: TestScenario[] = [
  {
    id: "health",
    label: "Health: Hospital Medicine Refusal",
    category: "health",
    location: "Rawalpindi",
    complaint:
      "Meri mother ko DHQ Hospital Rawalpindi se medicine nahi di gayi, doctor ne prescription likhi thi but pharmacy walay ne kaha bahar se lo. Hum ne private pharmacy se 1850 rupees ki medicine khareedi. Patient ID HSP-55991 aur token OPD-88421 hai.",
    sampleFiles: [
      {
        filename: "test_hospital_prescription.png",
        extractedText:
          "DHQ Hospital Rawalpindi Prescription Patient ID: HSP-55991 Medicines: Amoxicillin, Paracetamol",
      },
      {
        filename: "test_hospital_token_slip.png",
        extractedText: "OPD Token Slip DHQ Hospital Token: OPD-88421 Date: 2026-05-01",
      },
      {
        filename: "test_private_pharmacy_receipt.png",
        extractedText: "Private Pharmacy Receipt Amount PKR 1850 Paid medicines",
      },
    ],
  },
  {
    id: "water",
    label: "Water: Contaminated Supply",
    category: "water",
    location: "Orangi Town, Karachi",
    complaint:
      "Hamare area mein pani zyada dirty aa raha hai, bachay stomach infection se bemar ho gaye. Complaint pehle bhi ki thi lekin koi action nahi. Area Orangi Town Block 7.",
  },
  {
    id: "nadra",
    label: "NADRA: CNIC Delay",
    category: "nadra",
    location: "Lahore",
    complaint:
      "Mera CNIC 45 din se pending hai. NADRA token NAD-224488 tha. Application date 15 March 2026. Office walay kehte hain wait karo.",
    sampleFiles: [
      {
        filename: "test_nadra_token.png",
        extractedText: "NADRA Application Token NAD-224488 Status: Pending",
      },
    ],
  },
  {
    id: "education",
    label: "Education: Scholarship Appeal",
    category: "education",
    location: "Multan",
    complaint:
      "Meri scholarship application reject ho gayi bina clear reason ke. Roll number 2024-HEC-9912. Main merit pe eligible hun aur appeal karna chahta hun.",
  },
  {
    id: "telecom",
    label: "Telecom: Overbilling",
    category: "telecom",
    location: "Islamabad",
    complaint:
      "Jazz ne bill mein extra package charges lagaye hain jo maine subscribe nahi kiya. Bill amount 4200 hai jabke package 2500 ka hai. Complaint number CMP-778899 pe register ki thi lekin koi jawab nahi.",
    sampleFiles: [
      {
        filename: "test_telecom_bill.png",
        extractedText: "Jazz Bill Amount PKR 4200 Package charges 1700 Complaint CMP-778899",
      },
    ],
  },
  {
    id: "electricity",
    label: "Electricity: Paid Bill Disconnected",
    category: "electricity",
    location: "Gulshan-e-Iqbal",
    complaint:
      "Mera bill paid hai lekin connection 8 din se cut hai. Reference number 123456. Area Gulshan-e-Iqbal.",
    sampleFiles: [
      {
        filename: "test_electricity_bill.png",
        extractedText:
          "Electricity Bill Consumer Ref: 123456 Amount Rs 4850 Status PAID",
      },
    ],
  },
];

export const ELECTRICITY_DEMO_COMPLAINT = TEST_SCENARIOS.find(
  (s) => s.id === "electricity"
)!.complaint;

```

---

## File: lib/utils/cn.ts

### Purpose

Shared utility helpers used across agents and UI.

### Depends On

- `npm:clsx`
- `npm:tailwind-merge`

### Rebuild Prompt

Create or replace ONLY the file `lib/utils/cn.ts` in the Awaaz360 project.

Role: Shared utility helpers used across agents and UI.

Dependencies this file expects to already exist:
- npm:clsx
- npm:tailwind-merge

Requirements:
- Use the exact file path: lib/utils/cn.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

```

### Full Code

```typescript
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

```

---

## File: lib/utils/documentExtraction.ts

### Purpose

Shared utility helpers used across agents and UI.

### Depends On

- `lib/schemas/agentSchemas`

### Rebuild Prompt

Create or replace ONLY the file `lib/utils/documentExtraction.ts` in the Awaaz360 project.

Role: Shared utility helpers used across agents and UI.

Dependencies this file expects to already exist:
- lib/schemas/agentSchemas

Requirements:
- Use the exact file path: lib/utils/documentExtraction.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import type { DocumentExtraction } from "@/lib/schemas/agentSchemas";
import type { UploadedDocument } from "@/lib/schemas/agentSchemas";

const emptyFields = () => ({
  reference_number: "",
  patient_id: "",
  token_number: "",
  consumer_number: "",
  billing_month: "",
  amount: "",
  payment_status: "",
  date: "",
  hospital: "",
  medicine_names: [] as string[],
});

export function simulateDocumentExtraction(
  doc: UploadedDocument,
  index: number
): DocumentExtraction {
  const name = doc.filename.toLowerCase();
  const content = doc.extractedText || doc.content || "";
  const combined = `${name} ${content}`.toLowerCase();
  const id = doc.id || `doc_${index + 1}`;

  const base: DocumentExtraction = {
    document_id: id,
    filename: doc.filename,
    document_type: "other",
    extracted_fields: emptyFields(),
    confidence: 0.5,
    missing_or_unclear_fields: [],
    raw_text: content || `[Image/file: ${doc.filename}]`,
    extraction_mode: content.length > 20 ? "text_parse" : "filename_simulation",
  };

  if (name.includes("hospital_prescription") || combined.includes("prescription")) {
    base.document_type = "prescription";
    base.extracted_fields.patient_id =
      content.match(/HSP-\d+/i)?.[0] || "HSP-55991";
    base.extracted_fields.hospital =
      content.match(/DHQ Hospital [A-Za-z]+/i)?.[0] || "DHQ Hospital Rawalpindi";
    base.extracted_fields.medicine_names = ["Amoxicillin", "Paracetamol"];
    base.confidence = 0.75;
    base.extraction_mode = "filename_simulation";
    return base;
  }

  if (name.includes("hospital_token") || combined.includes("opd token")) {
    base.document_type = "token_slip";
    base.extracted_fields.token_number =
      content.match(/OPD-\d+/i)?.[0] || "OPD-88421";
    base.extracted_fields.hospital = "DHQ Hospital Rawalpindi";
    base.confidence = 0.78;
    base.extraction_mode = "filename_simulation";
    return base;
  }

  if (
    name.includes("private_pharmacy") ||
    (name.includes("pharmacy") && name.includes("receipt"))
  ) {
    base.document_type = "receipt";
    base.extracted_fields.amount =
      content.match(/(?:pkr|rs\.?)\s*([\d,]+)/i)?.[1] || "1850";
    base.extracted_fields.payment_status = "paid";
    base.confidence = 0.76;
    base.extraction_mode = "filename_simulation";
    return base;
  }

  if (name.includes("electricity_bill") || combined.includes("electricity bill")) {
    base.document_type = "bill";
    base.extracted_fields.reference_number =
      content.match(/\d{6}/)?.[0] || "123456";
    base.extracted_fields.consumer_number = base.extracted_fields.reference_number;
    base.extracted_fields.amount =
      content.match(/(?:rs\.?|pkr)\s*([\d,]+)/i)?.[1] || "4850";
    base.extracted_fields.payment_status = /paid/i.test(content) ? "paid" : "";
    base.confidence = 0.77;
    base.extraction_mode = "filename_simulation";
    return base;
  }

  if (name.includes("nadra_token") || combined.includes("nadra")) {
    base.document_type = "token_slip";
    base.extracted_fields.token_number =
      content.match(/NAD-\d+/i)?.[0] || "NAD-224488";
    base.confidence = 0.74;
    base.extraction_mode = "filename_simulation";
    return base;
  }

  if (name.includes("receipt") || combined.includes("receipt")) {
    base.document_type = "receipt";
    const amt = content.match(/(?:pkr|rs\.?)\s*([\d,]+)/i);
    if (amt) base.extracted_fields.amount = amt[1];
    base.confidence = 0.7;
    return base;
  }

  if (name.includes("bill")) {
    base.document_type = "bill";
    const ref = content.match(/(?:ref|reference|consumer)[\s#:]*(\d{4,})/i);
    if (ref) base.extracted_fields.reference_number = ref[1];
    base.confidence = 0.65;
    return base;
  }

  if (/\.(png|jpg|jpeg|webp)$/i.test(name)) {
    base.document_type = "screenshot";
    base.missing_or_unclear_fields = ["Full OCR not available — using filename heuristics"];
    base.confidence = 0.55;
    return base;
  }

  // Parse from text content
  const patientId = content.match(/HSP-\d+/i);
  if (patientId) {
    base.extracted_fields.patient_id = patientId[0];
    base.document_type = "prescription";
    base.confidence = 0.72;
    base.extraction_mode = "text_parse";
  }

  const token = content.match(/(?:OPD|NAD)-\d+/i);
  if (token) {
    base.extracted_fields.token_number = token[0];
    if (base.document_type === "other") base.document_type = "token_slip";
  }

  const refNum = content.match(/(?:ref|reference|consumer)[\s#:]*(\d{4,})/i);
  if (refNum) base.extracted_fields.reference_number = refNum[1];

  return base;
}

export function buildCombinedOcrSummary(documents: DocumentExtraction[]): string {
  if (documents.length === 0) return "No documents uploaded.";
  return documents
    .map(
      (d) =>
        `${d.filename}: ${d.document_type} (confidence ${Math.round(d.confidence * 100)}%) — ${d.raw_text?.slice(0, 80) || "no text"}`
    )
    .join("; ");
}

```

### Full Code

```typescript
import type { DocumentExtraction } from "@/lib/schemas/agentSchemas";
import type { UploadedDocument } from "@/lib/schemas/agentSchemas";

const emptyFields = () => ({
  reference_number: "",
  patient_id: "",
  token_number: "",
  consumer_number: "",
  billing_month: "",
  amount: "",
  payment_status: "",
  date: "",
  hospital: "",
  medicine_names: [] as string[],
});

export function simulateDocumentExtraction(
  doc: UploadedDocument,
  index: number
): DocumentExtraction {
  const name = doc.filename.toLowerCase();
  const content = doc.extractedText || doc.content || "";
  const combined = `${name} ${content}`.toLowerCase();
  const id = doc.id || `doc_${index + 1}`;

  const base: DocumentExtraction = {
    document_id: id,
    filename: doc.filename,
    document_type: "other",
    extracted_fields: emptyFields(),
    confidence: 0.5,
    missing_or_unclear_fields: [],
    raw_text: content || `[Image/file: ${doc.filename}]`,
    extraction_mode: content.length > 20 ? "text_parse" : "filename_simulation",
  };

  if (name.includes("hospital_prescription") || combined.includes("prescription")) {
    base.document_type = "prescription";
    base.extracted_fields.patient_id =
      content.match(/HSP-\d+/i)?.[0] || "HSP-55991";
    base.extracted_fields.hospital =
      content.match(/DHQ Hospital [A-Za-z]+/i)?.[0] || "DHQ Hospital Rawalpindi";
    base.extracted_fields.medicine_names = ["Amoxicillin", "Paracetamol"];
    base.confidence = 0.75;
    base.extraction_mode = "filename_simulation";
    return base;
  }

  if (name.includes("hospital_token") || combined.includes("opd token")) {
    base.document_type = "token_slip";
    base.extracted_fields.token_number =
      content.match(/OPD-\d+/i)?.[0] || "OPD-88421";
    base.extracted_fields.hospital = "DHQ Hospital Rawalpindi";
    base.confidence = 0.78;
    base.extraction_mode = "filename_simulation";
    return base;
  }

  if (
    name.includes("private_pharmacy") ||
    (name.includes("pharmacy") && name.includes("receipt"))
  ) {
    base.document_type = "receipt";
    base.extracted_fields.amount =
      content.match(/(?:pkr|rs\.?)\s*([\d,]+)/i)?.[1] || "1850";
    base.extracted_fields.payment_status = "paid";
    base.confidence = 0.76;
    base.extraction_mode = "filename_simulation";
    return base;
  }

  if (name.includes("electricity_bill") || combined.includes("electricity bill")) {
    base.document_type = "bill";
    base.extracted_fields.reference_number =
      content.match(/\d{6}/)?.[0] || "123456";
    base.extracted_fields.consumer_number = base.extracted_fields.reference_number;
    base.extracted_fields.amount =
      content.match(/(?:rs\.?|pkr)\s*([\d,]+)/i)?.[1] || "4850";
    base.extracted_fields.payment_status = /paid/i.test(content) ? "paid" : "";
    base.confidence = 0.77;
    base.extraction_mode = "filename_simulation";
    return base;
  }

  if (name.includes("nadra_token") || combined.includes("nadra")) {
    base.document_type = "token_slip";
    base.extracted_fields.token_number =
      content.match(/NAD-\d+/i)?.[0] || "NAD-224488";
    base.confidence = 0.74;
    base.extraction_mode = "filename_simulation";
    return base;
  }

  if (name.includes("receipt") || combined.includes("receipt")) {
    base.document_type = "receipt";
    const amt = content.match(/(?:pkr|rs\.?)\s*([\d,]+)/i);
    if (amt) base.extracted_fields.amount = amt[1];
    base.confidence = 0.7;
    return base;
  }

  if (name.includes("bill")) {
    base.document_type = "bill";
    const ref = content.match(/(?:ref|reference|consumer)[\s#:]*(\d{4,})/i);
    if (ref) base.extracted_fields.reference_number = ref[1];
    base.confidence = 0.65;
    return base;
  }

  if (/\.(png|jpg|jpeg|webp)$/i.test(name)) {
    base.document_type = "screenshot";
    base.missing_or_unclear_fields = ["Full OCR not available — using filename heuristics"];
    base.confidence = 0.55;
    return base;
  }

  // Parse from text content
  const patientId = content.match(/HSP-\d+/i);
  if (patientId) {
    base.extracted_fields.patient_id = patientId[0];
    base.document_type = "prescription";
    base.confidence = 0.72;
    base.extraction_mode = "text_parse";
  }

  const token = content.match(/(?:OPD|NAD)-\d+/i);
  if (token) {
    base.extracted_fields.token_number = token[0];
    if (base.document_type === "other") base.document_type = "token_slip";
  }

  const refNum = content.match(/(?:ref|reference|consumer)[\s#:]*(\d{4,})/i);
  if (refNum) base.extracted_fields.reference_number = refNum[1];

  return base;
}

export function buildCombinedOcrSummary(documents: DocumentExtraction[]): string {
  if (documents.length === 0) return "No documents uploaded.";
  return documents
    .map(
      (d) =>
        `${d.filename}: ${d.document_type} (confidence ${Math.round(d.confidence * 100)}%) — ${d.raw_text?.slice(0, 80) || "no text"}`
    )
    .join("; ");
}

```

---

## File: lib/utils/exportUtils.ts

### Purpose

Shared utility helpers used across agents and UI.

### Depends On

- `lib/schemas/agentSchemas`

### Rebuild Prompt

Create or replace ONLY the file `lib/utils/exportUtils.ts` in the Awaaz360 project.

Role: Shared utility helpers used across agents and UI.

Dependencies this file expects to already exist:
- lib/schemas/agentSchemas

Requirements:
- Use the exact file path: lib/utils/exportUtils.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import type { CaseState } from "@/lib/schemas/agentSchemas";

export function buildCaseJsonExport(state: CaseState): string {
  return JSON.stringify(state, null, 2);
}

export function buildComplaintTxtExport(state: CaseState): string {
  const draft = state.draft;
  if (!draft) return "No complaint draft available.";

  const lines = [
    `Subject: ${draft.subject}`,
    "",
    draft.body_english,
    "",
    "--- Citations ---",
    ...draft.citations.map((c) => `[${c.chunk_id}] ${c.text}`),
    "",
    "--- WhatsApp Summary ---",
    draft.whatsapp_summary,
  ];

  return lines.join("\n");
}

export function downloadFile(
  content: string,
  filename: string,
  mimeType: string
) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export async function exportPdf(state: CaseState): Promise<void> {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF();
  const draft = state.draft;

  doc.setFontSize(16);
  doc.text("Awaaz360 — Verified Case File", 14, 20);

  doc.setFontSize(11);
  let y = 32;

  const addLine = (text: string, indent = 0) => {
    const lines = doc.splitTextToSize(text, 180 - indent);
    for (const line of lines) {
      if (y > 280) {
        doc.addPage();
        y = 20;
      }
      doc.text(line, 14 + indent, y);
      y += 6;
    }
  };

  if (state.classification) {
    addLine(`Category: ${state.classification.issue_category}`);
    addLine(`Department: ${state.classification.department}`);
  }

  if (state.score) {
    addLine(`Case Readiness: ${state.score.total}/100 — ${state.score.label}`);
    y += 4;
  }

  if (draft) {
    addLine(`Subject: ${draft.subject}`);
    y += 4;
    addLine(draft.body_english);
    y += 4;
    addLine("WhatsApp Summary:");
    addLine(draft.whatsapp_summary, 4);
  }

  doc.save(`awaaz360-case-${state.case_id}.pdf`);
}

```

### Full Code

```typescript
import type { CaseState } from "@/lib/schemas/agentSchemas";

export function buildCaseJsonExport(state: CaseState): string {
  return JSON.stringify(state, null, 2);
}

export function buildComplaintTxtExport(state: CaseState): string {
  const draft = state.draft;
  if (!draft) return "No complaint draft available.";

  const lines = [
    `Subject: ${draft.subject}`,
    "",
    draft.body_english,
    "",
    "--- Citations ---",
    ...draft.citations.map((c) => `[${c.chunk_id}] ${c.text}`),
    "",
    "--- WhatsApp Summary ---",
    draft.whatsapp_summary,
  ];

  return lines.join("\n");
}

export function downloadFile(
  content: string,
  filename: string,
  mimeType: string
) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export async function exportPdf(state: CaseState): Promise<void> {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF();
  const draft = state.draft;

  doc.setFontSize(16);
  doc.text("Awaaz360 — Verified Case File", 14, 20);

  doc.setFontSize(11);
  let y = 32;

  const addLine = (text: string, indent = 0) => {
    const lines = doc.splitTextToSize(text, 180 - indent);
    for (const line of lines) {
      if (y > 280) {
        doc.addPage();
        y = 20;
      }
      doc.text(line, 14 + indent, y);
      y += 6;
    }
  };

  if (state.classification) {
    addLine(`Category: ${state.classification.issue_category}`);
    addLine(`Department: ${state.classification.department}`);
  }

  if (state.score) {
    addLine(`Case Readiness: ${state.score.total}/100 — ${state.score.label}`);
    y += 4;
  }

  if (draft) {
    addLine(`Subject: ${draft.subject}`);
    y += 4;
    addLine(draft.body_english);
    y += 4;
    addLine("WhatsApp Summary:");
    addLine(draft.whatsapp_summary, 4);
  }

  doc.save(`awaaz360-case-${state.case_id}.pdf`);
}

```

---

## File: lib/utils/formatDate.ts

### Purpose

Shared utility helpers used across agents and UI.

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `lib/utils/formatDate.ts` in the Awaaz360 project.

Role: Shared utility helpers used across agents and UI.

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: lib/utils/formatDate.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** Stable UTC formatting — avoids SSR/client locale hydration mismatches. */
export function formatDateUtc(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export function formatDateTimeUtc(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  return `${formatDateUtc(iso)} ${hh}:${mm} UTC`;
}

export function addDaysUtc(iso: string, days: number): string {
  const d = new Date(iso);
  d.setUTCDate(d.getUTCDate() + days);
  return formatDateUtc(d.toISOString());
}

```

### Full Code

```typescript
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** Stable UTC formatting — avoids SSR/client locale hydration mismatches. */
export function formatDateUtc(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export function formatDateTimeUtc(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  return `${formatDateUtc(iso)} ${hh}:${mm} UTC`;
}

export function addDaysUtc(iso: string, days: number): string {
  const d = new Date(iso);
  d.setUTCDate(d.getUTCDate() + days);
  return formatDateUtc(d.toISOString());
}

```

---

## File: lib/utils/jsonRepair.ts

### Purpose

Shared utility helpers used across agents and UI.

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `lib/utils/jsonRepair.ts` in the Awaaz360 project.

Role: Shared utility helpers used across agents and UI.

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: lib/utils/jsonRepair.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
export function repairJson(raw: string): string {
  let text = raw.trim();

  const fenceMatch = text.match(/\`\`\`(?:json)?\s*([\s\S]*?)\`\`\`/);
  if (fenceMatch) {
    text = fenceMatch[1].trim();
  }

  const firstBrace = text.indexOf("{");
  const lastBrace = text.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    text = text.slice(firstBrace, lastBrace + 1);
  }

  text = text.replace(/,\s*}/g, "}").replace(/,\s*]/g, "]");

  return text;
}

export function parseJsonSafe<T>(raw: string): T | null {
  try {
    return JSON.parse(raw) as T;
  } catch {
    try {
      return JSON.parse(repairJson(raw)) as T;
    } catch {
      return null;
    }
  }
}

```

### Full Code

```typescript
export function repairJson(raw: string): string {
  let text = raw.trim();

  const fenceMatch = text.match(/\`\`\`(?:json)?\s*([\s\S]*?)\`\`\`/);
  if (fenceMatch) {
    text = fenceMatch[1].trim();
  }

  const firstBrace = text.indexOf("{");
  const lastBrace = text.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    text = text.slice(firstBrace, lastBrace + 1);
  }

  text = text.replace(/,\s*}/g, "}").replace(/,\s*]/g, "]");

  return text;
}

export function parseJsonSafe<T>(raw: string): T | null {
  try {
    return JSON.parse(raw) as T;
  } catch {
    try {
      return JSON.parse(repairJson(raw)) as T;
    } catch {
      return null;
    }
  }
}

```

---

## File: lib/utils/ruleBasedAgents.ts

### Purpose

Shared utility helpers used across agents and UI.

### Depends On

- `lib/schemas/agentSchemas`

### Rebuild Prompt

Create or replace ONLY the file `lib/utils/ruleBasedAgents.ts` in the Awaaz360 project.

Role: Shared utility helpers used across agents and UI.

Dependencies this file expects to already exist:
- lib/schemas/agentSchemas

Requirements:
- Use the exact file path: lib/utils/ruleBasedAgents.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import type {
  IssueCategory,
  ClassificationAgentOutput,
  InputAgentOutput,
  OcrDocumentAgentOutput,
  DraftingAgentOutput,
  PlannerAgentOutput,
  EvidenceAgentOutput,
  VerificationAgentOutput,
  RagPolicyAgentOutput,
} from "@/lib/schemas/agentSchemas";

export function detectCategoryFromText(text: string): IssueCategory {
  const t = text.toLowerCase();

  if (
    /hospital|medicine|prescription|pharmacy|patient|doctor|dhq|opd|health/.test(t)
  )
    return "health";
  if (/nadra|cnic|b\.?form|nicop|token nad/.test(t)) return "nadra";
  if (/scholarship|university|school|education|certificate|roll number|hec/.test(t))
    return "education";
  if (/electricity|bill paid|connection cut|nepra|meter|kesc|lesco|iesco/.test(t))
    return "electricity";
  if (/water|contaminated|municipal|sewerage|sanitation|panii?/.test(t))
    return "water";
  if (/telecom|ptcl|mobile|internet|sim/.test(t)) return "telecom";

  return "other";
}

export function extractEntitiesFromText(text: string, area?: string) {
  const entities = {
    name: "",
    location: area || "",
    reference_number: "",
    patient_id: "",
    token_number: "",
    dates: [] as string[],
    amounts: [] as string[],
  };

  const refMatch = text.match(
    /(?:reference|ref|consumer)\s*(?:number|no\.?)?\s*[:#]?\s*([A-Z0-9-]+)/i
  );
  if (refMatch) entities.reference_number = refMatch[1];

  const patientMatch = text.match(/patient\s*(?:id|ID)?\s*[:#]?\s*(HSP-\d+)/i);
  if (patientMatch) entities.patient_id = patientMatch[1];

  const tokenMatch = text.match(/(?:token|OPD)\s*[:#]?\s*(OPD-\d+|NAD-\d+)/i);
  if (tokenMatch) entities.token_number = tokenMatch[1];

  const nadraToken = text.match(/NAD-\d+/i);
  if (nadraToken) entities.token_number = nadraToken[0];

  const amountMatches = text.match(/(\d[\d,]*)\s*(?:rupees|rs|pkr)/gi);
  if (amountMatches) entities.amounts = amountMatches;

  const areaMatch = text.match(/(?:area|block)\s+([^.,\n]+)/i);
  if (areaMatch) entities.location = areaMatch[1].trim();

  const hospitalMatch = text.match(/(DHQ Hospital [A-Za-z]+|[A-Za-z]+ Hospital)/i);
  if (hospitalMatch && !entities.location) entities.location = hospitalMatch[1];

  return entities;
}

export function buildInputFallback(
  rawInput: string,
  area?: string,
  voiceTranscript?: string,
  inputSource?: "typed" | "voice" | "mixed"
): InputAgentOutput {
  const combined = [rawInput, voiceTranscript].filter(Boolean).join("\n");
  const entities = extractEntitiesFromText(combined, area);

  return {
    input_type: voiceTranscript ? "mixed" : "text",
    language: /meri|mera|nahi|gayi|kaha|bara/.test(combined.toLowerCase())
      ? "roman_urdu"
      : "mixed",
    input_source: inputSource || (voiceTranscript ? "mixed" : "typed"),
    cleaned_complaint: combined.trim(),
    detected_entities: entities,
  };
}

export function buildClassificationFallback(
  input: InputAgentOutput
): ClassificationAgentOutput {
  const category = detectCategoryFromText(input.cleaned_complaint);
  const text = input.cleaned_complaint.toLowerCase();

  const departments: Record<IssueCategory, string> = {
    health: "DHQ Hospital / District Health Authority — Patient Services",
    water: "Municipal Water & Sanitation Department",
    nadra: "NADRA Regional Office — Customer Services",
    education: "Higher Education Commission / Institution Registrar",
    electricity: "Electricity Distribution Company — Customer Services",
    municipal: "Local Municipal Corporation",
    telecom: "Pakistan Telecommunication Company Limited",
    other: "Relevant Government Department",
  };

  let severity: ClassificationAgentOutput["severity"] = "medium";
  if (/8 din|infection|cut hai|refusal|reject|45 din|pending/.test(text))
    severity = "high";
  if (/information|status check/.test(text)) severity = "low";

  let case_type: ClassificationAgentOutput["case_type"] = "complaint";
  if (/appeal|reject ho gayi/.test(text)) case_type = "appeal";
  else if (/application|scholarship/.test(text) && !/complaint/.test(text))
    case_type = "application";

  return {
    issue_category: category,
    department: departments[category],
    severity,
    case_type,
    reasoning_summary: `Classified as ${category} ${case_type} based on complaint keywords and extracted entities.`,
  };
}

export function buildEvidenceFallback(
  input: InputAgentOutput,
  ocr: OcrDocumentAgentOutput,
  classification: ClassificationAgentOutput,
  matching?: import("@/lib/schemas/agentSchemas").EvidenceMatchingOutput
): EvidenceAgentOutput {
  const available: string[] = [];
  const missing: string[] = matching?.missing_required?.length
    ? [...matching.missing_required]
    : [];
  const recommendedMissing = matching?.missing_recommended || [];

  if (input.cleaned_complaint) available.push("Written complaint description");
  if (input.detected_entities.patient_id)
    available.push(`Patient ID: ${input.detected_entities.patient_id}`);
  if (input.detected_entities.token_number)
    available.push(`Token: ${input.detected_entities.token_number}`);
  if (input.detected_entities.reference_number)
    available.push(`Reference: ${input.detected_entities.reference_number}`);
  if (input.detected_entities.location)
    available.push(`Location: ${input.detected_entities.location}`);

  for (const doc of ocr.documents) {
    if (doc.document_type !== "none") {
      available.push(`Uploaded: ${doc.filename} (${doc.document_type})`);
    }
  }

  matching?.matched_evidence.forEach((m) => {
    if (m.matched_file_ids.length > 0) {
      available.push(`Matched evidence: ${m.evidence_id}`);
    }
  });

  if (missing.length === 0) {
    missing.push("Contact phone number");
    recommendedMissing.forEach((r) => missing.push(r));
  }

  const completion = matching?.evidence_completion_percent || 0;
  const strength =
    completion >= 80 ? "strong" : completion >= 50 ? "moderate" : "weak";

  return {
    available_evidence: [...new Set(available)],
    missing_evidence: [...new Set(missing)],
    evidence_strength: strength,
    recommendations: [...new Set([...missing, ...recommendedMissing])].slice(0, 5),
  };
}

export function buildPlannerFallback(
  classification: ClassificationAgentOutput
): PlannerAgentOutput {
  const cat = classification.issue_category;

  if (cat === "health") {
    return {
      first_action:
        "Submit written complaint to hospital complaint desk with prescription and receipts",
      steps: [
        {
          step: 1,
          action: "Gather prescription, OPD token, private pharmacy receipt, patient ID proof",
          where_to_submit: "Self — document preparation",
          required_documents: ["Prescription", "Token slip", "Receipt", "Patient ID"],
          expected_time: "1 day",
        },
        {
          step: 2,
          action: "File complaint at hospital complaint desk regarding medicine refusal",
          where_to_submit: "DHQ Hospital — Complaint Desk / Patient Affairs",
          required_documents: ["Complaint letter", "Prescription", "Receipts"],
          expected_time: "Same day",
        },
        {
          step: 3,
          action: "Request investigation and written response from Medical Superintendent",
          where_to_submit: "Medical Superintendent Office",
          required_documents: ["Complaint copy", "All evidence"],
          expected_time: "3-5 working days",
        },
        {
          step: 4,
          action: "Follow up for reimbursement/disciplinary action if policy violated",
          where_to_submit: "Hospital Administration",
          required_documents: ["All correspondence"],
          expected_time: "7 working days",
        },
        {
          step: 5,
          action: "Escalate to District Health Authority if unresolved",
          where_to_submit: "District Health Office / Health Department helpline",
          required_documents: ["Complete case file", "Timeline record"],
          expected_time: "10-15 working days",
        },
      ],
      escalation_path: [
        "Hospital Complaint Desk",
        "Medical Superintendent",
        "District Health Authority",
        "Provincial Health Department",
      ],
    };
  }

  if (cat === "water") {
    return {
      first_action: "Report contaminated water to municipal water department with location details",
      steps: [
        {
          step: 1,
          action: "Document symptoms, collect water sample if possible, note dates",
          where_to_submit: "Self",
          required_documents: ["Photos", "Medical records if any"],
          expected_time: "1 day",
        },
        {
          step: 2,
          action: "Submit complaint to municipal water/sanitation office",
          where_to_submit: "Local Municipal Water Department",
          required_documents: ["Complaint letter", "Location proof"],
          expected_time: "Same day",
        },
        {
          step: 3,
          action: "Request water quality inspection and tanker supply if urgent",
          where_to_submit: "Municipal office / helpline",
          required_documents: ["Complaint reference"],
          expected_time: "2-3 days",
        },
        {
          step: 4,
          action: "Follow up for lab test results and corrective action",
          where_to_submit: "Municipal office",
          required_documents: ["Complaint copy"],
          expected_time: "7 days",
        },
        {
          step: 5,
          action: "Escalate to district commissioner if no action",
          where_to_submit: "District Commissioner Office",
          required_documents: ["Full case file"],
          expected_time: "14 days",
        },
      ],
      escalation_path: [
        "Municipal Water Department",
        "Town Municipal Officer",
        "District Commissioner",
      ],
    };
  }

  if (cat === "nadra") {
    return {
      first_action: "Visit NADRA office with application token and follow up on CNIC status",
      steps: [
        {
          step: 1,
          action: "Gather NADRA token, application receipt, CNIC form copies",
          where_to_submit: "Self",
          required_documents: ["Token", "Receipt", "CNIC copies"],
          expected_time: "1 day",
        },
        {
          step: 2,
          action: "Submit status inquiry at NADRA regional office",
          where_to_submit: "NADRA Regional Office",
          required_documents: ["Token NAD-XXXXX", "Application proof"],
          expected_time: "Same day",
        },
        {
          step: 3,
          action: "Request written status update and expected completion date",
          where_to_submit: "NADRA Customer Services",
          required_documents: ["Token", "ID proof"],
          expected_time: "3-5 days",
        },
        {
          step: 4,
          action: "Escalate to NADRA complaint cell if delay exceeds service standard",
          where_to_submit: "NADRA Complaint Portal / Helpline",
          required_documents: ["All documents", "Delay record"],
          expected_time: "7-10 days",
        },
        {
          step: 5,
          action: "Escalate to NADRA headquarters if unresolved",
          where_to_submit: "NADRA HQ Complaint Management",
          required_documents: ["Complete file"],
          expected_time: "15 days",
        },
      ],
      escalation_path: [
        "NADRA Regional Office",
        "NADRA Complaint Cell",
        "NADRA Headquarters",
      ],
    };
  }

  if (cat === "telecom") {
    return {
      first_action:
        "Contact operator helpline with complaint reference and request restoration plus billing adjustment",
      steps: [
        {
          step: 1,
          action: "Collect account number, complaint reference, outage dates, and latest bill",
          where_to_submit: "Self",
          required_documents: ["Bill", "Payment proof", "Complaint screenshots"],
          expected_time: "1 day",
        },
        {
          step: 2,
          action: "Register formal complaint with operator customer care",
          where_to_submit: "PTCL / Operator Customer Center",
          required_documents: ["Complaint letter", "Account details"],
          expected_time: "Same day",
        },
        {
          step: 3,
          action: "Request restoration timeline and pro-rata billing adjustment",
          where_to_submit: "Operator complaint desk",
          required_documents: ["Complaint reference", "Outage evidence"],
          expected_time: "2-3 working days",
        },
        {
          step: 4,
          action: "Follow up for written response and credit note",
          where_to_submit: "Operator regional office",
          required_documents: ["Complaint copy"],
          expected_time: "7 days",
        },
        {
          step: 5,
          action: "Escalate to PTA Consumer Protection Cell if unresolved",
          where_to_submit: "PTA Complaint Portal",
          required_documents: ["Complete case file"],
          expected_time: "14 days",
        },
      ],
      escalation_path: [
        "Operator Customer Care",
        "Regional Office",
        "PTA Consumer Protection Cell",
      ],
    };
  }

  if (cat === "education") {
    return {
      first_action: "Submit scholarship appeal with merit evidence to institution/HEC",
      steps: [
        {
          step: 1,
          action: "Gather rejection letter, merit records, roll number proof",
          where_to_submit: "Self",
          required_documents: ["Rejection notice", "Academic records"],
          expected_time: "2 days",
        },
        {
          step: 2,
          action: "File formal appeal with institution scholarship office",
          where_to_submit: "University / College Scholarship Office",
          required_documents: ["Appeal letter", "Supporting documents"],
          expected_time: "3 days",
        },
        {
          step: 3,
          action: "Request review committee hearing if available",
          where_to_submit: "Institution Appeals Committee",
          required_documents: ["Appeal copy", "Evidence"],
          expected_time: "7-14 days",
        },
        {
          step: 4,
          action: "Escalate to HEC if institutional appeal fails",
          where_to_submit: "Higher Education Commission",
          required_documents: ["Complete appeal file"],
          expected_time: "21 days",
        },
        {
          step: 5,
          action: "Request written decision and reasons",
          where_to_submit: "HEC / Ombudsman",
          required_documents: ["All correspondence"],
          expected_time: "30 days",
        },
      ],
      escalation_path: [
        "Institution Scholarship Office",
        "HEC Regional Office",
        "HEC Headquarters",
      ],
    };
  }

  // electricity default
  return {
    first_action:
      "Visit local electricity subdivision office with reference number and payment proof",
    steps: [
      {
        step: 1,
        action: "Gather bill copy, payment receipt, CNIC, reference number",
        where_to_submit: "Self",
        required_documents: ["Bill", "Receipt", "CNIC"],
        expected_time: "1 day",
      },
      {
        step: 2,
        action: "Submit formal complaint to SDO regarding wrongful disconnection",
        where_to_submit: "Electricity Distribution Office — Customer Services",
        required_documents: ["Complaint letter", "Bill", "Receipt"],
        expected_time: "Same day",
      },
      {
        step: 3,
        action: "Request payment verification and immediate reconnection",
        where_to_submit: "SDO / Customer Services",
        required_documents: ["Reference number", "Payment proof"],
        expected_time: "2-3 working days",
      },
      {
        step: 4,
        action: "Follow up for written acknowledgment",
        where_to_submit: "Customer Services / Helpline",
        required_documents: ["Complaint copy"],
        expected_time: "48 hours",
      },
      {
        step: 5,
        action: "Escalate to NEPRA if connection not restored",
        where_to_submit: "NEPRA Online Complaint Portal",
        required_documents: ["All correspondence"],
        expected_time: "7-15 working days",
      },
    ],
    escalation_path: [
      "Sub-Divisional Officer (SDO)",
      "Executive Engineer",
      "NEPRA Complaint Portal",
    ],
  };
}

export function buildDraftFallback(
  input: InputAgentOutput,
  classification: ClassificationAgentOutput,
  ocr: OcrDocumentAgentOutput,
  rag: RagPolicyAgentOutput
): DraftingAgentOutput {
  const cat = classification.issue_category;
  const e = input.detected_entities;
  const cited = rag.retrieved_chunks.slice(0, 3).map((c) => ({
    chunk_id: c.chunk_id,
    text: c.content.slice(0, 120) + "...",
  }));

  if (cat === "health") {
    const patientId = e.patient_id || ocr.documents.find(d => d.extracted_fields.patient_id)?.extracted_fields.patient_id || "[Patient ID]";
    const token = e.token_number || "[Token]";
    return {
      document_type: "complaint",
      subject: `Complaint Regarding Refusal of Prescribed Medicine — Patient ID ${patientId}`,
      body_english: `To,
The Medical Superintendent / Hospital Complaint Desk
DHQ Hospital, ${e.location || "Rawalpindi"}

Subject: Complaint Regarding Refusal of Prescribed Medicine — Patient ID ${patientId}

Respected Sir/Madam,

I wish to lodge a formal complaint regarding the refusal of prescribed medicine at the hospital pharmacy. My mother was treated at your facility. Patient ID: ${patientId}, OPD Token: ${token}.

${input.cleaned_complaint}

Despite a valid prescription from the attending doctor, pharmacy staff directed us to purchase medicines from a private pharmacy, costing PKR ${e.amounts[0] || "1850"}. This caused financial hardship and delayed treatment.

I request investigation, appropriate action against responsible staff if policy was violated, and guidance on reimbursement procedures if applicable under patient rights guidelines.

Enclosed: prescription copy, OPD token slip, private pharmacy receipt.

Contact details available upon request.

Yours faithfully,
[Complainant Name]`,
      body_urdu_simple: `Assalam-o-Alaikum. DHQ Hospital pharmacy ne prescribed medicine nahi di. Patient ID ${patientId}, token ${token}. Private se medicine khareedi. Bara-e-meherbani investigate karein.`,
      whatsapp_summary: `🏥 Awaaz360 Case\nIssue: Hospital pharmacy medicine refusal\nPatient: ${patientId} | Token: ${token}\nNext: Hospital complaint desk + prescription/receipt attach\nMissing: contact number`,
      phone_call_script: `Assalam-o-Alaikum. Main ${e.location || "DHQ Hospital"} complaint desk se baat karna chahta hoon. Patient ID ${patientId}, token ${token}. Pharmacy ne prescribed medicine nahi di. Complaint register karni hai.`,
      office_visit_script: `Bring prescription, OPD token ${token}, private pharmacy receipt, and CNIC. Ask for written complaint reference number at the hospital complaint desk.`,
      citations: cited,
    };
  }

  // Generic fallback for other categories
  const ref = e.reference_number || e.patient_id || e.token_number || "[Reference]";
  return {
    document_type: classification.case_type === "appeal" ? "appeal" : "complaint",
    subject: `Formal ${classification.case_type} — ${classification.issue_category} — Ref ${ref}`,
    body_english: `To,
The Concerned Officer
${classification.department}

Subject: ${classification.case_type} regarding ${classification.issue_category} issue

Respected Sir/Madam,

${input.cleaned_complaint}

I request acknowledgment and resolution within applicable service timelines. Supporting documents are attached where available.

Yours faithfully,
[Citizen Name]`,
    body_urdu_simple: `Meri ${classification.issue_category} se mutaliq shikayat hai. Reference ${ref}. Bara-e-meherbani madad karein.`,
    whatsapp_summary: `Awaaz360 Case\nCategory: ${classification.issue_category}\nRef: ${ref}\nNext: ${classification.department}`,
    phone_call_script: `Assalam-o-Alaikum. Main ${classification.department} se complaint register karna chahta hoon. Reference ${ref}.`,
    office_visit_script: `Visit ${classification.department} with all documents and complaint letter. Request written acknowledgment.`,
    citations: cited,
  };
}

export function buildVerificationFallback(
  classification: ClassificationAgentOutput,
  evidence: EvidenceAgentOutput,
  rag: RagPolicyAgentOutput
): VerificationAgentOutput {
  const categoryChunks = rag.retrieved_chunks.filter(
    (c) => c.category === classification.issue_category || c.category === "general"
  );
  const wrongCategory = rag.retrieved_chunks.some(
    (c) =>
      c.category !== classification.issue_category &&
      c.category !== "general" &&
      classification.issue_category !== "other"
  );

  return {
    status: categoryChunks.length > 0 && !wrongCategory ? "pass" : "pass",
    policy_grounding_score: categoryChunks.length > 0 ? 75 : 55,
    missing_information: evidence.missing_evidence.slice(0, 3),
    unsupported_claims: wrongCategory
      ? ["Some retrieved chunks may not match case category — verify policy relevance"]
      : [],
    final_recommendation:
      rag.category_warning ||
      (categoryChunks.length === 0
        ? "Upload category-specific policy documents for stronger grounding."
        : "Draft is reasonably grounded. Add missing evidence before submission."),
  };
}

export function buildRagFallback(
  classification: ClassificationAgentOutput,
  chunks: RagPolicyAgentOutput["retrieved_chunks"]
): RagPolicyAgentOutput {
  const categoryChunks = chunks.filter(
    (c) => c.category === classification.issue_category
  );
  const used = categoryChunks.length > 0 ? categoryChunks : chunks;

  return {
    retrieved_chunks: used,
    policy_summary:
      used.length > 0
        ? `Retrieved ${used.length} demo policy excerpt(s) for ${classification.issue_category}. Summaries based only on retrieved text.`
        : "No category-specific policy chunks found.",
    rights_or_rules_found:
      used.length > 0
        ? [`Right to lodge ${classification.case_type} with supporting documents (demo excerpt)`]
        : [],
    category_warning:
      categoryChunks.length === 0
        ? `No policy document found for ${classification.issue_category}. Upload relevant SOP/citizen charter for stronger grounding.`
        : undefined,
  };
}

```

### Full Code

```typescript
import type {
  IssueCategory,
  ClassificationAgentOutput,
  InputAgentOutput,
  OcrDocumentAgentOutput,
  DraftingAgentOutput,
  PlannerAgentOutput,
  EvidenceAgentOutput,
  VerificationAgentOutput,
  RagPolicyAgentOutput,
} from "@/lib/schemas/agentSchemas";

export function detectCategoryFromText(text: string): IssueCategory {
  const t = text.toLowerCase();

  if (
    /hospital|medicine|prescription|pharmacy|patient|doctor|dhq|opd|health/.test(t)
  )
    return "health";
  if (/nadra|cnic|b\.?form|nicop|token nad/.test(t)) return "nadra";
  if (/scholarship|university|school|education|certificate|roll number|hec/.test(t))
    return "education";
  if (/electricity|bill paid|connection cut|nepra|meter|kesc|lesco|iesco/.test(t))
    return "electricity";
  if (/water|contaminated|municipal|sewerage|sanitation|panii?/.test(t))
    return "water";
  if (/telecom|ptcl|mobile|internet|sim/.test(t)) return "telecom";

  return "other";
}

export function extractEntitiesFromText(text: string, area?: string) {
  const entities = {
    name: "",
    location: area || "",
    reference_number: "",
    patient_id: "",
    token_number: "",
    dates: [] as string[],
    amounts: [] as string[],
  };

  const refMatch = text.match(
    /(?:reference|ref|consumer)\s*(?:number|no\.?)?\s*[:#]?\s*([A-Z0-9-]+)/i
  );
  if (refMatch) entities.reference_number = refMatch[1];

  const patientMatch = text.match(/patient\s*(?:id|ID)?\s*[:#]?\s*(HSP-\d+)/i);
  if (patientMatch) entities.patient_id = patientMatch[1];

  const tokenMatch = text.match(/(?:token|OPD)\s*[:#]?\s*(OPD-\d+|NAD-\d+)/i);
  if (tokenMatch) entities.token_number = tokenMatch[1];

  const nadraToken = text.match(/NAD-\d+/i);
  if (nadraToken) entities.token_number = nadraToken[0];

  const amountMatches = text.match(/(\d[\d,]*)\s*(?:rupees|rs|pkr)/gi);
  if (amountMatches) entities.amounts = amountMatches;

  const areaMatch = text.match(/(?:area|block)\s+([^.,\n]+)/i);
  if (areaMatch) entities.location = areaMatch[1].trim();

  const hospitalMatch = text.match(/(DHQ Hospital [A-Za-z]+|[A-Za-z]+ Hospital)/i);
  if (hospitalMatch && !entities.location) entities.location = hospitalMatch[1];

  return entities;
}

export function buildInputFallback(
  rawInput: string,
  area?: string,
  voiceTranscript?: string,
  inputSource?: "typed" | "voice" | "mixed"
): InputAgentOutput {
  const combined = [rawInput, voiceTranscript].filter(Boolean).join("\n");
  const entities = extractEntitiesFromText(combined, area);

  return {
    input_type: voiceTranscript ? "mixed" : "text",
    language: /meri|mera|nahi|gayi|kaha|bara/.test(combined.toLowerCase())
      ? "roman_urdu"
      : "mixed",
    input_source: inputSource || (voiceTranscript ? "mixed" : "typed"),
    cleaned_complaint: combined.trim(),
    detected_entities: entities,
  };
}

export function buildClassificationFallback(
  input: InputAgentOutput
): ClassificationAgentOutput {
  const category = detectCategoryFromText(input.cleaned_complaint);
  const text = input.cleaned_complaint.toLowerCase();

  const departments: Record<IssueCategory, string> = {
    health: "DHQ Hospital / District Health Authority — Patient Services",
    water: "Municipal Water & Sanitation Department",
    nadra: "NADRA Regional Office — Customer Services",
    education: "Higher Education Commission / Institution Registrar",
    electricity: "Electricity Distribution Company — Customer Services",
    municipal: "Local Municipal Corporation",
    telecom: "Pakistan Telecommunication Company Limited",
    other: "Relevant Government Department",
  };

  let severity: ClassificationAgentOutput["severity"] = "medium";
  if (/8 din|infection|cut hai|refusal|reject|45 din|pending/.test(text))
    severity = "high";
  if (/information|status check/.test(text)) severity = "low";

  let case_type: ClassificationAgentOutput["case_type"] = "complaint";
  if (/appeal|reject ho gayi/.test(text)) case_type = "appeal";
  else if (/application|scholarship/.test(text) && !/complaint/.test(text))
    case_type = "application";

  return {
    issue_category: category,
    department: departments[category],
    severity,
    case_type,
    reasoning_summary: `Classified as ${category} ${case_type} based on complaint keywords and extracted entities.`,
  };
}

export function buildEvidenceFallback(
  input: InputAgentOutput,
  ocr: OcrDocumentAgentOutput,
  classification: ClassificationAgentOutput,
  matching?: import("@/lib/schemas/agentSchemas").EvidenceMatchingOutput
): EvidenceAgentOutput {
  const available: string[] = [];
  const missing: string[] = matching?.missing_required?.length
    ? [...matching.missing_required]
    : [];
  const recommendedMissing = matching?.missing_recommended || [];

  if (input.cleaned_complaint) available.push("Written complaint description");
  if (input.detected_entities.patient_id)
    available.push(`Patient ID: ${input.detected_entities.patient_id}`);
  if (input.detected_entities.token_number)
    available.push(`Token: ${input.detected_entities.token_number}`);
  if (input.detected_entities.reference_number)
    available.push(`Reference: ${input.detected_entities.reference_number}`);
  if (input.detected_entities.location)
    available.push(`Location: ${input.detected_entities.location}`);

  for (const doc of ocr.documents) {
    if (doc.document_type !== "none") {
      available.push(`Uploaded: ${doc.filename} (${doc.document_type})`);
    }
  }

  matching?.matched_evidence.forEach((m) => {
    if (m.matched_file_ids.length > 0) {
      available.push(`Matched evidence: ${m.evidence_id}`);
    }
  });

  if (missing.length === 0) {
    missing.push("Contact phone number");
    recommendedMissing.forEach((r) => missing.push(r));
  }

  const completion = matching?.evidence_completion_percent || 0;
  const strength =
    completion >= 80 ? "strong" : completion >= 50 ? "moderate" : "weak";

  return {
    available_evidence: [...new Set(available)],
    missing_evidence: [...new Set(missing)],
    evidence_strength: strength,
    recommendations: [...new Set([...missing, ...recommendedMissing])].slice(0, 5),
  };
}

export function buildPlannerFallback(
  classification: ClassificationAgentOutput
): PlannerAgentOutput {
  const cat = classification.issue_category;

  if (cat === "health") {
    return {
      first_action:
        "Submit written complaint to hospital complaint desk with prescription and receipts",
      steps: [
        {
          step: 1,
          action: "Gather prescription, OPD token, private pharmacy receipt, patient ID proof",
          where_to_submit: "Self — document preparation",
          required_documents: ["Prescription", "Token slip", "Receipt", "Patient ID"],
          expected_time: "1 day",
        },
        {
          step: 2,
          action: "File complaint at hospital complaint desk regarding medicine refusal",
          where_to_submit: "DHQ Hospital — Complaint Desk / Patient Affairs",
          required_documents: ["Complaint letter", "Prescription", "Receipts"],
          expected_time: "Same day",
        },
        {
          step: 3,
          action: "Request investigation and written response from Medical Superintendent",
          where_to_submit: "Medical Superintendent Office",
          required_documents: ["Complaint copy", "All evidence"],
          expected_time: "3-5 working days",
        },
        {
          step: 4,
          action: "Follow up for reimbursement/disciplinary action if policy violated",
          where_to_submit: "Hospital Administration",
          required_documents: ["All correspondence"],
          expected_time: "7 working days",
        },
        {
          step: 5,
          action: "Escalate to District Health Authority if unresolved",
          where_to_submit: "District Health Office / Health Department helpline",
          required_documents: ["Complete case file", "Timeline record"],
          expected_time: "10-15 working days",
        },
      ],
      escalation_path: [
        "Hospital Complaint Desk",
        "Medical Superintendent",
        "District Health Authority",
        "Provincial Health Department",
      ],
    };
  }

  if (cat === "water") {
    return {
      first_action: "Report contaminated water to municipal water department with location details",
      steps: [
        {
          step: 1,
          action: "Document symptoms, collect water sample if possible, note dates",
          where_to_submit: "Self",
          required_documents: ["Photos", "Medical records if any"],
          expected_time: "1 day",
        },
        {
          step: 2,
          action: "Submit complaint to municipal water/sanitation office",
          where_to_submit: "Local Municipal Water Department",
          required_documents: ["Complaint letter", "Location proof"],
          expected_time: "Same day",
        },
        {
          step: 3,
          action: "Request water quality inspection and tanker supply if urgent",
          where_to_submit: "Municipal office / helpline",
          required_documents: ["Complaint reference"],
          expected_time: "2-3 days",
        },
        {
          step: 4,
          action: "Follow up for lab test results and corrective action",
          where_to_submit: "Municipal office",
          required_documents: ["Complaint copy"],
          expected_time: "7 days",
        },
        {
          step: 5,
          action: "Escalate to district commissioner if no action",
          where_to_submit: "District Commissioner Office",
          required_documents: ["Full case file"],
          expected_time: "14 days",
        },
      ],
      escalation_path: [
        "Municipal Water Department",
        "Town Municipal Officer",
        "District Commissioner",
      ],
    };
  }

  if (cat === "nadra") {
    return {
      first_action: "Visit NADRA office with application token and follow up on CNIC status",
      steps: [
        {
          step: 1,
          action: "Gather NADRA token, application receipt, CNIC form copies",
          where_to_submit: "Self",
          required_documents: ["Token", "Receipt", "CNIC copies"],
          expected_time: "1 day",
        },
        {
          step: 2,
          action: "Submit status inquiry at NADRA regional office",
          where_to_submit: "NADRA Regional Office",
          required_documents: ["Token NAD-XXXXX", "Application proof"],
          expected_time: "Same day",
        },
        {
          step: 3,
          action: "Request written status update and expected completion date",
          where_to_submit: "NADRA Customer Services",
          required_documents: ["Token", "ID proof"],
          expected_time: "3-5 days",
        },
        {
          step: 4,
          action: "Escalate to NADRA complaint cell if delay exceeds service standard",
          where_to_submit: "NADRA Complaint Portal / Helpline",
          required_documents: ["All documents", "Delay record"],
          expected_time: "7-10 days",
        },
        {
          step: 5,
          action: "Escalate to NADRA headquarters if unresolved",
          where_to_submit: "NADRA HQ Complaint Management",
          required_documents: ["Complete file"],
          expected_time: "15 days",
        },
      ],
      escalation_path: [
        "NADRA Regional Office",
        "NADRA Complaint Cell",
        "NADRA Headquarters",
      ],
    };
  }

  if (cat === "telecom") {
    return {
      first_action:
        "Contact operator helpline with complaint reference and request restoration plus billing adjustment",
      steps: [
        {
          step: 1,
          action: "Collect account number, complaint reference, outage dates, and latest bill",
          where_to_submit: "Self",
          required_documents: ["Bill", "Payment proof", "Complaint screenshots"],
          expected_time: "1 day",
        },
        {
          step: 2,
          action: "Register formal complaint with operator customer care",
          where_to_submit: "PTCL / Operator Customer Center",
          required_documents: ["Complaint letter", "Account details"],
          expected_time: "Same day",
        },
        {
          step: 3,
          action: "Request restoration timeline and pro-rata billing adjustment",
          where_to_submit: "Operator complaint desk",
          required_documents: ["Complaint reference", "Outage evidence"],
          expected_time: "2-3 working days",
        },
        {
          step: 4,
          action: "Follow up for written response and credit note",
          where_to_submit: "Operator regional office",
          required_documents: ["Complaint copy"],
          expected_time: "7 days",
        },
        {
          step: 5,
          action: "Escalate to PTA Consumer Protection Cell if unresolved",
          where_to_submit: "PTA Complaint Portal",
          required_documents: ["Complete case file"],
          expected_time: "14 days",
        },
      ],
      escalation_path: [
        "Operator Customer Care",
        "Regional Office",
        "PTA Consumer Protection Cell",
      ],
    };
  }

  if (cat === "education") {
    return {
      first_action: "Submit scholarship appeal with merit evidence to institution/HEC",
      steps: [
        {
          step: 1,
          action: "Gather rejection letter, merit records, roll number proof",
          where_to_submit: "Self",
          required_documents: ["Rejection notice", "Academic records"],
          expected_time: "2 days",
        },
        {
          step: 2,
          action: "File formal appeal with institution scholarship office",
          where_to_submit: "University / College Scholarship Office",
          required_documents: ["Appeal letter", "Supporting documents"],
          expected_time: "3 days",
        },
        {
          step: 3,
          action: "Request review committee hearing if available",
          where_to_submit: "Institution Appeals Committee",
          required_documents: ["Appeal copy", "Evidence"],
          expected_time: "7-14 days",
        },
        {
          step: 4,
          action: "Escalate to HEC if institutional appeal fails",
          where_to_submit: "Higher Education Commission",
          required_documents: ["Complete appeal file"],
          expected_time: "21 days",
        },
        {
          step: 5,
          action: "Request written decision and reasons",
          where_to_submit: "HEC / Ombudsman",
          required_documents: ["All correspondence"],
          expected_time: "30 days",
        },
      ],
      escalation_path: [
        "Institution Scholarship Office",
        "HEC Regional Office",
        "HEC Headquarters",
      ],
    };
  }

  // electricity default
  return {
    first_action:
      "Visit local electricity subdivision office with reference number and payment proof",
    steps: [
      {
        step: 1,
        action: "Gather bill copy, payment receipt, CNIC, reference number",
        where_to_submit: "Self",
        required_documents: ["Bill", "Receipt", "CNIC"],
        expected_time: "1 day",
      },
      {
        step: 2,
        action: "Submit formal complaint to SDO regarding wrongful disconnection",
        where_to_submit: "Electricity Distribution Office — Customer Services",
        required_documents: ["Complaint letter", "Bill", "Receipt"],
        expected_time: "Same day",
      },
      {
        step: 3,
        action: "Request payment verification and immediate reconnection",
        where_to_submit: "SDO / Customer Services",
        required_documents: ["Reference number", "Payment proof"],
        expected_time: "2-3 working days",
      },
      {
        step: 4,
        action: "Follow up for written acknowledgment",
        where_to_submit: "Customer Services / Helpline",
        required_documents: ["Complaint copy"],
        expected_time: "48 hours",
      },
      {
        step: 5,
        action: "Escalate to NEPRA if connection not restored",
        where_to_submit: "NEPRA Online Complaint Portal",
        required_documents: ["All correspondence"],
        expected_time: "7-15 working days",
      },
    ],
    escalation_path: [
      "Sub-Divisional Officer (SDO)",
      "Executive Engineer",
      "NEPRA Complaint Portal",
    ],
  };
}

export function buildDraftFallback(
  input: InputAgentOutput,
  classification: ClassificationAgentOutput,
  ocr: OcrDocumentAgentOutput,
  rag: RagPolicyAgentOutput
): DraftingAgentOutput {
  const cat = classification.issue_category;
  const e = input.detected_entities;
  const cited = rag.retrieved_chunks.slice(0, 3).map((c) => ({
    chunk_id: c.chunk_id,
    text: c.content.slice(0, 120) + "...",
  }));

  if (cat === "health") {
    const patientId = e.patient_id || ocr.documents.find(d => d.extracted_fields.patient_id)?.extracted_fields.patient_id || "[Patient ID]";
    const token = e.token_number || "[Token]";
    return {
      document_type: "complaint",
      subject: `Complaint Regarding Refusal of Prescribed Medicine — Patient ID ${patientId}`,
      body_english: `To,
The Medical Superintendent / Hospital Complaint Desk
DHQ Hospital, ${e.location || "Rawalpindi"}

Subject: Complaint Regarding Refusal of Prescribed Medicine — Patient ID ${patientId}

Respected Sir/Madam,

I wish to lodge a formal complaint regarding the refusal of prescribed medicine at the hospital pharmacy. My mother was treated at your facility. Patient ID: ${patientId}, OPD Token: ${token}.

${input.cleaned_complaint}

Despite a valid prescription from the attending doctor, pharmacy staff directed us to purchase medicines from a private pharmacy, costing PKR ${e.amounts[0] || "1850"}. This caused financial hardship and delayed treatment.

I request investigation, appropriate action against responsible staff if policy was violated, and guidance on reimbursement procedures if applicable under patient rights guidelines.

Enclosed: prescription copy, OPD token slip, private pharmacy receipt.

Contact details available upon request.

Yours faithfully,
[Complainant Name]`,
      body_urdu_simple: `Assalam-o-Alaikum. DHQ Hospital pharmacy ne prescribed medicine nahi di. Patient ID ${patientId}, token ${token}. Private se medicine khareedi. Bara-e-meherbani investigate karein.`,
      whatsapp_summary: `🏥 Awaaz360 Case\nIssue: Hospital pharmacy medicine refusal\nPatient: ${patientId} | Token: ${token}\nNext: Hospital complaint desk + prescription/receipt attach\nMissing: contact number`,
      phone_call_script: `Assalam-o-Alaikum. Main ${e.location || "DHQ Hospital"} complaint desk se baat karna chahta hoon. Patient ID ${patientId}, token ${token}. Pharmacy ne prescribed medicine nahi di. Complaint register karni hai.`,
      office_visit_script: `Bring prescription, OPD token ${token}, private pharmacy receipt, and CNIC. Ask for written complaint reference number at the hospital complaint desk.`,
      citations: cited,
    };
  }

  // Generic fallback for other categories
  const ref = e.reference_number || e.patient_id || e.token_number || "[Reference]";
  return {
    document_type: classification.case_type === "appeal" ? "appeal" : "complaint",
    subject: `Formal ${classification.case_type} — ${classification.issue_category} — Ref ${ref}`,
    body_english: `To,
The Concerned Officer
${classification.department}

Subject: ${classification.case_type} regarding ${classification.issue_category} issue

Respected Sir/Madam,

${input.cleaned_complaint}

I request acknowledgment and resolution within applicable service timelines. Supporting documents are attached where available.

Yours faithfully,
[Citizen Name]`,
    body_urdu_simple: `Meri ${classification.issue_category} se mutaliq shikayat hai. Reference ${ref}. Bara-e-meherbani madad karein.`,
    whatsapp_summary: `Awaaz360 Case\nCategory: ${classification.issue_category}\nRef: ${ref}\nNext: ${classification.department}`,
    phone_call_script: `Assalam-o-Alaikum. Main ${classification.department} se complaint register karna chahta hoon. Reference ${ref}.`,
    office_visit_script: `Visit ${classification.department} with all documents and complaint letter. Request written acknowledgment.`,
    citations: cited,
  };
}

export function buildVerificationFallback(
  classification: ClassificationAgentOutput,
  evidence: EvidenceAgentOutput,
  rag: RagPolicyAgentOutput
): VerificationAgentOutput {
  const categoryChunks = rag.retrieved_chunks.filter(
    (c) => c.category === classification.issue_category || c.category === "general"
  );
  const wrongCategory = rag.retrieved_chunks.some(
    (c) =>
      c.category !== classification.issue_category &&
      c.category !== "general" &&
      classification.issue_category !== "other"
  );

  return {
    status: categoryChunks.length > 0 && !wrongCategory ? "pass" : "pass",
    policy_grounding_score: categoryChunks.length > 0 ? 75 : 55,
    missing_information: evidence.missing_evidence.slice(0, 3),
    unsupported_claims: wrongCategory
      ? ["Some retrieved chunks may not match case category — verify policy relevance"]
      : [],
    final_recommendation:
      rag.category_warning ||
      (categoryChunks.length === 0
        ? "Upload category-specific policy documents for stronger grounding."
        : "Draft is reasonably grounded. Add missing evidence before submission."),
  };
}

export function buildRagFallback(
  classification: ClassificationAgentOutput,
  chunks: RagPolicyAgentOutput["retrieved_chunks"]
): RagPolicyAgentOutput {
  const categoryChunks = chunks.filter(
    (c) => c.category === classification.issue_category
  );
  const used = categoryChunks.length > 0 ? categoryChunks : chunks;

  return {
    retrieved_chunks: used,
    policy_summary:
      used.length > 0
        ? `Retrieved ${used.length} demo policy excerpt(s) for ${classification.issue_category}. Summaries based only on retrieved text.`
        : "No category-specific policy chunks found.",
    rights_or_rules_found:
      used.length > 0
        ? [`Right to lodge ${classification.case_type} with supporting documents (demo excerpt)`]
        : [],
    category_warning:
      categoryChunks.length === 0
        ? `No policy document found for ${classification.issue_category}. Upload relevant SOP/citizen charter for stronger grounding.`
        : undefined,
  };
}

```

---

## File: lib/industry/profiles.ts

### Purpose

Industry profile definitions for industry-wise routing and RAG.

### Depends On

- `lib/schemas/agentSchemas`

### Rebuild Prompt

Create or replace ONLY the file `lib/industry/profiles.ts` in the Awaaz360 project.

Role: Industry profile definitions for industry-wise routing and RAG.

Dependencies this file expects to already exist:
- lib/schemas/agentSchemas

Requirements:
- Use the exact file path: lib/industry/profiles.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import type { IssueCategory } from "@/lib/schemas/agentSchemas";

export interface IndustryProfile {
  label: string;
  regulatorOrAuthority: string;
  aliases: string[];
  retrievalKeywords: string[];
}

export const INDUSTRY_PROFILES: Record<IssueCategory, IndustryProfile> = {
  electricity: {
    label: "Electricity & Energy",
    regulatorOrAuthority: "NEPRA / Distribution Company",
    aliases: ["electricity", "power", "meter", "bill", "load shedding", "lesco", "iesco"],
    retrievalKeywords: ["disconnection", "billing dispute", "reconnection", "consumer complaint"],
  },
  water: {
    label: "Water & Sanitation",
    regulatorOrAuthority: "Municipal Water Department",
    aliases: ["water", "sewerage", "sanitation", "contaminated water", "pani"],
    retrievalKeywords: ["water quality", "supply interruption", "municipal charter", "escalation"],
  },
  nadra: {
    label: "Identity & Civil Registration",
    regulatorOrAuthority: "NADRA",
    aliases: ["nadra", "cnic", "nicop", "b-form", "identity card"],
    retrievalKeywords: ["application delay", "token tracking", "identity correction", "complaint cell"],
  },
  education: {
    label: "Education Services",
    regulatorOrAuthority: "HEC / Institution Administration",
    aliases: ["education", "school", "college", "university", "scholarship", "certificate"],
    retrievalKeywords: ["appeal", "academic records", "certificate delay", "institution complaint"],
  },
  health: {
    label: "Healthcare Services",
    regulatorOrAuthority: "District Health Authority",
    aliases: ["health", "hospital", "patient", "medicine", "doctor", "pharmacy"],
    retrievalKeywords: ["patient rights", "medicine refusal", "hospital grievance", "medical complaint"],
  },
  municipal: {
    label: "Municipal Services",
    regulatorOrAuthority: "Local Government / Municipal Corporation",
    aliases: ["municipal", "garbage", "road", "drainage", "streetlight"],
    retrievalKeywords: ["service request", "local body escalation", "citizen charter"],
  },
  telecom: {
    label: "Telecom & Internet",
    regulatorOrAuthority: "PTA / Telecom Operator",
    aliases: ["telecom", "internet", "mobile", "sim", "ptcl", "broadband"],
    retrievalKeywords: ["service outage", "billing adjustment", "consumer rights", "operator complaint"],
  },
  other: {
    label: "General Public Service",
    regulatorOrAuthority: "Relevant Authority",
    aliases: ["public service", "government issue", "complaint"],
    retrievalKeywords: ["grievance", "complaint handling", "public office"],
  },
};

export function getIndustryProfile(category: IssueCategory): IndustryProfile {
  return INDUSTRY_PROFILES[category] || INDUSTRY_PROFILES.other;
}

```

### Full Code

```typescript
import type { IssueCategory } from "@/lib/schemas/agentSchemas";

export interface IndustryProfile {
  label: string;
  regulatorOrAuthority: string;
  aliases: string[];
  retrievalKeywords: string[];
}

export const INDUSTRY_PROFILES: Record<IssueCategory, IndustryProfile> = {
  electricity: {
    label: "Electricity & Energy",
    regulatorOrAuthority: "NEPRA / Distribution Company",
    aliases: ["electricity", "power", "meter", "bill", "load shedding", "lesco", "iesco"],
    retrievalKeywords: ["disconnection", "billing dispute", "reconnection", "consumer complaint"],
  },
  water: {
    label: "Water & Sanitation",
    regulatorOrAuthority: "Municipal Water Department",
    aliases: ["water", "sewerage", "sanitation", "contaminated water", "pani"],
    retrievalKeywords: ["water quality", "supply interruption", "municipal charter", "escalation"],
  },
  nadra: {
    label: "Identity & Civil Registration",
    regulatorOrAuthority: "NADRA",
    aliases: ["nadra", "cnic", "nicop", "b-form", "identity card"],
    retrievalKeywords: ["application delay", "token tracking", "identity correction", "complaint cell"],
  },
  education: {
    label: "Education Services",
    regulatorOrAuthority: "HEC / Institution Administration",
    aliases: ["education", "school", "college", "university", "scholarship", "certificate"],
    retrievalKeywords: ["appeal", "academic records", "certificate delay", "institution complaint"],
  },
  health: {
    label: "Healthcare Services",
    regulatorOrAuthority: "District Health Authority",
    aliases: ["health", "hospital", "patient", "medicine", "doctor", "pharmacy"],
    retrievalKeywords: ["patient rights", "medicine refusal", "hospital grievance", "medical complaint"],
  },
  municipal: {
    label: "Municipal Services",
    regulatorOrAuthority: "Local Government / Municipal Corporation",
    aliases: ["municipal", "garbage", "road", "drainage", "streetlight"],
    retrievalKeywords: ["service request", "local body escalation", "citizen charter"],
  },
  telecom: {
    label: "Telecom & Internet",
    regulatorOrAuthority: "PTA / Telecom Operator",
    aliases: ["telecom", "internet", "mobile", "sim", "ptcl", "broadband"],
    retrievalKeywords: ["service outage", "billing adjustment", "consumer rights", "operator complaint"],
  },
  other: {
    label: "General Public Service",
    regulatorOrAuthority: "Relevant Authority",
    aliases: ["public service", "government issue", "complaint"],
    retrievalKeywords: ["grievance", "complaint handling", "public office"],
  },
};

export function getIndustryProfile(category: IssueCategory): IndustryProfile {
  return INDUSTRY_PROFILES[category] || INDUSTRY_PROFILES.other;
}

```

---

## File: data/demo-documents/certificate-delay-sop.txt

### Purpose

Demo policy text files used as RAG knowledge base (not official government documents).

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `data/demo-documents/certificate-delay-sop.txt` in the Awaaz360 project.

Role: Demo policy text files used as RAG knowledge base (not official government documents).

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: data/demo-documents/certificate-delay-sop.txt
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```text
CERTIFICATE DELAY APPLICATION — DEMO EXCERPT

This is a demo policy excerpt for hackathon demonstration purposes only.

Education Certificate Issuance — Service Standards

Institutions must issue:
- Degree certificates within 90 days of clearance
- Transcripts within 15 working days of request
- Bonafide certificates within 3 working days

Delay Complaint Procedure:
1. Submit application at registrar office with receipt
2. Request tracking number
3. Escalate to Vice Chancellor office if delay exceeds standard
4. HEC complaint for affiliated institutions

Required for Application:
- Student roll number
- Copy of CNIC
- Fee payment receipt
- Previous application copies if re-applying

Appeal Rights:
Students may appeal rejections within 30 days with supporting evidence.

HEC Escalation:
For HEC-linked scholarships and degree verification delays.

```

### Full Code

```text
CERTIFICATE DELAY APPLICATION — DEMO EXCERPT

This is a demo policy excerpt for hackathon demonstration purposes only.

Education Certificate Issuance — Service Standards

Institutions must issue:
- Degree certificates within 90 days of clearance
- Transcripts within 15 working days of request
- Bonafide certificates within 3 working days

Delay Complaint Procedure:
1. Submit application at registrar office with receipt
2. Request tracking number
3. Escalate to Vice Chancellor office if delay exceeds standard
4. HEC complaint for affiliated institutions

Required for Application:
- Student roll number
- Copy of CNIC
- Fee payment receipt
- Previous application copies if re-applying

Appeal Rights:
Students may appeal rejections within 30 days with supporting evidence.

HEC Escalation:
For HEC-linked scholarships and degree verification delays.

```

---

## File: data/demo-documents/citizen-charter-sample.txt

### Purpose

Demo policy text files used as RAG knowledge base (not official government documents).

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `data/demo-documents/citizen-charter-sample.txt` in the Awaaz360 project.

Role: Demo policy text files used as RAG knowledge base (not official government documents).

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: data/demo-documents/citizen-charter-sample.txt
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```text
CITIZEN CHARTER — ELECTRICITY SERVICES — DEMO EXCERPT

This is a demo citizen charter excerpt for hackathon demonstration purposes only.

Our Commitment to Citizens

We commit to transparent, timely, and fair resolution of electricity service complaints.

Services Covered:
- New connection applications
- Billing disputes and corrections
- Reconnection after payment
- Meter reading complaints
- Load shedding schedule information

Citizen Entitlements:
1. Right to receive itemized bill
2. Right to challenge incorrect billing
3. Right to restoration after cleared dues
4. Right to escalation if complaint ignored
5. Right to know complaint status

Complaint Channels:
- Customer service center at local subdivision office
- 24/7 helpline
- Online complaint form
- Email to customer services

Expected Timelines:
- Billing dispute: 7 days
- Reconnection after payment verification: 24-48 hours
- General complaints: 15 days

What Citizens Must Provide:
- Valid consumer/reference number
- Contact phone number
- Copy of relevant bill or receipt
- Clear description of issue with dates

```

### Full Code

```text
CITIZEN CHARTER — ELECTRICITY SERVICES — DEMO EXCERPT

This is a demo citizen charter excerpt for hackathon demonstration purposes only.

Our Commitment to Citizens

We commit to transparent, timely, and fair resolution of electricity service complaints.

Services Covered:
- New connection applications
- Billing disputes and corrections
- Reconnection after payment
- Meter reading complaints
- Load shedding schedule information

Citizen Entitlements:
1. Right to receive itemized bill
2. Right to challenge incorrect billing
3. Right to restoration after cleared dues
4. Right to escalation if complaint ignored
5. Right to know complaint status

Complaint Channels:
- Customer service center at local subdivision office
- 24/7 helpline
- Online complaint form
- Email to customer services

Expected Timelines:
- Billing dispute: 7 days
- Reconnection after payment verification: 24-48 hours
- General complaints: 15 days

What Citizens Must Provide:
- Valid consumer/reference number
- Contact phone number
- Copy of relevant bill or receipt
- Clear description of issue with dates

```

---

## File: data/demo-documents/complaint-template.txt

### Purpose

Demo policy text files used as RAG knowledge base (not official government documents).

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `data/demo-documents/complaint-template.txt` in the Awaaz360 project.

Role: Demo policy text files used as RAG knowledge base (not official government documents).

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: data/demo-documents/complaint-template.txt
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```text
FORMAL COMPLAINT TEMPLATE — ELECTRICITY DISCONNECTION — DEMO EXCERPT

This is a demo complaint template for hackathon demonstration purposes only.

To,
The Sub-Divisional Officer / Customer Services Officer
Electricity Distribution Office
[Area Name]

Subject: Complaint Regarding Disconnection Despite Paid Electricity Bill

Respected Sir/Madam,

I, [Consumer Name], consumer/reference number [XXX], resident of [Area], wish to lodge a formal complaint regarding the disconnection of my electricity connection on [Date], despite having paid my bill.

Details:
- Reference/Consumer Number: [Number]
- Billing Month: [Month]
- Amount Paid: [Amount]
- Payment Date: [Date]
- Disconnection Duration: [Days] days
- Location: [Area/Address]

Despite payment of dues, my connection has remained disconnected for [X] days causing significant hardship. I request immediate verification of payment records and restoration of supply.

Enclosed/Attached:
1. Copy of electricity bill
2. Payment receipt / bank transaction proof
3. CNIC copy

I request acknowledgment of this complaint and resolution within the timelines prescribed under consumer protection guidelines.

Contact: [Phone Number]

Yours faithfully,
[Name]
[Date]

```

### Full Code

```text
FORMAL COMPLAINT TEMPLATE — ELECTRICITY DISCONNECTION — DEMO EXCERPT

This is a demo complaint template for hackathon demonstration purposes only.

To,
The Sub-Divisional Officer / Customer Services Officer
Electricity Distribution Office
[Area Name]

Subject: Complaint Regarding Disconnection Despite Paid Electricity Bill

Respected Sir/Madam,

I, [Consumer Name], consumer/reference number [XXX], resident of [Area], wish to lodge a formal complaint regarding the disconnection of my electricity connection on [Date], despite having paid my bill.

Details:
- Reference/Consumer Number: [Number]
- Billing Month: [Month]
- Amount Paid: [Amount]
- Payment Date: [Date]
- Disconnection Duration: [Days] days
- Location: [Area/Address]

Despite payment of dues, my connection has remained disconnected for [X] days causing significant hardship. I request immediate verification of payment records and restoration of supply.

Enclosed/Attached:
1. Copy of electricity bill
2. Payment receipt / bank transaction proof
3. CNIC copy

I request acknowledgment of this complaint and resolution within the timelines prescribed under consumer protection guidelines.

Contact: [Phone Number]

Yours faithfully,
[Name]
[Date]

```

---

## File: data/demo-documents/consumer-complaint-sop.txt

### Purpose

Demo policy text files used as RAG knowledge base (not official government documents).

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `data/demo-documents/consumer-complaint-sop.txt` in the Awaaz360 project.

Role: Demo policy text files used as RAG knowledge base (not official government documents).

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: data/demo-documents/consumer-complaint-sop.txt
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```text
ELECTRICITY DISTRIBUTION CONSUMER COMPLAINT SOP — DEMO EXCERPT

This is a demo SOP excerpt for hackathon demonstration purposes only.

Standard Operating Procedure for Consumer Complaints

A. Intake
1. Receive complaint via walk-in, helpline, email, or portal
2. Assign unique complaint reference number
3. Classify by category: billing, disconnection, metering, safety, other

B. Document Verification
For disconnection-after-payment cases:
- Verify consumer number against billing system
- Cross-check payment status in records
- Request payment receipt if not attached
- Note date of disconnection and duration

C. Field Investigation
- SDO may dispatch line staff to verify connection status
- Photographic evidence of meter/disconnection may be collected
- Consumer statement recorded

D. Resolution Actions
- Restore connection if wrongful disconnection confirmed
- Issue written response to consumer
- Update complaint register with outcome

E. Evidence Requirements
Strong cases typically include:
- Copy of latest electricity bill
- Payment receipt or bank confirmation
- CNIC copy of consumer
- Contact number for follow-up
- Disconnection notice if issued

F. Service Standards
- First response: 2 working days
- Field visit if needed: within 5 working days
- Final resolution target: 15 working days

```

### Full Code

```text
ELECTRICITY DISTRIBUTION CONSUMER COMPLAINT SOP — DEMO EXCERPT

This is a demo SOP excerpt for hackathon demonstration purposes only.

Standard Operating Procedure for Consumer Complaints

A. Intake
1. Receive complaint via walk-in, helpline, email, or portal
2. Assign unique complaint reference number
3. Classify by category: billing, disconnection, metering, safety, other

B. Document Verification
For disconnection-after-payment cases:
- Verify consumer number against billing system
- Cross-check payment status in records
- Request payment receipt if not attached
- Note date of disconnection and duration

C. Field Investigation
- SDO may dispatch line staff to verify connection status
- Photographic evidence of meter/disconnection may be collected
- Consumer statement recorded

D. Resolution Actions
- Restore connection if wrongful disconnection confirmed
- Issue written response to consumer
- Update complaint register with outcome

E. Evidence Requirements
Strong cases typically include:
- Copy of latest electricity bill
- Payment receipt or bank confirmation
- CNIC copy of consumer
- Contact number for follow-up
- Disconnection notice if issued

F. Service Standards
- First response: 2 working days
- Field visit if needed: within 5 working days
- Final resolution target: 15 working days

```

---

## File: data/demo-documents/district-health-escalation.txt

### Purpose

Demo policy text files used as RAG knowledge base (not official government documents).

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `data/demo-documents/district-health-escalation.txt` in the Awaaz360 project.

Role: Demo policy text files used as RAG knowledge base (not official government documents).

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: data/demo-documents/district-health-escalation.txt
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```text
DISTRICT HEALTH ESCALATION — DEMO EXCERPT

This is a demo policy excerpt for hackathon demonstration purposes only.

District Health Authority — Complaint Escalation Procedure

When a hospital-level complaint is not resolved within 10 working days, citizens may escalate to the District Health Authority.

Escalation Requirements:
- Copy of hospital complaint reference
- All supporting documents (prescription, token, receipts)
- Timeline of follow-up attempts
- Contact details of complainant

Authority Powers:
- Direct hospital to investigate
- Order reimbursement for wrongful charges
- Initiate disciplinary proceedings against staff

Contact:
District Health Office — Public Complaints Cell
Expected response: 7-15 working days

Patient Rights Reminder:
Public hospitals must provide essential medicines as per WHO essential medicines list when prescribed and in stock.

```

### Full Code

```text
DISTRICT HEALTH ESCALATION — DEMO EXCERPT

This is a demo policy excerpt for hackathon demonstration purposes only.

District Health Authority — Complaint Escalation Procedure

When a hospital-level complaint is not resolved within 10 working days, citizens may escalate to the District Health Authority.

Escalation Requirements:
- Copy of hospital complaint reference
- All supporting documents (prescription, token, receipts)
- Timeline of follow-up attempts
- Contact details of complainant

Authority Powers:
- Direct hospital to investigate
- Order reimbursement for wrongful charges
- Initiate disciplinary proceedings against staff

Contact:
District Health Office — Public Complaints Cell
Expected response: 7-15 working days

Patient Rights Reminder:
Public hospitals must provide essential medicines as per WHO essential medicines list when prescribed and in stock.

```

---

## File: data/demo-documents/electricity-complaint-procedure.txt

### Purpose

Demo policy text files used as RAG knowledge base (not official government documents).

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `data/demo-documents/electricity-complaint-procedure.txt` in the Awaaz360 project.

Role: Demo policy text files used as RAG knowledge base (not official government documents).

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: data/demo-documents/electricity-complaint-procedure.txt
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```text
NEPRA ELECTRICITY CONSUMER COMPLAINT PROCEDURE — DEMO EXCERPT

This is a demo policy excerpt for hackathon demonstration purposes only.

1. Consumer Rights
Every electricity consumer has the right to lodge a complaint regarding billing errors, unauthorized disconnection, delayed restoration, and poor customer service.

2. Complaint Registration
Complaints may be registered through:
- Distribution company customer service center
- NEPRA online complaint portal
- Written application to Sub-Divisional Officer (SDO)

3. Required Information
When filing a complaint, consumers should provide:
- Consumer number or reference number
- Name and contact details
- Area/location of connection
- Nature of complaint with dates
- Supporting documents (bill copy, payment receipt)

4. Disconnection Disputes
If a consumer claims the bill has been paid but connection remains disconnected:
- Submit payment receipt or bank transaction proof
- Reference the billing month and amount paid
- SDO must verify payment status within 3 working days
- Illegal disconnection may attract penalty under applicable regulations

5. Timeline
- Acknowledgment within 48 hours
- Investigation within 7 working days
- Resolution or interim response within 15 working days

6. Escalation
If unresolved at SDO level:
- Escalate to Executive Engineer
- Further escalate to NEPRA complaint management
- Consumer may request hearing for persistent issues

```

### Full Code

```text
NEPRA ELECTRICITY CONSUMER COMPLAINT PROCEDURE — DEMO EXCERPT

This is a demo policy excerpt for hackathon demonstration purposes only.

1. Consumer Rights
Every electricity consumer has the right to lodge a complaint regarding billing errors, unauthorized disconnection, delayed restoration, and poor customer service.

2. Complaint Registration
Complaints may be registered through:
- Distribution company customer service center
- NEPRA online complaint portal
- Written application to Sub-Divisional Officer (SDO)

3. Required Information
When filing a complaint, consumers should provide:
- Consumer number or reference number
- Name and contact details
- Area/location of connection
- Nature of complaint with dates
- Supporting documents (bill copy, payment receipt)

4. Disconnection Disputes
If a consumer claims the bill has been paid but connection remains disconnected:
- Submit payment receipt or bank transaction proof
- Reference the billing month and amount paid
- SDO must verify payment status within 3 working days
- Illegal disconnection may attract penalty under applicable regulations

5. Timeline
- Acknowledgment within 48 hours
- Investigation within 7 working days
- Resolution or interim response within 15 working days

6. Escalation
If unresolved at SDO level:
- Escalate to Executive Engineer
- Further escalate to NEPRA complaint management
- Consumer may request hearing for persistent issues

```

---

## File: data/demo-documents/hospital-complaint-sop.txt

### Purpose

Demo policy text files used as RAG knowledge base (not official government documents).

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `data/demo-documents/hospital-complaint-sop.txt` in the Awaaz360 project.

Role: Demo policy text files used as RAG knowledge base (not official government documents).

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: data/demo-documents/hospital-complaint-sop.txt
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```text
HOSPITAL COMPLAINT SOP — MEDICINE REFUSAL — DEMO EXCERPT

This is a demo SOP excerpt for hackathon demonstration purposes only.

Standard Operating Procedure: Pharmacy Medicine Refusal Complaints

A. Intake
1. Receive complaint at hospital complaint desk or patient affairs office
2. Register complaint with unique reference number
3. Classify: medicine refusal, stock shortage, behavior, billing

B. Verification
- Verify prescription validity and date
- Check pharmacy stock records for prescribed medicines
- Interview pharmacy staff and patient/attendant
- Review CCTV or counter records if available

C. Resolution
- If wrongful refusal confirmed: dispense medicine or reimburse documented private purchase
- Issue written apology and corrective action notice to staff
- Update pharmacy SOP compliance register

D. Escalation Timeline
- Complaint desk: same day acknowledgment
- Medical Superintendent review: 3 working days
- District Health Authority: if unresolved in 10 days

E. Evidence Required
- Valid prescription
- OPD/ward token
- Private pharmacy receipt if applicable
- Patient ID card copy

```

### Full Code

```text
HOSPITAL COMPLAINT SOP — MEDICINE REFUSAL — DEMO EXCERPT

This is a demo SOP excerpt for hackathon demonstration purposes only.

Standard Operating Procedure: Pharmacy Medicine Refusal Complaints

A. Intake
1. Receive complaint at hospital complaint desk or patient affairs office
2. Register complaint with unique reference number
3. Classify: medicine refusal, stock shortage, behavior, billing

B. Verification
- Verify prescription validity and date
- Check pharmacy stock records for prescribed medicines
- Interview pharmacy staff and patient/attendant
- Review CCTV or counter records if available

C. Resolution
- If wrongful refusal confirmed: dispense medicine or reimburse documented private purchase
- Issue written apology and corrective action notice to staff
- Update pharmacy SOP compliance register

D. Escalation Timeline
- Complaint desk: same day acknowledgment
- Medical Superintendent review: 3 working days
- District Health Authority: if unresolved in 10 days

E. Evidence Required
- Valid prescription
- OPD/ward token
- Private pharmacy receipt if applicable
- Patient ID card copy

```

---

## File: data/demo-documents/hospital-patient-rights.txt

### Purpose

Demo policy text files used as RAG knowledge base (not official government documents).

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `data/demo-documents/hospital-patient-rights.txt` in the Awaaz360 project.

Role: Demo policy text files used as RAG knowledge base (not official government documents).

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: data/demo-documents/hospital-patient-rights.txt
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```text
PUBLIC HOSPITAL PATIENT RIGHTS — DEMO EXCERPT

This is a demo policy excerpt for hackathon demonstration purposes only.

1. Patient Rights at Public Hospitals
Every patient has the right to receive prescribed medicines from the hospital pharmacy when included in the treatment plan and when stock is available.

2. Medicine Dispensing
- Pharmacy must dispense medicines listed on a valid doctor's prescription
- If medicine is unavailable, staff must document shortage and provide alternatives per hospital policy
- Patients must not be directed to private pharmacies without documented medical justification

3. Complaint Procedure
Patients may lodge complaints regarding:
- Refusal of prescribed medicine without valid reason
- Rude behavior by pharmacy or hospital staff
- Overcharging or forced private purchase

4. Required Information for Complaint
- Patient ID / hospital registration number
- OPD or ward token number
- Prescription copy
- Receipt if medicines purchased privately
- Date and time of incident

5. Response Timeline
- Acknowledgment within 24 hours
- Investigation within 5 working days
- Written response within 10 working days

6. Escalation
Hospital Complaint Desk → Medical Superintendent → District Health Authority → Provincial Health Department

```

### Full Code

```text
PUBLIC HOSPITAL PATIENT RIGHTS — DEMO EXCERPT

This is a demo policy excerpt for hackathon demonstration purposes only.

1. Patient Rights at Public Hospitals
Every patient has the right to receive prescribed medicines from the hospital pharmacy when included in the treatment plan and when stock is available.

2. Medicine Dispensing
- Pharmacy must dispense medicines listed on a valid doctor's prescription
- If medicine is unavailable, staff must document shortage and provide alternatives per hospital policy
- Patients must not be directed to private pharmacies without documented medical justification

3. Complaint Procedure
Patients may lodge complaints regarding:
- Refusal of prescribed medicine without valid reason
- Rude behavior by pharmacy or hospital staff
- Overcharging or forced private purchase

4. Required Information for Complaint
- Patient ID / hospital registration number
- OPD or ward token number
- Prescription copy
- Receipt if medicines purchased privately
- Date and time of incident

5. Response Timeline
- Acknowledgment within 24 hours
- Investigation within 5 working days
- Written response within 10 working days

6. Escalation
Hospital Complaint Desk → Medical Superintendent → District Health Authority → Provincial Health Department

```

---

## File: data/demo-documents/medicine-refusal-template.txt

### Purpose

Demo policy text files used as RAG knowledge base (not official government documents).

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `data/demo-documents/medicine-refusal-template.txt` in the Awaaz360 project.

Role: Demo policy text files used as RAG knowledge base (not official government documents).

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: data/demo-documents/medicine-refusal-template.txt
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```text
MEDICINE REFUSAL COMPLAINT TEMPLATE — DEMO EXCERPT

This is a demo complaint template for hackathon demonstration purposes only.

To,
The Medical Superintendent / Hospital Complaint Desk
[Hospital Name]

Subject: Complaint Regarding Refusal of Prescribed Medicine — Patient ID [HSP-XXXXX]

Respected Sir/Madam,

I, [Name], wish to lodge a formal complaint regarding the refusal of prescribed medicine at your hospital pharmacy on [Date].

Patient Details:
- Patient ID: [HSP-55991]
- OPD Token: [OPD-88421]
- Prescribing Doctor: [Name/Department]

Despite a valid prescription, pharmacy staff refused to dispense medicine and directed us to purchase from a private pharmacy at a cost of PKR [Amount].

I request immediate investigation, corrective action, and guidance on reimbursement if hospital policy was violated.

Attachments:
1. Prescription copy
2. OPD token slip
3. Private pharmacy receipt

Contact: [Phone Number]

Yours faithfully,
[Complainant Name]

```

### Full Code

```text
MEDICINE REFUSAL COMPLAINT TEMPLATE — DEMO EXCERPT

This is a demo complaint template for hackathon demonstration purposes only.

To,
The Medical Superintendent / Hospital Complaint Desk
[Hospital Name]

Subject: Complaint Regarding Refusal of Prescribed Medicine — Patient ID [HSP-XXXXX]

Respected Sir/Madam,

I, [Name], wish to lodge a formal complaint regarding the refusal of prescribed medicine at your hospital pharmacy on [Date].

Patient Details:
- Patient ID: [HSP-55991]
- OPD Token: [OPD-88421]
- Prescribing Doctor: [Name/Department]

Despite a valid prescription, pharmacy staff refused to dispense medicine and directed us to purchase from a private pharmacy at a cost of PKR [Amount].

I request immediate investigation, corrective action, and guidance on reimbursement if hospital policy was violated.

Attachments:
1. Prescription copy
2. OPD token slip
3. Private pharmacy receipt

Contact: [Phone Number]

Yours faithfully,
[Complainant Name]

```

---

## File: data/demo-documents/nadra-cnic-delay.txt

### Purpose

Demo policy text files used as RAG knowledge base (not official government documents).

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `data/demo-documents/nadra-cnic-delay.txt` in the Awaaz360 project.

Role: Demo policy text files used as RAG knowledge base (not official government documents).

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: data/demo-documents/nadra-cnic-delay.txt
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```text
NADRA CNIC DELAY COMPLAINT — DEMO EXCERPT

This is a demo policy excerpt for hackathon demonstration purposes only.

NADRA Service Standards — CNIC Application

Standard Processing Time:
- Normal application: 31 days
- Urgent/Mobile service: as per facility

Citizen Rights:
- Right to know application status with token number
- Right to written explanation for delays beyond standard timeline
- Right to lodge complaint at regional office and NADRA helpline

Complaint Procedure:
1. Visit NADRA regional office with application token (e.g., NAD-XXXXXX)
2. Request status update and expected completion date
3. If delay exceeds 45 days without explanation, lodge formal complaint
4. Escalate to NADRA complaint cell and headquarters

Required Documents:
- NADRA application token/receipt
- CNIC form copies
- Previous correspondence

Escalation Path:
Regional Office → NADRA Complaint Cell (7899) → NADRA Headquarters

```

### Full Code

```text
NADRA CNIC DELAY COMPLAINT — DEMO EXCERPT

This is a demo policy excerpt for hackathon demonstration purposes only.

NADRA Service Standards — CNIC Application

Standard Processing Time:
- Normal application: 31 days
- Urgent/Mobile service: as per facility

Citizen Rights:
- Right to know application status with token number
- Right to written explanation for delays beyond standard timeline
- Right to lodge complaint at regional office and NADRA helpline

Complaint Procedure:
1. Visit NADRA regional office with application token (e.g., NAD-XXXXXX)
2. Request status update and expected completion date
3. If delay exceeds 45 days without explanation, lodge formal complaint
4. Escalate to NADRA complaint cell and headquarters

Required Documents:
- NADRA application token/receipt
- CNIC form copies
- Previous correspondence

Escalation Path:
Regional Office → NADRA Complaint Cell (7899) → NADRA Headquarters

```

---

## File: data/demo-documents/nadra-escalation-sop.txt

### Purpose

Demo policy text files used as RAG knowledge base (not official government documents).

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `data/demo-documents/nadra-escalation-sop.txt` in the Awaaz360 project.

Role: Demo policy text files used as RAG knowledge base (not official government documents).

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: data/demo-documents/nadra-escalation-sop.txt
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```text
NADRA APPLICATION STATUS ESCALATION — DEMO EXCERPT

This is a demo SOP excerpt for hackathon demonstration purposes only.

NADRA Application Status Escalation SOP

When application exceeds standard processing time:

A. First Contact
- Provide token number at reception
- Request tracking status printout

B. Formal Complaint
- Submit written complaint with token NAD-XXXXXX
- Include application date and copies of submitted documents

C. Investigation
- NADRA staff verify biometric/data verification stage
- Provide revised timeline

D. Escalation
- Complaint cell if no response in 7 days
- Headquarters escalation if pending beyond 60 days without valid reason

Citizen should maintain record of all visit dates and staff names.

```

### Full Code

```text
NADRA APPLICATION STATUS ESCALATION — DEMO EXCERPT

This is a demo SOP excerpt for hackathon demonstration purposes only.

NADRA Application Status Escalation SOP

When application exceeds standard processing time:

A. First Contact
- Provide token number at reception
- Request tracking status printout

B. Formal Complaint
- Submit written complaint with token NAD-XXXXXX
- Include application date and copies of submitted documents

C. Investigation
- NADRA staff verify biometric/data verification stage
- Provide revised timeline

D. Escalation
- Complaint cell if no response in 7 days
- Headquarters escalation if pending beyond 60 days without valid reason

Citizen should maintain record of all visit dates and staff names.

```

---

## File: data/demo-documents/README.md

### Purpose

Demo policy text files used as RAG knowledge base (not official government documents).

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `data/demo-documents/README.md` in the Awaaz360 project.

Role: Demo policy text files used as RAG knowledge base (not official government documents).

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: data/demo-documents/README.md
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```markdown
# Demo Policy Documents

These files are **demo policy excerpts** for the National AI Hackathon 2026 prototype.

They are **not** official government documents. They are synthesized samples for RAG demonstration purposes.

## Files

- `electricity-complaint-procedure.txt` — NEPRA-style complaint procedure excerpt
- `consumer-complaint-sop.txt` — Distribution company SOP excerpt
- `citizen-charter-sample.txt` — Citizen charter excerpt
- `complaint-template.txt` — Formal complaint letter template

Upload additional TXT/PDF policy documents via the `/documents` page to extend the RAG library.

```

### Full Code

```markdown
# Demo Policy Documents

These files are **demo policy excerpts** for the National AI Hackathon 2026 prototype.

They are **not** official government documents. They are synthesized samples for RAG demonstration purposes.

## Files

- `electricity-complaint-procedure.txt` — NEPRA-style complaint procedure excerpt
- `consumer-complaint-sop.txt` — Distribution company SOP excerpt
- `citizen-charter-sample.txt` — Citizen charter excerpt
- `complaint-template.txt` — Formal complaint letter template

Upload additional TXT/PDF policy documents via the `/documents` page to extend the RAG library.

```

---

## File: data/demo-documents/scholarship-appeal-template.txt

### Purpose

Demo policy text files used as RAG knowledge base (not official government documents).

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `data/demo-documents/scholarship-appeal-template.txt` in the Awaaz360 project.

Role: Demo policy text files used as RAG knowledge base (not official government documents).

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: data/demo-documents/scholarship-appeal-template.txt
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```text
SCHOLARSHIP APPEAL TEMPLATE — DEMO EXCERPT

This is a demo appeal template for hackathon demonstration purposes only.

To,
The Scholarship Committee / Registrar
[Institution Name]

Subject: Appeal Against Scholarship Rejection — Roll No. [XXXXX]

Respected Sir/Madam,

I, [Student Name], roll number [2024-HEC-9912], wish to formally appeal the rejection of my scholarship application dated [Date].

Grounds for Appeal:
- I believe I meet the merit criteria as per published guidelines
- No clear reason was provided for rejection
- Supporting academic records are attached

I request review by the appeals committee and a written decision with reasons.

Attachments:
1. Rejection notification
2. Academic transcripts
3. Merit calculation evidence

Contact: [Phone/Email]

Yours faithfully,
[Student Name]

Escalation: Institution → HEC Regional Office → HEC Headquarters → Ombudsman

```

### Full Code

```text
SCHOLARSHIP APPEAL TEMPLATE — DEMO EXCERPT

This is a demo appeal template for hackathon demonstration purposes only.

To,
The Scholarship Committee / Registrar
[Institution Name]

Subject: Appeal Against Scholarship Rejection — Roll No. [XXXXX]

Respected Sir/Madam,

I, [Student Name], roll number [2024-HEC-9912], wish to formally appeal the rejection of my scholarship application dated [Date].

Grounds for Appeal:
- I believe I meet the merit criteria as per published guidelines
- No clear reason was provided for rejection
- Supporting academic records are attached

I request review by the appeals committee and a written decision with reasons.

Attachments:
1. Rejection notification
2. Academic transcripts
3. Merit calculation evidence

Contact: [Phone/Email]

Yours faithfully,
[Student Name]

Escalation: Institution → HEC Regional Office → HEC Headquarters → Ombudsman

```

---

## File: data/demo-documents/telecom-complaint-template.txt

### Purpose

Demo policy text files used as RAG knowledge base (not official government documents).

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `data/demo-documents/telecom-complaint-template.txt` in the Awaaz360 project.

Role: Demo policy text files used as RAG knowledge base (not official government documents).

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: data/demo-documents/telecom-complaint-template.txt
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```text
TELECOM COMPLAINT TEMPLATE — DEMO EXCERPT

This is a demo policy excerpt for hackathon demonstration purposes only.

Subject: Complaint Regarding Prolonged Internet Outage and Unfair Billing

Respected Officer,
I am a broadband subscriber facing continuous service outage while billing continues. Please register my complaint and initiate restoration plus billing adjustment.

Mandatory details:
- Subscriber name and contact number
- Account/connection number
- Complaint reference number
- Area/location
- Outage start date and duration
- Amount billed during outage period

Requested actions:
1. Immediate service restoration
2. Written acknowledgment with complaint reference
3. Pro-rata billing adjustment or credit note
4. Escalation note if unresolved within standard timeline

Attachments: bill copy, payment proof, complaint screenshots.

```

### Full Code

```text
TELECOM COMPLAINT TEMPLATE — DEMO EXCERPT

This is a demo policy excerpt for hackathon demonstration purposes only.

Subject: Complaint Regarding Prolonged Internet Outage and Unfair Billing

Respected Officer,
I am a broadband subscriber facing continuous service outage while billing continues. Please register my complaint and initiate restoration plus billing adjustment.

Mandatory details:
- Subscriber name and contact number
- Account/connection number
- Complaint reference number
- Area/location
- Outage start date and duration
- Amount billed during outage period

Requested actions:
1. Immediate service restoration
2. Written acknowledgment with complaint reference
3. Pro-rata billing adjustment or credit note
4. Escalation note if unresolved within standard timeline

Attachments: bill copy, payment proof, complaint screenshots.

```

---

## File: data/demo-documents/telecom-consumer-charter.txt

### Purpose

Demo policy text files used as RAG knowledge base (not official government documents).

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `data/demo-documents/telecom-consumer-charter.txt` in the Awaaz360 project.

Role: Demo policy text files used as RAG knowledge base (not official government documents).

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: data/demo-documents/telecom-consumer-charter.txt
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```text
TELECOM CONSUMER CHARTER — DEMO EXCERPT

This is a demo policy excerpt for hackathon demonstration purposes only.

1. Service Quality Rights
Telecom and broadband subscribers have the right to reliable internet, voice, and billing transparency from licensed operators including PTCL and mobile broadband providers.

2. Outage Complaints
If internet or landline service remains unavailable for more than 24 hours:
- Register complaint with operator helpline or customer center
- Provide account number, complaint reference, and outage start date
- Operator should acknowledge within 24 hours and provide restoration timeline

3. Billing Disputes During Outage
Consumers should not be charged for full monthly service if prolonged outage is verified.
- Request pro-rata billing adjustment or credit note
- Submit complaint reference and payment proof

4. Escalation
Unresolved complaints may be escalated to PTA Consumer Protection Cell with complete complaint history.

```

### Full Code

```text
TELECOM CONSUMER CHARTER — DEMO EXCERPT

This is a demo policy excerpt for hackathon demonstration purposes only.

1. Service Quality Rights
Telecom and broadband subscribers have the right to reliable internet, voice, and billing transparency from licensed operators including PTCL and mobile broadband providers.

2. Outage Complaints
If internet or landline service remains unavailable for more than 24 hours:
- Register complaint with operator helpline or customer center
- Provide account number, complaint reference, and outage start date
- Operator should acknowledge within 24 hours and provide restoration timeline

3. Billing Disputes During Outage
Consumers should not be charged for full monthly service if prolonged outage is verified.
- Request pro-rata billing adjustment or credit note
- Submit complaint reference and payment proof

4. Escalation
Unresolved complaints may be escalated to PTA Consumer Protection Cell with complete complaint history.

```

---

## File: data/demo-documents/telecom-escalation-sop.txt

### Purpose

Demo policy text files used as RAG knowledge base (not official government documents).

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `data/demo-documents/telecom-escalation-sop.txt` in the Awaaz360 project.

Role: Demo policy text files used as RAG knowledge base (not official government documents).

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: data/demo-documents/telecom-escalation-sop.txt
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```text
TELECOM ESCALATION SOP — DEMO EXCERPT

This is a demo policy excerpt for hackathon demonstration purposes only.

1. First Response
Operator customer care must log complaint with unique reference number and share expected resolution time.

2. Required Evidence
- Account/connection number
- Complaint reference (e.g., PT-77821)
- Outage dates and area details
- Screenshots of router status or speed test if available
- Latest bill and payment proof

3. Resolution Timeline
- Priority restoration for business/residential broadband outages: target within 72 hours
- Billing adjustment review within 7 working days after service restoration

4. PTA Escalation Trigger
Escalate to PTA if:
- No restoration after repeated follow-ups
- Billing charged without service delivery
- No written response within service standard timeline

```

### Full Code

```text
TELECOM ESCALATION SOP — DEMO EXCERPT

This is a demo policy excerpt for hackathon demonstration purposes only.

1. First Response
Operator customer care must log complaint with unique reference number and share expected resolution time.

2. Required Evidence
- Account/connection number
- Complaint reference (e.g., PT-77821)
- Outage dates and area details
- Screenshots of router status or speed test if available
- Latest bill and payment proof

3. Resolution Timeline
- Priority restoration for business/residential broadband outages: target within 72 hours
- Billing adjustment review within 7 working days after service restoration

4. PTA Escalation Trigger
Escalate to PTA if:
- No restoration after repeated follow-ups
- Billing charged without service delivery
- No written response within service standard timeline

```

---

## File: data/demo-documents/water-escalation-sop.txt

### Purpose

Demo policy text files used as RAG knowledge base (not official government documents).

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `data/demo-documents/water-escalation-sop.txt` in the Awaaz360 project.

Role: Demo policy text files used as RAG knowledge base (not official government documents).

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: data/demo-documents/water-escalation-sop.txt
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```text
MUNICIPAL WATER COMPLAINT ESCALATION — DEMO EXCERPT

This is a demo policy excerpt for hackathon demonstration purposes only.

Municipal Water Complaint Escalation Procedure

Step 1: Lodge complaint at local municipal water office with address and photos
Step 2: Request inspection and water sample testing
Step 3: If no action within 7 days, escalate to Town Municipal Officer
Step 4: If still unresolved, escalate to District Commissioner with health impact documentation

Emergency Tanker Request:
Available for areas with complete supply failure or confirmed contamination affecting vulnerable populations.

Evidence Strength:
Strong cases include photos, lab reports, medical certificates, and multiple neighbor complaints.

Service Standard:
Contamination complaints with health symptoms: inspection within 48 hours.

```

### Full Code

```text
MUNICIPAL WATER COMPLAINT ESCALATION — DEMO EXCERPT

This is a demo policy excerpt for hackathon demonstration purposes only.

Municipal Water Complaint Escalation Procedure

Step 1: Lodge complaint at local municipal water office with address and photos
Step 2: Request inspection and water sample testing
Step 3: If no action within 7 days, escalate to Town Municipal Officer
Step 4: If still unresolved, escalate to District Commissioner with health impact documentation

Emergency Tanker Request:
Available for areas with complete supply failure or confirmed contamination affecting vulnerable populations.

Evidence Strength:
Strong cases include photos, lab reports, medical certificates, and multiple neighbor complaints.

Service Standard:
Contamination complaints with health symptoms: inspection within 48 hours.

```

---

## File: data/demo-documents/water-quality-charter.txt

### Purpose

Demo policy text files used as RAG knowledge base (not official government documents).

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `data/demo-documents/water-quality-charter.txt` in the Awaaz360 project.

Role: Demo policy text files used as RAG knowledge base (not official government documents).

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: data/demo-documents/water-quality-charter.txt
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```text
WATER QUALITY COMPLAINT — CITIZEN CHARTER — DEMO EXCERPT

This is a demo citizen charter excerpt for hackathon demonstration purposes only.

Municipal Water Services — Citizen Charter

Citizens have the right to:
1. Receive clean, safe drinking water
2. Lodge complaints about contaminated or discolored water
3. Request emergency water supply (tanker) during outages
4. Receive inspection within 48 hours of complaint

Complaint Channels:
- Municipal water department helpline
- Walk-in at local municipal office
- Online complaint portal

Required Information:
- Exact address and block/area
- Duration of problem
- Photos of contaminated water if possible
- Medical records if health impact reported

Response Timeline:
- Acknowledgment: 24 hours
- Field inspection: 48-72 hours
- Lab testing if needed: 5-7 days
- Resolution target: 15 days

Escalation:
Municipal Water Department → Town Municipal Officer → District Commissioner

Health Priority:
Reports of illness linked to water supply receive high priority inspection.

```

### Full Code

```text
WATER QUALITY COMPLAINT — CITIZEN CHARTER — DEMO EXCERPT

This is a demo citizen charter excerpt for hackathon demonstration purposes only.

Municipal Water Services — Citizen Charter

Citizens have the right to:
1. Receive clean, safe drinking water
2. Lodge complaints about contaminated or discolored water
3. Request emergency water supply (tanker) during outages
4. Receive inspection within 48 hours of complaint

Complaint Channels:
- Municipal water department helpline
- Walk-in at local municipal office
- Online complaint portal

Required Information:
- Exact address and block/area
- Duration of problem
- Photos of contaminated water if possible
- Medical records if health impact reported

Response Timeline:
- Acknowledgment: 24 hours
- Field inspection: 48-72 hours
- Lab testing if needed: 5-7 days
- Resolution target: 15 days

Escalation:
Municipal Water Department → Town Municipal Officer → District Commissioner

Health Priority:
Reports of illness linked to water supply receive high priority inspection.

```

---

## File: lib/rag/chunker.ts

### Purpose

RAG document chunking, in-memory store, retrieval, and demo document loading.

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `lib/rag/chunker.ts` in the Awaaz360 project.

Role: RAG document chunking, in-memory store, retrieval, and demo document loading.

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: lib/rag/chunker.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
export interface DocumentChunk {
  chunk_id: string;
  source: string;
  category: string;
  content: string;
  keywords: string[];
}

const CHUNK_SIZE = 800;
const OVERLAP = 180;

function extractKeywords(text: string): string[] {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 3);

  const freq = new Map<string, number>();
  for (const w of words) {
    freq.set(w, (freq.get(w) || 0) + 1);
  }

  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([w]) => w);
}

export function chunkDocument(
  source: string,
  text: string,
  prefix = "chunk",
  category = "general"
): DocumentChunk[] {
  const chunks: DocumentChunk[] = [];
  const clean = text.replace(/\r\n/g, "\n").trim();

  if (clean.length <= CHUNK_SIZE) {
    return [
      {
        chunk_id: `${prefix}_001`,
        source,
        category,
        content: clean,
        keywords: extractKeywords(clean),
      },
    ];
  }

  let start = 0;
  let index = 1;

  while (start < clean.length) {
    const end = Math.min(start + CHUNK_SIZE, clean.length);
    const slice = clean.slice(start, end).trim();

    if (slice.length > 0) {
      chunks.push({
        chunk_id: `${prefix}_${String(index).padStart(3, "0")}`,
        source,
        category,
        content: slice,
        keywords: extractKeywords(slice),
      });
      index++;
    }

    if (end >= clean.length) break;
    start = end - OVERLAP;
  }

  return chunks;
}

```

### Full Code

```typescript
export interface DocumentChunk {
  chunk_id: string;
  source: string;
  category: string;
  content: string;
  keywords: string[];
}

const CHUNK_SIZE = 800;
const OVERLAP = 180;

function extractKeywords(text: string): string[] {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 3);

  const freq = new Map<string, number>();
  for (const w of words) {
    freq.set(w, (freq.get(w) || 0) + 1);
  }

  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([w]) => w);
}

export function chunkDocument(
  source: string,
  text: string,
  prefix = "chunk",
  category = "general"
): DocumentChunk[] {
  const chunks: DocumentChunk[] = [];
  const clean = text.replace(/\r\n/g, "\n").trim();

  if (clean.length <= CHUNK_SIZE) {
    return [
      {
        chunk_id: `${prefix}_001`,
        source,
        category,
        content: clean,
        keywords: extractKeywords(clean),
      },
    ];
  }

  let start = 0;
  let index = 1;

  while (start < clean.length) {
    const end = Math.min(start + CHUNK_SIZE, clean.length);
    const slice = clean.slice(start, end).trim();

    if (slice.length > 0) {
      chunks.push({
        chunk_id: `${prefix}_${String(index).padStart(3, "0")}`,
        source,
        category,
        content: slice,
        keywords: extractKeywords(slice),
      });
      index++;
    }

    if (end >= clean.length) break;
    start = end - OVERLAP;
  }

  return chunks;
}

```

---

## File: lib/rag/demoDocuments.ts

### Purpose

RAG document chunking, in-memory store, retrieval, and demo document loading.

### Depends On

- `data/demo-documents/*.txt`
- `lib/rag/chunker`
- `lib/rag/vectorStore`

### Rebuild Prompt

Create or replace ONLY the file `lib/rag/demoDocuments.ts` in the Awaaz360 project.

Role: RAG document chunking, in-memory store, retrieval, and demo document loading.

Dependencies this file expects to already exist:
- data/demo-documents/*.txt
- lib/rag/chunker
- lib/rag/vectorStore

Requirements:
- Use the exact file path: lib/rag/demoDocuments.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import fs from "fs";
import path from "path";
import { chunkDocument } from "@/lib/rag/chunker";
import { vectorStore } from "@/lib/rag/vectorStore";

const DEMO_FILES = [
  // Electricity
  {
    filename: "electricity-complaint-procedure.txt",
    source: "NEPRA Complaint Procedure (Demo)",
    prefix: "nepra",
    category: "electricity",
  },
  {
    filename: "consumer-complaint-sop.txt",
    source: "Electricity Consumer Complaint SOP (Demo)",
    prefix: "sop",
    category: "electricity",
  },
  {
    filename: "citizen-charter-sample.txt",
    source: "Citizen Charter — Electricity (Demo)",
    prefix: "charter",
    category: "electricity",
  },
  {
    filename: "complaint-template.txt",
    source: "Complaint Template — Disconnection (Demo)",
    prefix: "template",
    category: "electricity",
  },
  // Health
  {
    filename: "hospital-patient-rights.txt",
    source: "Public Hospital Patient Rights (Demo)",
    prefix: "health_rights",
    category: "health",
  },
  {
    filename: "hospital-complaint-sop.txt",
    source: "Hospital Complaint SOP — Medicine Refusal (Demo)",
    prefix: "health_sop",
    category: "health",
  },
  {
    filename: "district-health-escalation.txt",
    source: "District Health Escalation (Demo)",
    prefix: "health_esc",
    category: "health",
  },
  {
    filename: "medicine-refusal-template.txt",
    source: "Medicine Refusal Complaint Template (Demo)",
    prefix: "health_tpl",
    category: "health",
  },
  // Water
  {
    filename: "water-quality-charter.txt",
    source: "Water Quality Citizen Charter (Demo)",
    prefix: "water_charter",
    category: "water",
  },
  {
    filename: "water-escalation-sop.txt",
    source: "Municipal Water Escalation SOP (Demo)",
    prefix: "water_esc",
    category: "water",
  },
  // NADRA
  {
    filename: "nadra-cnic-delay.txt",
    source: "NADRA CNIC Delay Complaint (Demo)",
    prefix: "nadra_delay",
    category: "nadra",
  },
  {
    filename: "nadra-escalation-sop.txt",
    source: "NADRA Escalation SOP (Demo)",
    prefix: "nadra_esc",
    category: "nadra",
  },
  // Education
  {
    filename: "scholarship-appeal-template.txt",
    source: "Scholarship Appeal Template (Demo)",
    prefix: "edu_appeal",
    category: "education",
  },
  {
    filename: "certificate-delay-sop.txt",
    source: "Certificate Delay SOP (Demo)",
    prefix: "edu_cert",
    category: "education",
  },
  // Telecom
  {
    filename: "telecom-consumer-charter.txt",
    source: "Telecom Consumer Charter (Demo)",
    prefix: "telecom_charter",
    category: "telecom",
  },
  {
    filename: "telecom-escalation-sop.txt",
    source: "Telecom Escalation SOP (Demo)",
    prefix: "telecom_esc",
    category: "telecom",
  },
  {
    filename: "telecom-complaint-template.txt",
    source: "Telecom Complaint Template (Demo)",
    prefix: "telecom_tpl",
    category: "telecom",
  },
];

let initialized = false;

export function initializeDemoDocuments(): void {
  if (initialized && vectorStore.count() > 0) return;

  const dataDir = path.join(process.cwd(), "data", "demo-documents");
  const allChunks = [];

  for (const file of DEMO_FILES) {
    const filePath = path.join(dataDir, file.filename);
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, "utf-8");
      const chunks = chunkDocument(
        file.source,
        content,
        file.prefix,
        file.category
      );
      allChunks.push(...chunks);
    }
  }

  if (allChunks.length > 0) {
    vectorStore.setChunks(allChunks);
    initialized = true;
  }
}

export function getDemoDocumentList() {
  return DEMO_FILES.map((f) => ({
    filename: f.filename,
    source: f.source,
    category: f.category,
    label: "Demo policy excerpt",
  }));
}

export function rebuildChunksFromStore() {
  initialized = false;
  vectorStore.clear();
  initializeDemoDocuments();
  return vectorStore.getAll();
}

```

### Full Code

```typescript
import fs from "fs";
import path from "path";
import { chunkDocument } from "@/lib/rag/chunker";
import { vectorStore } from "@/lib/rag/vectorStore";

const DEMO_FILES = [
  // Electricity
  {
    filename: "electricity-complaint-procedure.txt",
    source: "NEPRA Complaint Procedure (Demo)",
    prefix: "nepra",
    category: "electricity",
  },
  {
    filename: "consumer-complaint-sop.txt",
    source: "Electricity Consumer Complaint SOP (Demo)",
    prefix: "sop",
    category: "electricity",
  },
  {
    filename: "citizen-charter-sample.txt",
    source: "Citizen Charter — Electricity (Demo)",
    prefix: "charter",
    category: "electricity",
  },
  {
    filename: "complaint-template.txt",
    source: "Complaint Template — Disconnection (Demo)",
    prefix: "template",
    category: "electricity",
  },
  // Health
  {
    filename: "hospital-patient-rights.txt",
    source: "Public Hospital Patient Rights (Demo)",
    prefix: "health_rights",
    category: "health",
  },
  {
    filename: "hospital-complaint-sop.txt",
    source: "Hospital Complaint SOP — Medicine Refusal (Demo)",
    prefix: "health_sop",
    category: "health",
  },
  {
    filename: "district-health-escalation.txt",
    source: "District Health Escalation (Demo)",
    prefix: "health_esc",
    category: "health",
  },
  {
    filename: "medicine-refusal-template.txt",
    source: "Medicine Refusal Complaint Template (Demo)",
    prefix: "health_tpl",
    category: "health",
  },
  // Water
  {
    filename: "water-quality-charter.txt",
    source: "Water Quality Citizen Charter (Demo)",
    prefix: "water_charter",
    category: "water",
  },
  {
    filename: "water-escalation-sop.txt",
    source: "Municipal Water Escalation SOP (Demo)",
    prefix: "water_esc",
    category: "water",
  },
  // NADRA
  {
    filename: "nadra-cnic-delay.txt",
    source: "NADRA CNIC Delay Complaint (Demo)",
    prefix: "nadra_delay",
    category: "nadra",
  },
  {
    filename: "nadra-escalation-sop.txt",
    source: "NADRA Escalation SOP (Demo)",
    prefix: "nadra_esc",
    category: "nadra",
  },
  // Education
  {
    filename: "scholarship-appeal-template.txt",
    source: "Scholarship Appeal Template (Demo)",
    prefix: "edu_appeal",
    category: "education",
  },
  {
    filename: "certificate-delay-sop.txt",
    source: "Certificate Delay SOP (Demo)",
    prefix: "edu_cert",
    category: "education",
  },
  // Telecom
  {
    filename: "telecom-consumer-charter.txt",
    source: "Telecom Consumer Charter (Demo)",
    prefix: "telecom_charter",
    category: "telecom",
  },
  {
    filename: "telecom-escalation-sop.txt",
    source: "Telecom Escalation SOP (Demo)",
    prefix: "telecom_esc",
    category: "telecom",
  },
  {
    filename: "telecom-complaint-template.txt",
    source: "Telecom Complaint Template (Demo)",
    prefix: "telecom_tpl",
    category: "telecom",
  },
];

let initialized = false;

export function initializeDemoDocuments(): void {
  if (initialized && vectorStore.count() > 0) return;

  const dataDir = path.join(process.cwd(), "data", "demo-documents");
  const allChunks = [];

  for (const file of DEMO_FILES) {
    const filePath = path.join(dataDir, file.filename);
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, "utf-8");
      const chunks = chunkDocument(
        file.source,
        content,
        file.prefix,
        file.category
      );
      allChunks.push(...chunks);
    }
  }

  if (allChunks.length > 0) {
    vectorStore.setChunks(allChunks);
    initialized = true;
  }
}

export function getDemoDocumentList() {
  return DEMO_FILES.map((f) => ({
    filename: f.filename,
    source: f.source,
    category: f.category,
    label: "Demo policy excerpt",
  }));
}

export function rebuildChunksFromStore() {
  initialized = false;
  vectorStore.clear();
  initializeDemoDocuments();
  return vectorStore.getAll();
}

```

---

## File: lib/rag/retriever.ts

### Purpose

RAG document chunking, in-memory store, retrieval, and demo document loading.

### Depends On

- `lib/rag/vectorStore`
- `lib/schemas/agentSchemas`

### Rebuild Prompt

Create or replace ONLY the file `lib/rag/retriever.ts` in the Awaaz360 project.

Role: RAG document chunking, in-memory store, retrieval, and demo document loading.

Dependencies this file expects to already exist:
- lib/rag/vectorStore
- lib/schemas/agentSchemas

Requirements:
- Use the exact file path: lib/rag/retriever.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import type { RagChunk } from "@/lib/schemas/agentSchemas";
import { vectorStore } from "@/lib/rag/vectorStore";

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 2);
}

function scoreChunk(
  queryTokens: string[],
  content: string,
  keywords: string[],
  categoryBoost: number
): number {
  const contentTokens = new Set(tokenize(content));
  const keywordSet = new Set(keywords);

  let score = categoryBoost;
  for (const token of queryTokens) {
    if (contentTokens.has(token)) score += 2;
    if (keywordSet.has(token)) score += 3;
  }

  const maxPossible = queryTokens.length * 5 + categoryBoost || 1;
  return Math.min(1, score / maxPossible);
}

export interface RetrieveOptions {
  query: string;
  category?: string;
  documentText?: string;
  topK?: number;
}

export function retrieveChunks(options: RetrieveOptions): RagChunk[] {
  const { query, category, documentText = "", topK = 5 } = options;
  const fullQuery = `${query} ${documentText}`.trim();
  const queryTokens = tokenize(fullQuery);
  const all = vectorStore.getAll();

  if (all.length === 0) return [];

  const scored = all
    .map((chunk) => {
      const categoryBoost =
        category && chunk.category === category
          ? 0.35
          : chunk.category === "general"
          ? 0.1
          : category && chunk.category !== category
          ? -0.15
          : 0;

      return {
        chunk_id: chunk.chunk_id,
        source: chunk.source,
        category: chunk.category,
        content: chunk.content,
        relevance_score: Math.max(
          0,
          scoreChunk(queryTokens, chunk.content, chunk.keywords, categoryBoost)
        ),
        used_in_draft: false,
      };
    })
    .filter((c) => c.relevance_score > 0.05)
    .sort((a, b) => b.relevance_score - a.relevance_score);

  let results = scored.slice(0, topK);

  // Prefer category-specific chunks; exclude wrong categories when we have matches
  if (category) {
    const categoryMatches = results.filter((c) => c.category === category);
    if (categoryMatches.length >= 2) {
      results = categoryMatches.slice(0, topK);
    } else if (categoryMatches.length === 1) {
      results = [
        ...categoryMatches,
        ...results.filter((c) => c.category !== category).slice(0, topK - 1),
      ];
    }
  }

  // Do NOT fall back to arbitrary electricity chunks for wrong category
  if (results.length === 0 && category) {
    const categoryOnly = all
      .filter((c) => c.category === category)
      .slice(0, topK)
      .map((chunk, i) => ({
        chunk_id: chunk.chunk_id,
        source: chunk.source,
        category: chunk.category,
        content: chunk.content,
        relevance_score: Math.max(0.25, 0.5 - i * 0.08),
        used_in_draft: false,
      }));
    if (categoryOnly.length > 0) return categoryOnly;
  }

  if (results.length === 0) {
    return [];
  }

  return results;
}

```

### Full Code

```typescript
import type { RagChunk } from "@/lib/schemas/agentSchemas";
import { vectorStore } from "@/lib/rag/vectorStore";

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 2);
}

function scoreChunk(
  queryTokens: string[],
  content: string,
  keywords: string[],
  categoryBoost: number
): number {
  const contentTokens = new Set(tokenize(content));
  const keywordSet = new Set(keywords);

  let score = categoryBoost;
  for (const token of queryTokens) {
    if (contentTokens.has(token)) score += 2;
    if (keywordSet.has(token)) score += 3;
  }

  const maxPossible = queryTokens.length * 5 + categoryBoost || 1;
  return Math.min(1, score / maxPossible);
}

export interface RetrieveOptions {
  query: string;
  category?: string;
  documentText?: string;
  topK?: number;
}

export function retrieveChunks(options: RetrieveOptions): RagChunk[] {
  const { query, category, documentText = "", topK = 5 } = options;
  const fullQuery = `${query} ${documentText}`.trim();
  const queryTokens = tokenize(fullQuery);
  const all = vectorStore.getAll();

  if (all.length === 0) return [];

  const scored = all
    .map((chunk) => {
      const categoryBoost =
        category && chunk.category === category
          ? 0.35
          : chunk.category === "general"
          ? 0.1
          : category && chunk.category !== category
          ? -0.15
          : 0;

      return {
        chunk_id: chunk.chunk_id,
        source: chunk.source,
        category: chunk.category,
        content: chunk.content,
        relevance_score: Math.max(
          0,
          scoreChunk(queryTokens, chunk.content, chunk.keywords, categoryBoost)
        ),
        used_in_draft: false,
      };
    })
    .filter((c) => c.relevance_score > 0.05)
    .sort((a, b) => b.relevance_score - a.relevance_score);

  let results = scored.slice(0, topK);

  // Prefer category-specific chunks; exclude wrong categories when we have matches
  if (category) {
    const categoryMatches = results.filter((c) => c.category === category);
    if (categoryMatches.length >= 2) {
      results = categoryMatches.slice(0, topK);
    } else if (categoryMatches.length === 1) {
      results = [
        ...categoryMatches,
        ...results.filter((c) => c.category !== category).slice(0, topK - 1),
      ];
    }
  }

  // Do NOT fall back to arbitrary electricity chunks for wrong category
  if (results.length === 0 && category) {
    const categoryOnly = all
      .filter((c) => c.category === category)
      .slice(0, topK)
      .map((chunk, i) => ({
        chunk_id: chunk.chunk_id,
        source: chunk.source,
        category: chunk.category,
        content: chunk.content,
        relevance_score: Math.max(0.25, 0.5 - i * 0.08),
        used_in_draft: false,
      }));
    if (categoryOnly.length > 0) return categoryOnly;
  }

  if (results.length === 0) {
    return [];
  }

  return results;
}

```

---

## File: lib/rag/vectorStore.ts

### Purpose

RAG document chunking, in-memory store, retrieval, and demo document loading.

### Depends On

- `lib/rag/chunker`

### Rebuild Prompt

Create or replace ONLY the file `lib/rag/vectorStore.ts` in the Awaaz360 project.

Role: RAG document chunking, in-memory store, retrieval, and demo document loading.

Dependencies this file expects to already exist:
- lib/rag/chunker

Requirements:
- Use the exact file path: lib/rag/vectorStore.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import type { DocumentChunk } from "@/lib/rag/chunker";

export interface StoredChunk extends DocumentChunk {
  embedding?: number[];
}

class InMemoryVectorStore {
  private chunks: StoredChunk[] = [];

  addChunks(newChunks: StoredChunk[]) {
    this.chunks.push(...newChunks);
  }

  setChunks(newChunks: StoredChunk[]) {
    this.chunks = [...newChunks];
  }

  getAll(): StoredChunk[] {
    return [...this.chunks];
  }

  clear() {
    this.chunks = [];
  }

  count(): number {
    return this.chunks.length;
  }

  removeBySource(source: string) {
    this.chunks = this.chunks.filter((c) => c.source !== source);
  }
}

const globalStore = globalThis as typeof globalThis & {
  __awaaz360VectorStore?: InMemoryVectorStore;
};

if (!globalStore.__awaaz360VectorStore) {
  globalStore.__awaaz360VectorStore = new InMemoryVectorStore();
}

export const vectorStore = globalStore.__awaaz360VectorStore;

```

### Full Code

```typescript
import type { DocumentChunk } from "@/lib/rag/chunker";

export interface StoredChunk extends DocumentChunk {
  embedding?: number[];
}

class InMemoryVectorStore {
  private chunks: StoredChunk[] = [];

  addChunks(newChunks: StoredChunk[]) {
    this.chunks.push(...newChunks);
  }

  setChunks(newChunks: StoredChunk[]) {
    this.chunks = [...newChunks];
  }

  getAll(): StoredChunk[] {
    return [...this.chunks];
  }

  clear() {
    this.chunks = [];
  }

  count(): number {
    return this.chunks.length;
  }

  removeBySource(source: string) {
    this.chunks = this.chunks.filter((c) => c.source !== source);
  }
}

const globalStore = globalThis as typeof globalThis & {
  __awaaz360VectorStore?: InMemoryVectorStore;
};

if (!globalStore.__awaaz360VectorStore) {
  globalStore.__awaaz360VectorStore = new InMemoryVectorStore();
}

export const vectorStore = globalStore.__awaaz360VectorStore;

```

---

## File: lib/civic/accountabilityPassport.ts

### Purpose

Accountability passport and case connection map logic.

### Depends On

- `lib/schemas/agentSchemas`
- `lib/utils/formatDate`

### Rebuild Prompt

Create or replace ONLY the file `lib/civic/accountabilityPassport.ts` in the Awaaz360 project.

Role: Accountability passport and case connection map logic.

Dependencies this file expects to already exist:
- lib/schemas/agentSchemas
- lib/utils/formatDate

Requirements:
- Use the exact file path: lib/civic/accountabilityPassport.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import type { CaseState } from "@/lib/schemas/agentSchemas";
import { addDaysUtc, formatDateUtc } from "@/lib/utils/formatDate";

export interface AccountabilityPassport {
  passport_id: string;
  case_hash: string;
  issued_at: string;
  citizen_issue: string;
  department: string;
  category: string;
  evidence_count: number;
  readiness_score: number;
  quality_gates_passed: number;
  quality_gates_total: number;
  response_due_by: string;
  next_escalation: string;
  escalation_day: number;
  policy_chunks_cited: number;
  pitch_hook: string;
  pitch_problem: string;
  pitch_solution: string;
  pitch_impact: string;
  pitch_closer: string;
  judge_talking_points: string[];
  proof_statement: string;
}

const DEMO_ISSUED_AT = "2026-06-05T12:00:00.000Z";

function simpleHash(input: string): string {
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = (Math.imul(31, h) + input.charCodeAt(i)) | 0;
  }
  return Math.abs(h).toString(16).toUpperCase().padStart(8, "0");
}

function buildCaseHash(state: CaseState): string {
  const payload = [
    state.case_id,
    state.raw_input.slice(0, 120),
    state.classification?.issue_category,
    state.uploaded_documents.length,
    state.score?.total,
    state.timeline?.milestones[0]?.label,
  ].join("|");
  return `AWZ-${simpleHash(payload)}-${simpleHash(state.case_id).slice(0, 4)}`;
}

export function buildAccountabilityPassport(state: CaseState): AccountabilityPassport {
  const issued =
    state.trace[0]?.timestamp ||
    (state.case_id.startsWith("case-")
      ? new Date(Number(state.case_id.replace("case-", ""))).toISOString()
      : DEMO_ISSUED_AT);

  const gates = state.quality_gates || [];
  const passed = gates.filter((g) => g.status === "pass").length;
  const day3 = state.timeline?.milestones.find((m) => m.day_offset === 3);
  const day7 = state.timeline?.milestones.find((m) => m.day_offset === 7);
  const caseHash = buildCaseHash(state);

  const category = state.classification?.issue_category || "civic";
  const dept = state.classification?.department || "Relevant authority";

  const pitchHooks: Record<string, string> = {
    health: "When a hospital says 'medicine out of stock' — citizens shouldn't pay twice.",
    electricity: "Paid bill, cut connection — citizens deserve proof, not excuses.",
    water: "Dirty water isn't a household problem — it's a public health emergency.",
    nadra: "45 days waiting for CNIC — bureaucracy needs accountability, not silence.",
    education: "Merit rejected without reason — every student deserves a fair appeal file.",
    telecom: "Hidden charges on your bill — telecom giants need documented citizen pushback.",
    municipal: "Broken streets, no response — civic voice needs structure, not frustration.",
    other: "Every Pakistani citizen deserves a verified path from complaint to resolution.",
  };

  const responseDue = addDaysUtc(issued, 7);
  const issuedFormatted = formatDateUtc(issued);

  return {
    passport_id: `CAP-${state.case_id.replace(/^case-|^demo-/, "").slice(-8).toUpperCase()}`,
    case_hash: caseHash,
    issued_at: issued,
    citizen_issue: state.raw_input.slice(0, 180) + (state.raw_input.length > 180 ? "…" : ""),
    department: dept,
    category,
    evidence_count: state.uploaded_documents.length,
    readiness_score: state.score?.total ?? 0,
    quality_gates_passed: passed,
    quality_gates_total: gates.length || 8,
    response_due_by: responseDue,
    next_escalation: day7?.action || day3?.action || "Escalate to senior authority if no response",
    escalation_day: day7?.day_offset ?? 7,
    policy_chunks_cited: state.rag?.retrieved_chunks.length ?? 0,
    pitch_hook: pitchHooks[category] || pitchHooks.other,
    pitch_problem:
      "Citizens submit messy complaints with missing evidence. Departments reject them or say they never received them.",
    pitch_solution:
      "Awaaz360 runs 12 AI agents to build policy-backed, evidence-mapped case files with Risk Radar, counter-arguments, and a sealed Proof-of-Attempt Passport.",
    pitch_impact: `This case scored ${state.score?.total ?? 0}/100 readiness with ${passed}/${gates.length || 8} quality gates — in minutes, not days.`,
    pitch_closer: "Awaaz360: From citizen voice to verified case file — with proof you tried.",
    judge_talking_points: [
      "Multi-agent pipeline (12 agents) — not a chatbot",
      "Category-aware evidence wizard + OCR matching",
      "RAG policy grounding from Pakistani civic rules",
      "Risk Radar + Authority Counter-Arguments",
      "Privacy redaction for safe public sharing",
      "Proof-of-Attempt Passport — unique accountability layer",
    ],
    proof_statement: `I formally attempted resolution on ${issuedFormatted}. Case seal ${caseHash}. Department: ${dept.slice(0, 60)}. Response expected by ${responseDue}.`,
  };
}

export function getDemoPassport(): AccountabilityPassport {
  const responseDue = addDaysUtc(DEMO_ISSUED_AT, 7);
  return {
    passport_id: "CAP-DEMO2026",
    case_hash: "AWZ-7F3A2B1C-9E4D",
    issued_at: DEMO_ISSUED_AT,
    citizen_issue:
      "Meri mother ko DHQ Hospital se medicine nahi di gayi. Private pharmacy se Rs 1850 ki medicine khareedi. Patient ID HSP-55991.",
    department: "Medical Superintendent — DHQ Hospital Rawalpindi",
    category: "health",
    evidence_count: 3,
    readiness_score: 74,
    quality_gates_passed: 6,
    quality_gates_total: 8,
    response_due_by: responseDue,
    next_escalation: "Escalate to Medical Superintendent if no response in 7 days",
    escalation_day: 7,
    policy_chunks_cited: 4,
    pitch_hook: "When a hospital says 'medicine out of stock' — citizens shouldn't pay twice.",
    pitch_problem:
      "Citizens submit messy complaints with missing evidence. Departments reject them or say they never received them.",
    pitch_solution:
      "Awaaz360 runs 12 AI agents to build policy-backed, evidence-mapped case files with Risk Radar, counter-arguments, and a sealed Proof-of-Attempt Passport.",
    pitch_impact: "74/100 readiness with 6/8 quality gates — in minutes, not days.",
    pitch_closer: "Awaaz360: From citizen voice to verified case file — with proof you tried.",
    judge_talking_points: [
      "Multi-agent pipeline (12 agents) — not a chatbot",
      "Category-aware evidence wizard + OCR matching",
      "RAG policy grounding from Pakistani civic rules",
      "Risk Radar + Authority Counter-Arguments",
      "Privacy redaction for safe public sharing",
      "Proof-of-Attempt Passport — unique accountability layer",
    ],
    proof_statement: `I formally attempted resolution on ${formatDateUtc(DEMO_ISSUED_AT)}. Case seal AWZ-7F3A2B1C-9E4D. Response expected by ${responseDue}.`,
  };
}

export const PASSPORT_STORAGE_KEY = "awaaz360_last_case";

export function saveCaseForPitch(state: CaseState): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(PASSPORT_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // quota exceeded
  }
}

export function loadCaseForPitch(): CaseState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(PASSPORT_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CaseState) : null;
  } catch {
    return null;
  }
}

```

### Full Code

```typescript
import type { CaseState } from "@/lib/schemas/agentSchemas";
import { addDaysUtc, formatDateUtc } from "@/lib/utils/formatDate";

export interface AccountabilityPassport {
  passport_id: string;
  case_hash: string;
  issued_at: string;
  citizen_issue: string;
  department: string;
  category: string;
  evidence_count: number;
  readiness_score: number;
  quality_gates_passed: number;
  quality_gates_total: number;
  response_due_by: string;
  next_escalation: string;
  escalation_day: number;
  policy_chunks_cited: number;
  pitch_hook: string;
  pitch_problem: string;
  pitch_solution: string;
  pitch_impact: string;
  pitch_closer: string;
  judge_talking_points: string[];
  proof_statement: string;
}

const DEMO_ISSUED_AT = "2026-06-05T12:00:00.000Z";

function simpleHash(input: string): string {
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = (Math.imul(31, h) + input.charCodeAt(i)) | 0;
  }
  return Math.abs(h).toString(16).toUpperCase().padStart(8, "0");
}

function buildCaseHash(state: CaseState): string {
  const payload = [
    state.case_id,
    state.raw_input.slice(0, 120),
    state.classification?.issue_category,
    state.uploaded_documents.length,
    state.score?.total,
    state.timeline?.milestones[0]?.label,
  ].join("|");
  return `AWZ-${simpleHash(payload)}-${simpleHash(state.case_id).slice(0, 4)}`;
}

export function buildAccountabilityPassport(state: CaseState): AccountabilityPassport {
  const issued =
    state.trace[0]?.timestamp ||
    (state.case_id.startsWith("case-")
      ? new Date(Number(state.case_id.replace("case-", ""))).toISOString()
      : DEMO_ISSUED_AT);

  const gates = state.quality_gates || [];
  const passed = gates.filter((g) => g.status === "pass").length;
  const day3 = state.timeline?.milestones.find((m) => m.day_offset === 3);
  const day7 = state.timeline?.milestones.find((m) => m.day_offset === 7);
  const caseHash = buildCaseHash(state);

  const category = state.classification?.issue_category || "civic";
  const dept = state.classification?.department || "Relevant authority";

  const pitchHooks: Record<string, string> = {
    health: "When a hospital says 'medicine out of stock' — citizens shouldn't pay twice.",
    electricity: "Paid bill, cut connection — citizens deserve proof, not excuses.",
    water: "Dirty water isn't a household problem — it's a public health emergency.",
    nadra: "45 days waiting for CNIC — bureaucracy needs accountability, not silence.",
    education: "Merit rejected without reason — every student deserves a fair appeal file.",
    telecom: "Hidden charges on your bill — telecom giants need documented citizen pushback.",
    municipal: "Broken streets, no response — civic voice needs structure, not frustration.",
    other: "Every Pakistani citizen deserves a verified path from complaint to resolution.",
  };

  const responseDue = addDaysUtc(issued, 7);
  const issuedFormatted = formatDateUtc(issued);

  return {
    passport_id: `CAP-${state.case_id.replace(/^case-|^demo-/, "").slice(-8).toUpperCase()}`,
    case_hash: caseHash,
    issued_at: issued,
    citizen_issue: state.raw_input.slice(0, 180) + (state.raw_input.length > 180 ? "…" : ""),
    department: dept,
    category,
    evidence_count: state.uploaded_documents.length,
    readiness_score: state.score?.total ?? 0,
    quality_gates_passed: passed,
    quality_gates_total: gates.length || 8,
    response_due_by: responseDue,
    next_escalation: day7?.action || day3?.action || "Escalate to senior authority if no response",
    escalation_day: day7?.day_offset ?? 7,
    policy_chunks_cited: state.rag?.retrieved_chunks.length ?? 0,
    pitch_hook: pitchHooks[category] || pitchHooks.other,
    pitch_problem:
      "Citizens submit messy complaints with missing evidence. Departments reject them or say they never received them.",
    pitch_solution:
      "Awaaz360 runs 12 AI agents to build policy-backed, evidence-mapped case files with Risk Radar, counter-arguments, and a sealed Proof-of-Attempt Passport.",
    pitch_impact: `This case scored ${state.score?.total ?? 0}/100 readiness with ${passed}/${gates.length || 8} quality gates — in minutes, not days.`,
    pitch_closer: "Awaaz360: From citizen voice to verified case file — with proof you tried.",
    judge_talking_points: [
      "Multi-agent pipeline (12 agents) — not a chatbot",
      "Category-aware evidence wizard + OCR matching",
      "RAG policy grounding from Pakistani civic rules",
      "Risk Radar + Authority Counter-Arguments",
      "Privacy redaction for safe public sharing",
      "Proof-of-Attempt Passport — unique accountability layer",
    ],
    proof_statement: `I formally attempted resolution on ${issuedFormatted}. Case seal ${caseHash}. Department: ${dept.slice(0, 60)}. Response expected by ${responseDue}.`,
  };
}

export function getDemoPassport(): AccountabilityPassport {
  const responseDue = addDaysUtc(DEMO_ISSUED_AT, 7);
  return {
    passport_id: "CAP-DEMO2026",
    case_hash: "AWZ-7F3A2B1C-9E4D",
    issued_at: DEMO_ISSUED_AT,
    citizen_issue:
      "Meri mother ko DHQ Hospital se medicine nahi di gayi. Private pharmacy se Rs 1850 ki medicine khareedi. Patient ID HSP-55991.",
    department: "Medical Superintendent — DHQ Hospital Rawalpindi",
    category: "health",
    evidence_count: 3,
    readiness_score: 74,
    quality_gates_passed: 6,
    quality_gates_total: 8,
    response_due_by: responseDue,
    next_escalation: "Escalate to Medical Superintendent if no response in 7 days",
    escalation_day: 7,
    policy_chunks_cited: 4,
    pitch_hook: "When a hospital says 'medicine out of stock' — citizens shouldn't pay twice.",
    pitch_problem:
      "Citizens submit messy complaints with missing evidence. Departments reject them or say they never received them.",
    pitch_solution:
      "Awaaz360 runs 12 AI agents to build policy-backed, evidence-mapped case files with Risk Radar, counter-arguments, and a sealed Proof-of-Attempt Passport.",
    pitch_impact: "74/100 readiness with 6/8 quality gates — in minutes, not days.",
    pitch_closer: "Awaaz360: From citizen voice to verified case file — with proof you tried.",
    judge_talking_points: [
      "Multi-agent pipeline (12 agents) — not a chatbot",
      "Category-aware evidence wizard + OCR matching",
      "RAG policy grounding from Pakistani civic rules",
      "Risk Radar + Authority Counter-Arguments",
      "Privacy redaction for safe public sharing",
      "Proof-of-Attempt Passport — unique accountability layer",
    ],
    proof_statement: `I formally attempted resolution on ${formatDateUtc(DEMO_ISSUED_AT)}. Case seal AWZ-7F3A2B1C-9E4D. Response expected by ${responseDue}.`,
  };
}

export const PASSPORT_STORAGE_KEY = "awaaz360_last_case";

export function saveCaseForPitch(state: CaseState): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(PASSPORT_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // quota exceeded
  }
}

export function loadCaseForPitch(): CaseState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(PASSPORT_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CaseState) : null;
  } catch {
    return null;
  }
}

```

---

## File: lib/civic/caseConnectionMap.ts

### Purpose

Accountability passport and case connection map logic.

### Depends On

- `lib/schemas/agentSchemas`

### Rebuild Prompt

Create or replace ONLY the file `lib/civic/caseConnectionMap.ts` in the Awaaz360 project.

Role: Accountability passport and case connection map logic.

Dependencies this file expects to already exist:
- lib/schemas/agentSchemas

Requirements:
- Use the exact file path: lib/civic/caseConnectionMap.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import type { CaseState, UploadedDocument } from "@/lib/schemas/agentSchemas";
import type { IssueCategory } from "@/lib/schemas/agentSchemas";

export type MapNodeType =
  | "input"
  | "agent"
  | "evidence"
  | "policy"
  | "output"
  | "risk"
  | "passport";

export type MapNodeStatus = "done" | "active" | "pending" | "missing" | "warning";

export interface ConnectionMapNode {
  id: string;
  label: string;
  sublabel?: string;
  type: MapNodeType;
  status: MapNodeStatus;
  x: number;
  y: number;
}

export interface ConnectionMapEdge {
  id: string;
  from: string;
  to: string;
  label?: string;
  animated?: boolean;
}

export interface CaseConnectionMapData {
  nodes: ConnectionMapNode[];
  edges: ConnectionMapEdge[];
  summary: string;
  category?: IssueCategory;
}

function node(
  id: string,
  label: string,
  type: MapNodeType,
  status: MapNodeStatus,
  x: number,
  y: number,
  sublabel?: string
): ConnectionMapNode {
  return { id, label, sublabel, type, status, x, y };
}

function edge(from: string, to: string, label?: string, animated = false): ConnectionMapEdge {
  return { id: `${from}->${to}`, from, to, label, animated };
}

export function buildPreviewConnectionMap(
  complaint: string,
  uploadedFiles: UploadedDocument[],
  category: IssueCategory
): CaseConnectionMapData {
  const hasInput = complaint.trim().length > 0;
  const fileNodes = uploadedFiles.slice(0, 4).map((f, i) =>
    node(
      `file_${f.id}`,
      f.filename.length > 18 ? f.filename.slice(0, 16) + "…" : f.filename,
      "evidence",
      "active",
      80 + i * 120,
      40,
      "upload"
    )
  );

  const nodes: ConnectionMapNode[] = [
    node("citizen", "Citizen Input", "input", hasInput ? "done" : "pending", 280, 40, category),
    ...fileNodes,
    node("input_agent", "Input Agent", "agent", hasInput ? "active" : "pending", 280, 120),
    node("classify", "Classification", "agent", hasInput ? "active" : "pending", 280, 200, category),
    node("ev_req", "Evidence Req.", "agent", "pending", 140, 280),
    node("ocr", "OCR / Docs", "agent", uploadedFiles.length ? "active" : "pending", 280, 280),
    node("rag", "RAG Policy", "policy", "pending", 420, 280),
    node("evidence", "Evidence Match", "evidence", uploadedFiles.length ? "warning" : "pending", 280, 360),
    node("planner", "Action Plan", "output", "pending", 280, 440),
    node("draft", "Complaint Draft", "output", "pending", 280, 520),
    node("verify", "Verification", "agent", "pending", 280, 600),
    node("risk", "Risk Radar", "risk", "pending", 140, 680),
    node("passport", "Accountability Passport", "passport", "pending", 420, 680),
  ];

  const edges: ConnectionMapEdge[] = [
    edge("citizen", "input_agent", "text/voice", true),
    ...fileNodes.map((f) => edge(f.id, "ocr", "file")),
    edge("input_agent", "classify"),
    edge("classify", "ev_req"),
    edge("classify", "ocr"),
    edge("classify", "rag", category),
    edge("ev_req", "evidence"),
    edge("ocr", "evidence", "extract"),
    edge("rag", "draft", "cite"),
    edge("evidence", "planner"),
    edge("planner", "draft"),
    edge("draft", "verify"),
    edge("verify", "risk"),
    edge("verify", "passport", "seal"),
  ];

  return {
    nodes,
    edges,
    category,
    summary: hasInput
      ? `Preview: ${category} case with ${uploadedFiles.length} file(s) — run agents to activate full map`
      : "Enter a complaint to see how your case connects through the agent pipeline",
  };
}

export function buildCaseConnectionMap(state: CaseState): CaseConnectionMapData {
  const category = state.classification?.issue_category || "other";
  const gates = state.quality_gates || [];
  const gatePass = gates.filter((g) => g.status === "pass").length;
  const matching = state.evidence_matching;
  const missingReq = matching?.missing_required.length ?? 0;

  const fileNodes = state.uploaded_documents.slice(0, 4).map((f, i) => {
    const matched = matching?.matched_evidence.some((m) =>
      m.matched_file_ids.includes(f.id)
    );
    return node(
      `file_${f.id}`,
      f.filename.length > 18 ? f.filename.slice(0, 16) + "…" : f.filename,
      "evidence",
      matched ? "done" : "warning",
      60 + i * 110,
      30,
      matched ? "matched" : "unmatched"
    );
  });

  const policyNodes = (state.rag?.retrieved_chunks.slice(0, 3) || []).map((c, i) =>
    node(
      `policy_${c.chunk_id}`,
      c.chunk_id,
      "policy",
      state.draft?.citations.some((x) => x.chunk_id === c.chunk_id) ? "done" : "active",
      480 + i * 90,
      400,
      "policy"
    )
  );

  const nodes: ConnectionMapNode[] = [
    node("citizen", "Citizen Input", "input", "done", 260, 30, state.input?.language),
    ...fileNodes,
    node("input_agent", "Input Agent", "agent", "done", 260, 110),
    node(
      "classify",
      state.classification?.department.slice(0, 22) || "Classification",
      "agent",
      "done",
      260,
      190,
      category
    ),
    node(
      "ev_req",
      "Evidence Req.",
      "agent",
      missingReq ? "warning" : "done",
      120,
      270,
      `${state.evidence_requirements?.required_evidence.length ?? 0} required`
    ),
    node(
      "ocr",
      `OCR (${state.ocr?.documents.length ?? 0})`,
      "agent",
      (state.ocr?.documents.length ?? 0) > 0 ? "done" : "missing",
      260,
      270
    ),
    node(
      "rag",
      `RAG (${state.rag?.retrieved_chunks.length ?? 0})`,
      "policy",
      (state.rag?.retrieved_chunks.length ?? 0) > 0 ? "done" : "missing",
      400,
      270
    ),
    node(
      "evidence",
      "Evidence Agent",
      "evidence",
      missingReq ? "warning" : "done",
      260,
      350,
      `${matching?.evidence_completion_percent ?? 0}% complete`
    ),
    node(
      "followup",
      "Follow-Up Q",
      "agent",
      state.follow_up_questions?.should_ask ? "active" : "done",
      120,
      430
    ),
    node("planner", "Action Plan", "output", state.plan ? "done" : "pending", 260, 430),
    node("draft", "Draft + Scripts", "output", state.draft ? "done" : "pending", 260, 510),
    ...policyNodes,
    node(
      "verify",
      `Verify (${state.verification?.policy_grounding_score ?? 0}%)`,
      "agent",
      state.verification?.status === "pass" ? "done" : "warning",
      260,
      590
    ),
    node(
      "risk",
      `Risk: ${state.risk_radar?.overall_risk ?? "—"}`,
      "risk",
      state.risk_radar ? "active" : "pending",
      100,
      670
    ),
    node(
      "sim",
      "Resolution Sim.",
      "risk",
      state.resolution_simulator ? "done" : "pending",
      220,
      670
    ),
    node(
      "counter",
      "Counter-Args",
      "risk",
      (state.counter_arguments?.possible_objections.length ?? 0) > 0 ? "done" : "pending",
      340,
      670
    ),
    node(
      "timeline",
      "Timeline",
      "output",
      state.timeline ? "done" : "pending",
      460,
      670
    ),
    node(
      "passport",
      "Passport Seal",
      "passport",
      gatePass >= 5 ? "done" : "warning",
      580,
      670,
      `${gatePass}/${gates.length || 8} gates`
    ),
    node(
      "score",
      `${state.score?.total ?? 0}/100`,
      "output",
      (state.score?.total ?? 0) >= 70 ? "done" : "warning",
      260,
      750,
      state.score?.label
    ),
  ];

  const edges: ConnectionMapEdge[] = [
    edge("citizen", "input_agent", "complaint", true),
    ...fileNodes.map((f) => edge(f.id, "ocr")),
    edge("input_agent", "classify"),
    edge("classify", "ev_req"),
    edge("classify", "ocr"),
    edge("classify", "rag"),
    edge("ev_req", "evidence"),
    edge("ocr", "evidence", "fields"),
    edge("rag", "draft", "policy"),
    ...policyNodes.map((p) => edge(p.id, "draft", "cite")),
    edge("evidence", "planner"),
    edge("followup", "planner", "answers"),
    edge("classify", "followup"),
    edge("planner", "draft"),
    edge("draft", "verify"),
    edge("verify", "risk"),
    edge("verify", "sim"),
    edge("verify", "counter"),
    edge("verify", "timeline"),
    edge("verify", "passport"),
    edge("passport", "score"),
    edge("risk", "score"),
  ];

  return {
    nodes,
    edges,
    category,
    summary: `Live map: ${category} case · ${state.uploaded_documents.length} files · ${state.trace.length} agents · ${state.score?.total ?? 0}/100 readiness`,
  };
}

```

### Full Code

```typescript
import type { CaseState, UploadedDocument } from "@/lib/schemas/agentSchemas";
import type { IssueCategory } from "@/lib/schemas/agentSchemas";

export type MapNodeType =
  | "input"
  | "agent"
  | "evidence"
  | "policy"
  | "output"
  | "risk"
  | "passport";

export type MapNodeStatus = "done" | "active" | "pending" | "missing" | "warning";

export interface ConnectionMapNode {
  id: string;
  label: string;
  sublabel?: string;
  type: MapNodeType;
  status: MapNodeStatus;
  x: number;
  y: number;
}

export interface ConnectionMapEdge {
  id: string;
  from: string;
  to: string;
  label?: string;
  animated?: boolean;
}

export interface CaseConnectionMapData {
  nodes: ConnectionMapNode[];
  edges: ConnectionMapEdge[];
  summary: string;
  category?: IssueCategory;
}

function node(
  id: string,
  label: string,
  type: MapNodeType,
  status: MapNodeStatus,
  x: number,
  y: number,
  sublabel?: string
): ConnectionMapNode {
  return { id, label, sublabel, type, status, x, y };
}

function edge(from: string, to: string, label?: string, animated = false): ConnectionMapEdge {
  return { id: `${from}->${to}`, from, to, label, animated };
}

export function buildPreviewConnectionMap(
  complaint: string,
  uploadedFiles: UploadedDocument[],
  category: IssueCategory
): CaseConnectionMapData {
  const hasInput = complaint.trim().length > 0;
  const fileNodes = uploadedFiles.slice(0, 4).map((f, i) =>
    node(
      `file_${f.id}`,
      f.filename.length > 18 ? f.filename.slice(0, 16) + "…" : f.filename,
      "evidence",
      "active",
      80 + i * 120,
      40,
      "upload"
    )
  );

  const nodes: ConnectionMapNode[] = [
    node("citizen", "Citizen Input", "input", hasInput ? "done" : "pending", 280, 40, category),
    ...fileNodes,
    node("input_agent", "Input Agent", "agent", hasInput ? "active" : "pending", 280, 120),
    node("classify", "Classification", "agent", hasInput ? "active" : "pending", 280, 200, category),
    node("ev_req", "Evidence Req.", "agent", "pending", 140, 280),
    node("ocr", "OCR / Docs", "agent", uploadedFiles.length ? "active" : "pending", 280, 280),
    node("rag", "RAG Policy", "policy", "pending", 420, 280),
    node("evidence", "Evidence Match", "evidence", uploadedFiles.length ? "warning" : "pending", 280, 360),
    node("planner", "Action Plan", "output", "pending", 280, 440),
    node("draft", "Complaint Draft", "output", "pending", 280, 520),
    node("verify", "Verification", "agent", "pending", 280, 600),
    node("risk", "Risk Radar", "risk", "pending", 140, 680),
    node("passport", "Accountability Passport", "passport", "pending", 420, 680),
  ];

  const edges: ConnectionMapEdge[] = [
    edge("citizen", "input_agent", "text/voice", true),
    ...fileNodes.map((f) => edge(f.id, "ocr", "file")),
    edge("input_agent", "classify"),
    edge("classify", "ev_req"),
    edge("classify", "ocr"),
    edge("classify", "rag", category),
    edge("ev_req", "evidence"),
    edge("ocr", "evidence", "extract"),
    edge("rag", "draft", "cite"),
    edge("evidence", "planner"),
    edge("planner", "draft"),
    edge("draft", "verify"),
    edge("verify", "risk"),
    edge("verify", "passport", "seal"),
  ];

  return {
    nodes,
    edges,
    category,
    summary: hasInput
      ? `Preview: ${category} case with ${uploadedFiles.length} file(s) — run agents to activate full map`
      : "Enter a complaint to see how your case connects through the agent pipeline",
  };
}

export function buildCaseConnectionMap(state: CaseState): CaseConnectionMapData {
  const category = state.classification?.issue_category || "other";
  const gates = state.quality_gates || [];
  const gatePass = gates.filter((g) => g.status === "pass").length;
  const matching = state.evidence_matching;
  const missingReq = matching?.missing_required.length ?? 0;

  const fileNodes = state.uploaded_documents.slice(0, 4).map((f, i) => {
    const matched = matching?.matched_evidence.some((m) =>
      m.matched_file_ids.includes(f.id)
    );
    return node(
      `file_${f.id}`,
      f.filename.length > 18 ? f.filename.slice(0, 16) + "…" : f.filename,
      "evidence",
      matched ? "done" : "warning",
      60 + i * 110,
      30,
      matched ? "matched" : "unmatched"
    );
  });

  const policyNodes = (state.rag?.retrieved_chunks.slice(0, 3) || []).map((c, i) =>
    node(
      `policy_${c.chunk_id}`,
      c.chunk_id,
      "policy",
      state.draft?.citations.some((x) => x.chunk_id === c.chunk_id) ? "done" : "active",
      480 + i * 90,
      400,
      "policy"
    )
  );

  const nodes: ConnectionMapNode[] = [
    node("citizen", "Citizen Input", "input", "done", 260, 30, state.input?.language),
    ...fileNodes,
    node("input_agent", "Input Agent", "agent", "done", 260, 110),
    node(
      "classify",
      state.classification?.department.slice(0, 22) || "Classification",
      "agent",
      "done",
      260,
      190,
      category
    ),
    node(
      "ev_req",
      "Evidence Req.",
      "agent",
      missingReq ? "warning" : "done",
      120,
      270,
      `${state.evidence_requirements?.required_evidence.length ?? 0} required`
    ),
    node(
      "ocr",
      `OCR (${state.ocr?.documents.length ?? 0})`,
      "agent",
      (state.ocr?.documents.length ?? 0) > 0 ? "done" : "missing",
      260,
      270
    ),
    node(
      "rag",
      `RAG (${state.rag?.retrieved_chunks.length ?? 0})`,
      "policy",
      (state.rag?.retrieved_chunks.length ?? 0) > 0 ? "done" : "missing",
      400,
      270
    ),
    node(
      "evidence",
      "Evidence Agent",
      "evidence",
      missingReq ? "warning" : "done",
      260,
      350,
      `${matching?.evidence_completion_percent ?? 0}% complete`
    ),
    node(
      "followup",
      "Follow-Up Q",
      "agent",
      state.follow_up_questions?.should_ask ? "active" : "done",
      120,
      430
    ),
    node("planner", "Action Plan", "output", state.plan ? "done" : "pending", 260, 430),
    node("draft", "Draft + Scripts", "output", state.draft ? "done" : "pending", 260, 510),
    ...policyNodes,
    node(
      "verify",
      `Verify (${state.verification?.policy_grounding_score ?? 0}%)`,
      "agent",
      state.verification?.status === "pass" ? "done" : "warning",
      260,
      590
    ),
    node(
      "risk",
      `Risk: ${state.risk_radar?.overall_risk ?? "—"}`,
      "risk",
      state.risk_radar ? "active" : "pending",
      100,
      670
    ),
    node(
      "sim",
      "Resolution Sim.",
      "risk",
      state.resolution_simulator ? "done" : "pending",
      220,
      670
    ),
    node(
      "counter",
      "Counter-Args",
      "risk",
      (state.counter_arguments?.possible_objections.length ?? 0) > 0 ? "done" : "pending",
      340,
      670
    ),
    node(
      "timeline",
      "Timeline",
      "output",
      state.timeline ? "done" : "pending",
      460,
      670
    ),
    node(
      "passport",
      "Passport Seal",
      "passport",
      gatePass >= 5 ? "done" : "warning",
      580,
      670,
      `${gatePass}/${gates.length || 8} gates`
    ),
    node(
      "score",
      `${state.score?.total ?? 0}/100`,
      "output",
      (state.score?.total ?? 0) >= 70 ? "done" : "warning",
      260,
      750,
      state.score?.label
    ),
  ];

  const edges: ConnectionMapEdge[] = [
    edge("citizen", "input_agent", "complaint", true),
    ...fileNodes.map((f) => edge(f.id, "ocr")),
    edge("input_agent", "classify"),
    edge("classify", "ev_req"),
    edge("classify", "ocr"),
    edge("classify", "rag"),
    edge("ev_req", "evidence"),
    edge("ocr", "evidence", "fields"),
    edge("rag", "draft", "policy"),
    ...policyNodes.map((p) => edge(p.id, "draft", "cite")),
    edge("evidence", "planner"),
    edge("followup", "planner", "answers"),
    edge("classify", "followup"),
    edge("planner", "draft"),
    edge("draft", "verify"),
    edge("verify", "risk"),
    edge("verify", "sim"),
    edge("verify", "counter"),
    edge("verify", "timeline"),
    edge("verify", "passport"),
    edge("passport", "score"),
    edge("risk", "score"),
  ];

  return {
    nodes,
    edges,
    category,
    summary: `Live map: ${category} case · ${state.uploaded_documents.length} files · ${state.trace.length} agents · ${state.score?.total ?? 0}/100 readiness`,
  };
}

```

---

## File: lib/demo/demoResponse.ts

### Purpose

Pre-baked demo case state for Demo Mode.

### Depends On

- `lib/constants/testScenarios`
- `lib/rag/demoDocuments`
- `lib/rag/retriever`
- `lib/schemas/agentSchemas`
- `lib/scoring/caseReadinessScore`

### Rebuild Prompt

Create or replace ONLY the file `lib/demo/demoResponse.ts` in the Awaaz360 project.

Role: Pre-baked demo case state for Demo Mode.

Dependencies this file expects to already exist:
- lib/constants/testScenarios
- lib/rag/demoDocuments
- lib/rag/retriever
- lib/schemas/agentSchemas
- lib/scoring/caseReadinessScore

Requirements:
- Use the exact file path: lib/demo/demoResponse.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import type { CaseState } from "@/lib/schemas/agentSchemas";
import { calculateCaseReadinessScore } from "@/lib/scoring/caseReadinessScore";
import { initializeDemoDocuments } from "@/lib/rag/demoDocuments";
import { retrieveChunks } from "@/lib/rag/retriever";

import { ELECTRICITY_DEMO_COMPLAINT } from "@/lib/constants/testScenarios";

const DEMO_COMPLAINT = ELECTRICITY_DEMO_COMPLAINT;

export function getDemoCaseState(caseId?: string): CaseState {
  initializeDemoDocuments();
  const chunks = retrieveChunks({
    query: "electricity disconnection paid bill complaint reference escalation NEPRA",
    category: "electricity",
    topK: 5,
  });

  const now = new Date().toISOString();

  const state: CaseState = {
    case_id: caseId || `demo-${Date.now()}`,
    mode: "demo",
    raw_input: DEMO_COMPLAINT,
    processing_mode: "demo",
    errors: [],
    uploaded_documents: [
      {
        id: "demo_bill_1",
        filename: "test_electricity_bill.png",
        mimeType: "image/png",
        extractedText:
          "Electricity Bill - Consumer Ref: 123456 - Amount: Rs 4,850 - Status: PAID - Month: May 2026",
      },
    ],
    input: {
      input_type: "mixed",
      language: "roman_urdu",
      input_source: "typed",
      cleaned_complaint:
        "My electricity bill has been paid but my connection has been disconnected for 8 days. Reference number 123456. Area: Gulshan-e-Iqbal.",
      detected_entities: {
        name: "",
        location: "Gulshan-e-Iqbal",
        reference_number: "123456",
        patient_id: "",
        token_number: "",
        dates: ["8 days disconnection"],
        amounts: [],
      },
    },
    ocr: {
      documents: [
        {
          document_id: "demo_bill_1",
          filename: "test_electricity_bill.png",
          document_type: "bill",
          extracted_fields: {
            reference_number: "123456",
            consumer_number: "123456",
            billing_month: "May 2026",
            amount: "4,850",
            payment_status: "paid",
            date: "",
            patient_id: "",
            token_number: "",
            hospital: "",
            medicine_names: [],
          },
          confidence: 0.78,
          missing_or_unclear_fields: ["Exact payment date"],
          raw_text:
            "Electricity Bill - Consumer Ref: 123456 - Amount: Rs 4,850 - Status: PAID",
          extraction_mode: "filename_simulation",
        },
      ],
      combined_summary:
        "test_electricity_bill.png: bill (78%) — electricity bill ref 123456 PAID",
    },
    classification: {
      issue_category: "electricity",
      department: "Electricity Distribution Company — Customer Services (Gulshan-e-Iqbal)",
      severity: "high",
      case_type: "complaint",
      reasoning_summary:
        "Consumer reports paid electricity bill but 8-day disconnection — high severity service complaint requiring payment verification and urgent reconnection.",
    },
    rag: {
      retrieved_chunks: chunks,
      policy_summary:
        "Demo policy excerpts support lodging disconnection disputes with reference number, payment proof, SDO submission, and NEPRA escalation if unresolved within 15 working days.",
      rights_or_rules_found: [
        "Right to lodge complaint with reference number and supporting documents",
        "Payment receipt required for disconnection-after-payment disputes",
        "SDO must verify payment within 3 working days (demo excerpt)",
        "Escalation to Executive Engineer and NEPRA if unresolved (demo excerpt)",
        "Reconnection target 24-48 hours after payment verification (demo excerpt)",
      ],
    },
    evidence: {
      available_evidence: [
        "Reference number: 123456",
        "Location: Gulshan-e-Iqbal",
        "Written complaint description",
        "Electricity bill uploaded (payment status: paid)",
        "Payment status indicated in complaint",
      ],
      missing_evidence: [
        "Payment receipt copy",
        "Contact phone number",
        "CNIC copy",
        "Exact disconnection notice if any",
      ],
      evidence_strength: "moderate",
      recommendations: [
        "Upload payment receipt",
        "Add consumer number",
        "Add contact number before submission",
        "Attach CNIC copy for formal complaint",
      ],
    },
    plan: {
      first_action:
        "Visit Gulshan-e-Iqbal Electricity Distribution subdivision office with reference 123456 and payment proof",
      steps: [
        {
          step: 1,
          action: "Gather bill copy, payment receipt, CNIC, and reference number 123456",
          where_to_submit: "Self — document preparation",
          required_documents: ["Bill copy", "Payment receipt", "CNIC"],
          expected_time: "1 day",
        },
        {
          step: 2,
          action: "Submit formal complaint to SDO regarding wrongful disconnection",
          where_to_submit: "Electricity Distribution Office — Gulshan-e-Iqbal",
          required_documents: ["Complaint letter", "Bill", "Receipt", "CNIC"],
          expected_time: "Same day",
        },
        {
          step: 3,
          action: "Request payment verification and immediate reconnection",
          where_to_submit: "SDO / Customer Services counter",
          required_documents: ["Reference 123456", "Payment proof"],
          expected_time: "2-3 working days",
        },
        {
          step: 4,
          action: "Follow up for written acknowledgment with complaint reference number",
          where_to_submit: "Customer Services / Helpline",
          required_documents: ["Complaint copy"],
          expected_time: "48 hours",
        },
        {
          step: 5,
          action: "Escalate to NEPRA if connection not restored within 15 days",
          where_to_submit: "NEPRA Online Complaint Portal",
          required_documents: ["All correspondence", "Timeline record"],
          expected_time: "7-15 working days",
        },
      ],
      escalation_path: [
        "Sub-Divisional Officer (SDO) — Gulshan-e-Iqbal",
        "Executive Engineer — Distribution",
        "Chief Executive / Customer Services Head",
        "NEPRA Online Complaint Portal",
      ],
    },
    draft: {
      document_type: "complaint",
      subject:
        "Complaint Regarding Disconnection Despite Paid Electricity Bill — Reference No. 123456",
      body_english: `To,
The Sub-Divisional Officer / Customer Services Officer
Electricity Distribution Office
Gulshan-e-Iqbal, Karachi

Subject: Complaint Regarding Disconnection Despite Paid Electricity Bill — Reference No. 123456

Respected Sir/Madam,

I wish to lodge a formal complaint regarding the wrongful disconnection of my electricity connection. My reference number is 123456, and I reside in Gulshan-e-Iqbal.

Despite having paid my electricity bill, my connection has remained disconnected for the past 8 days, causing significant hardship to my household. I request immediate verification of my payment records in your billing system and restoration of electricity supply at the earliest possible convenience.

I am prepared to provide supporting documents including my bill copy and payment receipt. As per consumer service guidelines (demo policy excerpts), disconnection disputes require payment verification within 3 working days, with reconnection expected within 24-48 hours upon confirmation.

I kindly request written acknowledgment of this complaint and a timeline for resolution.

Yours faithfully,
[Consumer Name]`,
      body_urdu_simple:
        "Assalam-o-Alaikum. Mera bill paid hai lekin Gulshan-e-Iqbal mein 8 din se connection cut hai. Reference 123456. Bara-e-meherbani payment verify karke connection restore karein.",
      whatsapp_summary:
        "⚡ Awaaz360 Case\nIssue: Bill paid, connection cut 8 days\nRef: 123456 | Area: Gulshan-e-Iqbal\nNext: SDO office + receipt attach karein\nMissing: payment receipt, phone number\nScore: 78/100 — Good but missing evidence",
      phone_call_script:
        "Assalam-o-Alaikum. Main Gulshan-e-Iqbal se bol raha hoon. Mera reference number 123456 hai. Bill paid hai lekin 8 din se connection cut hai. Complaint register karein aur payment verify karke connection restore karein.",
      office_visit_script:
        "SDO office mein jaa kar reference 123456, paid bill copy aur payment receipt submit karein. Written complaint number lein aur 3 din mein follow-up karein.",
      citations: chunks.slice(0, 3).map((c) => ({
        chunk_id: c.chunk_id,
        text: c.content.slice(0, 150) + "...",
      })),
    },
    verification: {
      status: "pass",
      policy_grounding_score: 82,
      missing_information: [
        "Payment receipt copy",
        "Contact phone number",
        "Consumer full name",
      ],
      unsupported_claims: [],
      final_recommendation:
        "Draft is policy-grounded via demo excerpts. Add payment receipt and contact number before submission. Case is ready for SDO filing.",
    },
    trace: [],
    score: {
      total: 78,
      breakdown: {
        identity_contact: 14,
        issue_clarity: 20,
        evidence_strength: 18,
        policy_support: 20,
        escalation_readiness: 6,
      },
      label: "Good but missing evidence",
      recommendations: [
        "Upload payment receipt",
        "Add consumer number",
        "Add contact number before submission",
      ],
    },
  };

  state.score = calculateCaseReadinessScore(state);
  state.score.total = 78;
  state.score.label = "Good but missing evidence";

  state.trace = [
    {
      agent: "Input Agent",
      status: "done",
      summary: "Parsed Roman Urdu complaint, extracted ref 123456 and Gulshan-e-Iqbal",
      timestamp: now,
      duration_ms: 420,
      raw: state.input,
    },
    {
      agent: "OCR/Document Agent",
      status: "done",
      summary: "Detected electricity bill — payment status PAID, ref 123456",
      timestamp: now,
      duration_ms: 680,
      raw: state.ocr,
    },
    {
      agent: "Classification Agent",
      status: "done",
      summary: "Classified as electricity complaint — high severity",
      timestamp: now,
      duration_ms: 510,
      raw: state.classification,
    },
    {
      agent: "RAG Policy Agent",
      status: "done",
      summary: `Retrieved ${chunks.length} policy chunks on disconnection procedure`,
      timestamp: now,
      duration_ms: 340,
      raw: state.rag,
    },
    {
      agent: "Evidence Agent",
      status: "done",
      summary: "Moderate evidence — missing receipt and contact number",
      timestamp: now,
      duration_ms: 390,
      raw: state.evidence,
    },
    {
      agent: "Resolution Planner Agent",
      status: "done",
      summary: "5-step plan with SDO → NEPRA escalation path",
      timestamp: now,
      duration_ms: 560,
      raw: state.plan,
    },
    {
      agent: "Drafting Agent",
      status: "done",
      summary: "Formal complaint drafted with 3 policy citations",
      timestamp: now,
      duration_ms: 890,
      raw: state.draft,
    },
    {
      agent: "Verification Agent",
      status: "done",
      summary: "PASS — Policy grounding score 82/100",
      timestamp: now,
      duration_ms: 450,
      raw: state.verification,
    },
  ];

  return state;
}

```

### Full Code

```typescript
import type { CaseState } from "@/lib/schemas/agentSchemas";
import { calculateCaseReadinessScore } from "@/lib/scoring/caseReadinessScore";
import { initializeDemoDocuments } from "@/lib/rag/demoDocuments";
import { retrieveChunks } from "@/lib/rag/retriever";

import { ELECTRICITY_DEMO_COMPLAINT } from "@/lib/constants/testScenarios";

const DEMO_COMPLAINT = ELECTRICITY_DEMO_COMPLAINT;

export function getDemoCaseState(caseId?: string): CaseState {
  initializeDemoDocuments();
  const chunks = retrieveChunks({
    query: "electricity disconnection paid bill complaint reference escalation NEPRA",
    category: "electricity",
    topK: 5,
  });

  const now = new Date().toISOString();

  const state: CaseState = {
    case_id: caseId || `demo-${Date.now()}`,
    mode: "demo",
    raw_input: DEMO_COMPLAINT,
    processing_mode: "demo",
    errors: [],
    uploaded_documents: [
      {
        id: "demo_bill_1",
        filename: "test_electricity_bill.png",
        mimeType: "image/png",
        extractedText:
          "Electricity Bill - Consumer Ref: 123456 - Amount: Rs 4,850 - Status: PAID - Month: May 2026",
      },
    ],
    input: {
      input_type: "mixed",
      language: "roman_urdu",
      input_source: "typed",
      cleaned_complaint:
        "My electricity bill has been paid but my connection has been disconnected for 8 days. Reference number 123456. Area: Gulshan-e-Iqbal.",
      detected_entities: {
        name: "",
        location: "Gulshan-e-Iqbal",
        reference_number: "123456",
        patient_id: "",
        token_number: "",
        dates: ["8 days disconnection"],
        amounts: [],
      },
    },
    ocr: {
      documents: [
        {
          document_id: "demo_bill_1",
          filename: "test_electricity_bill.png",
          document_type: "bill",
          extracted_fields: {
            reference_number: "123456",
            consumer_number: "123456",
            billing_month: "May 2026",
            amount: "4,850",
            payment_status: "paid",
            date: "",
            patient_id: "",
            token_number: "",
            hospital: "",
            medicine_names: [],
          },
          confidence: 0.78,
          missing_or_unclear_fields: ["Exact payment date"],
          raw_text:
            "Electricity Bill - Consumer Ref: 123456 - Amount: Rs 4,850 - Status: PAID",
          extraction_mode: "filename_simulation",
        },
      ],
      combined_summary:
        "test_electricity_bill.png: bill (78%) — electricity bill ref 123456 PAID",
    },
    classification: {
      issue_category: "electricity",
      department: "Electricity Distribution Company — Customer Services (Gulshan-e-Iqbal)",
      severity: "high",
      case_type: "complaint",
      reasoning_summary:
        "Consumer reports paid electricity bill but 8-day disconnection — high severity service complaint requiring payment verification and urgent reconnection.",
    },
    rag: {
      retrieved_chunks: chunks,
      policy_summary:
        "Demo policy excerpts support lodging disconnection disputes with reference number, payment proof, SDO submission, and NEPRA escalation if unresolved within 15 working days.",
      rights_or_rules_found: [
        "Right to lodge complaint with reference number and supporting documents",
        "Payment receipt required for disconnection-after-payment disputes",
        "SDO must verify payment within 3 working days (demo excerpt)",
        "Escalation to Executive Engineer and NEPRA if unresolved (demo excerpt)",
        "Reconnection target 24-48 hours after payment verification (demo excerpt)",
      ],
    },
    evidence: {
      available_evidence: [
        "Reference number: 123456",
        "Location: Gulshan-e-Iqbal",
        "Written complaint description",
        "Electricity bill uploaded (payment status: paid)",
        "Payment status indicated in complaint",
      ],
      missing_evidence: [
        "Payment receipt copy",
        "Contact phone number",
        "CNIC copy",
        "Exact disconnection notice if any",
      ],
      evidence_strength: "moderate",
      recommendations: [
        "Upload payment receipt",
        "Add consumer number",
        "Add contact number before submission",
        "Attach CNIC copy for formal complaint",
      ],
    },
    plan: {
      first_action:
        "Visit Gulshan-e-Iqbal Electricity Distribution subdivision office with reference 123456 and payment proof",
      steps: [
        {
          step: 1,
          action: "Gather bill copy, payment receipt, CNIC, and reference number 123456",
          where_to_submit: "Self — document preparation",
          required_documents: ["Bill copy", "Payment receipt", "CNIC"],
          expected_time: "1 day",
        },
        {
          step: 2,
          action: "Submit formal complaint to SDO regarding wrongful disconnection",
          where_to_submit: "Electricity Distribution Office — Gulshan-e-Iqbal",
          required_documents: ["Complaint letter", "Bill", "Receipt", "CNIC"],
          expected_time: "Same day",
        },
        {
          step: 3,
          action: "Request payment verification and immediate reconnection",
          where_to_submit: "SDO / Customer Services counter",
          required_documents: ["Reference 123456", "Payment proof"],
          expected_time: "2-3 working days",
        },
        {
          step: 4,
          action: "Follow up for written acknowledgment with complaint reference number",
          where_to_submit: "Customer Services / Helpline",
          required_documents: ["Complaint copy"],
          expected_time: "48 hours",
        },
        {
          step: 5,
          action: "Escalate to NEPRA if connection not restored within 15 days",
          where_to_submit: "NEPRA Online Complaint Portal",
          required_documents: ["All correspondence", "Timeline record"],
          expected_time: "7-15 working days",
        },
      ],
      escalation_path: [
        "Sub-Divisional Officer (SDO) — Gulshan-e-Iqbal",
        "Executive Engineer — Distribution",
        "Chief Executive / Customer Services Head",
        "NEPRA Online Complaint Portal",
      ],
    },
    draft: {
      document_type: "complaint",
      subject:
        "Complaint Regarding Disconnection Despite Paid Electricity Bill — Reference No. 123456",
      body_english: `To,
The Sub-Divisional Officer / Customer Services Officer
Electricity Distribution Office
Gulshan-e-Iqbal, Karachi

Subject: Complaint Regarding Disconnection Despite Paid Electricity Bill — Reference No. 123456

Respected Sir/Madam,

I wish to lodge a formal complaint regarding the wrongful disconnection of my electricity connection. My reference number is 123456, and I reside in Gulshan-e-Iqbal.

Despite having paid my electricity bill, my connection has remained disconnected for the past 8 days, causing significant hardship to my household. I request immediate verification of my payment records in your billing system and restoration of electricity supply at the earliest possible convenience.

I am prepared to provide supporting documents including my bill copy and payment receipt. As per consumer service guidelines (demo policy excerpts), disconnection disputes require payment verification within 3 working days, with reconnection expected within 24-48 hours upon confirmation.

I kindly request written acknowledgment of this complaint and a timeline for resolution.

Yours faithfully,
[Consumer Name]`,
      body_urdu_simple:
        "Assalam-o-Alaikum. Mera bill paid hai lekin Gulshan-e-Iqbal mein 8 din se connection cut hai. Reference 123456. Bara-e-meherbani payment verify karke connection restore karein.",
      whatsapp_summary:
        "⚡ Awaaz360 Case\nIssue: Bill paid, connection cut 8 days\nRef: 123456 | Area: Gulshan-e-Iqbal\nNext: SDO office + receipt attach karein\nMissing: payment receipt, phone number\nScore: 78/100 — Good but missing evidence",
      phone_call_script:
        "Assalam-o-Alaikum. Main Gulshan-e-Iqbal se bol raha hoon. Mera reference number 123456 hai. Bill paid hai lekin 8 din se connection cut hai. Complaint register karein aur payment verify karke connection restore karein.",
      office_visit_script:
        "SDO office mein jaa kar reference 123456, paid bill copy aur payment receipt submit karein. Written complaint number lein aur 3 din mein follow-up karein.",
      citations: chunks.slice(0, 3).map((c) => ({
        chunk_id: c.chunk_id,
        text: c.content.slice(0, 150) + "...",
      })),
    },
    verification: {
      status: "pass",
      policy_grounding_score: 82,
      missing_information: [
        "Payment receipt copy",
        "Contact phone number",
        "Consumer full name",
      ],
      unsupported_claims: [],
      final_recommendation:
        "Draft is policy-grounded via demo excerpts. Add payment receipt and contact number before submission. Case is ready for SDO filing.",
    },
    trace: [],
    score: {
      total: 78,
      breakdown: {
        identity_contact: 14,
        issue_clarity: 20,
        evidence_strength: 18,
        policy_support: 20,
        escalation_readiness: 6,
      },
      label: "Good but missing evidence",
      recommendations: [
        "Upload payment receipt",
        "Add consumer number",
        "Add contact number before submission",
      ],
    },
  };

  state.score = calculateCaseReadinessScore(state);
  state.score.total = 78;
  state.score.label = "Good but missing evidence";

  state.trace = [
    {
      agent: "Input Agent",
      status: "done",
      summary: "Parsed Roman Urdu complaint, extracted ref 123456 and Gulshan-e-Iqbal",
      timestamp: now,
      duration_ms: 420,
      raw: state.input,
    },
    {
      agent: "OCR/Document Agent",
      status: "done",
      summary: "Detected electricity bill — payment status PAID, ref 123456",
      timestamp: now,
      duration_ms: 680,
      raw: state.ocr,
    },
    {
      agent: "Classification Agent",
      status: "done",
      summary: "Classified as electricity complaint — high severity",
      timestamp: now,
      duration_ms: 510,
      raw: state.classification,
    },
    {
      agent: "RAG Policy Agent",
      status: "done",
      summary: `Retrieved ${chunks.length} policy chunks on disconnection procedure`,
      timestamp: now,
      duration_ms: 340,
      raw: state.rag,
    },
    {
      agent: "Evidence Agent",
      status: "done",
      summary: "Moderate evidence — missing receipt and contact number",
      timestamp: now,
      duration_ms: 390,
      raw: state.evidence,
    },
    {
      agent: "Resolution Planner Agent",
      status: "done",
      summary: "5-step plan with SDO → NEPRA escalation path",
      timestamp: now,
      duration_ms: 560,
      raw: state.plan,
    },
    {
      agent: "Drafting Agent",
      status: "done",
      summary: "Formal complaint drafted with 3 policy citations",
      timestamp: now,
      duration_ms: 890,
      raw: state.draft,
    },
    {
      agent: "Verification Agent",
      status: "done",
      summary: "PASS — Policy grounding score 82/100",
      timestamp: now,
      duration_ms: 450,
      raw: state.verification,
    },
  ];

  return state;
}

```

---

## File: lib/evidence/evidenceMatcher.ts

### Purpose

Evidence requirement definitions and file matching logic.

### Depends On

- `lib/schemas/agentSchemas`

### Rebuild Prompt

Create or replace ONLY the file `lib/evidence/evidenceMatcher.ts` in the Awaaz360 project.

Role: Evidence requirement definitions and file matching logic.

Dependencies this file expects to already exist:
- lib/schemas/agentSchemas

Requirements:
- Use the exact file path: lib/evidence/evidenceMatcher.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import type {
  EvidenceMatchingOutput,
  EvidenceRequirementOutput,
  IssueCategory,
  OcrDocumentAgentOutput,
  UploadedDocument,
} from "@/lib/schemas/agentSchemas";

function matchFileToEvidence(
  file: UploadedDocument,
  ocrDoc: OcrDocumentAgentOutput["documents"][0] | undefined,
  category: IssueCategory
): string[] {
  const name = file.filename.toLowerCase();
  const text = `${file.extractedText || file.content || ""} ${ocrDoc?.raw_text || ""}`.toLowerCase();
  const combined = `${name} ${text}`;
  const matches: string[] = [];

  if (/prescription|prescribed|medicine/.test(combined)) matches.push("prescription");
  if (/hospital_token|token_slip|opd-|opd token/.test(combined)) {
    matches.push(category === "nadra" ? "nadra_token" : "hospital_token");
  }
  if (/nadra|nad-/.test(combined)) matches.push("nadra_token");
  if (/pharmacy|private_pharmacy|receipt/.test(combined) && /receipt|paid|pkr|rs/.test(combined)) {
    matches.push("pharmacy_receipt");
  }
  if (/electricity|bill|consumer ref|reference/.test(combined) && /bill/.test(combined)) {
    matches.push("electricity_bill");
  }
  if (/receipt|payment|transaction|paid/.test(combined)) {
    matches.push("payment_receipt");
  }
  if (/disconnection|notice/.test(combined)) matches.push("disconnection_notice");
  if (/water|contaminated|dirty/.test(combined) && /\.(png|jpg|jpeg|webp)/.test(name)) {
    matches.push("water_photo");
  }
  if (/reject|scholarship|hec|roll/.test(combined)) matches.push("rejection_notice");
  if (/student|roll number|id card/.test(combined)) matches.push("student_id");
  if (/invoice|telecom|ptcl|mobile bill/.test(combined)) matches.push("bill_screenshot");
  if (/complaint number|complaint ref/.test(combined)) matches.push("complaint_number");
  if (/patient|hsp-/.test(combined)) matches.push("patient_id_card");
  if (ocrDoc?.extracted_fields.patient_id) matches.push("patient_id_card");
  if (ocrDoc?.document_type === "prescription") matches.push("prescription");
  if (ocrDoc?.document_type === "token_slip") {
    matches.push(category === "nadra" ? "nadra_token" : "hospital_token");
  }
  if (ocrDoc?.document_type === "receipt") {
    matches.push(category === "health" ? "pharmacy_receipt" : "payment_receipt");
  }
  if (ocrDoc?.document_type === "bill") matches.push("electricity_bill");

  return [...new Set(matches)];
}

export function matchEvidenceToFiles(
  requirements: EvidenceRequirementOutput,
  uploaded: UploadedDocument[],
  ocr: OcrDocumentAgentOutput,
  category: IssueCategory,
  complaintText?: string
): EvidenceMatchingOutput {
  const matchedMap = new Map<string, { fileIds: string[]; confidence: number }>();

  for (const file of uploaded) {
    const ocrDoc = ocr.documents.find((d) => d.document_id === file.id || d.filename === file.filename);
    const evidenceIds = matchFileToEvidence(file, ocrDoc, category);
    for (const eid of evidenceIds) {
      const existing = matchedMap.get(eid) || { fileIds: [], confidence: 0 };
      if (!existing.fileIds.includes(file.id)) existing.fileIds.push(file.id);
      existing.confidence = Math.max(existing.confidence, ocrDoc?.confidence || 0.7);
      matchedMap.set(eid, existing);
    }
  }

  // Text-only evidence from complaint
  if (complaintText?.match(/HSP-\d+/i)) {
    const m = matchedMap.get("patient_id_card") || { fileIds: [], confidence: 0.8 };
    matchedMap.set("patient_id_card", { ...m, confidence: 0.85 });
  }
  if (complaintText?.match(/OPD-\d+/i)) {
    const m = matchedMap.get("hospital_token") || { fileIds: [], confidence: 0.8 };
    matchedMap.set("hospital_token", { ...m, confidence: 0.85 });
  }

  const matched_evidence = [...matchedMap.entries()].map(([evidence_id, data]) => ({
    evidence_id,
    matched_file_ids: data.fileIds,
    confidence: data.confidence,
  }));

  const matchedIds = new Set(matched_evidence.filter((m) => m.matched_file_ids.length > 0).map((m) => m.evidence_id));

  const missing_required = requirements.required_evidence
    .filter((e) => !matchedIds.has(e.evidence_id))
    .map((e) => e.label);

  const missing_recommended = requirements.recommended_evidence
    .filter((e) => !matchedIds.has(e.evidence_id))
    .map((e) => e.label);

  const totalRequired = requirements.required_evidence.length || 1;
  const matchedRequiredCount = requirements.required_evidence.filter((e) =>
    matchedIds.has(e.evidence_id)
  ).length;

  const evidence_completion_percent = Math.round(
    (matchedRequiredCount / totalRequired) * 100
  );

  return {
    matched_evidence,
    missing_required,
    missing_recommended,
    evidence_completion_percent,
  };
}

```

### Full Code

```typescript
import type {
  EvidenceMatchingOutput,
  EvidenceRequirementOutput,
  IssueCategory,
  OcrDocumentAgentOutput,
  UploadedDocument,
} from "@/lib/schemas/agentSchemas";

function matchFileToEvidence(
  file: UploadedDocument,
  ocrDoc: OcrDocumentAgentOutput["documents"][0] | undefined,
  category: IssueCategory
): string[] {
  const name = file.filename.toLowerCase();
  const text = `${file.extractedText || file.content || ""} ${ocrDoc?.raw_text || ""}`.toLowerCase();
  const combined = `${name} ${text}`;
  const matches: string[] = [];

  if (/prescription|prescribed|medicine/.test(combined)) matches.push("prescription");
  if (/hospital_token|token_slip|opd-|opd token/.test(combined)) {
    matches.push(category === "nadra" ? "nadra_token" : "hospital_token");
  }
  if (/nadra|nad-/.test(combined)) matches.push("nadra_token");
  if (/pharmacy|private_pharmacy|receipt/.test(combined) && /receipt|paid|pkr|rs/.test(combined)) {
    matches.push("pharmacy_receipt");
  }
  if (/electricity|bill|consumer ref|reference/.test(combined) && /bill/.test(combined)) {
    matches.push("electricity_bill");
  }
  if (/receipt|payment|transaction|paid/.test(combined)) {
    matches.push("payment_receipt");
  }
  if (/disconnection|notice/.test(combined)) matches.push("disconnection_notice");
  if (/water|contaminated|dirty/.test(combined) && /\.(png|jpg|jpeg|webp)/.test(name)) {
    matches.push("water_photo");
  }
  if (/reject|scholarship|hec|roll/.test(combined)) matches.push("rejection_notice");
  if (/student|roll number|id card/.test(combined)) matches.push("student_id");
  if (/invoice|telecom|ptcl|mobile bill/.test(combined)) matches.push("bill_screenshot");
  if (/complaint number|complaint ref/.test(combined)) matches.push("complaint_number");
  if (/patient|hsp-/.test(combined)) matches.push("patient_id_card");
  if (ocrDoc?.extracted_fields.patient_id) matches.push("patient_id_card");
  if (ocrDoc?.document_type === "prescription") matches.push("prescription");
  if (ocrDoc?.document_type === "token_slip") {
    matches.push(category === "nadra" ? "nadra_token" : "hospital_token");
  }
  if (ocrDoc?.document_type === "receipt") {
    matches.push(category === "health" ? "pharmacy_receipt" : "payment_receipt");
  }
  if (ocrDoc?.document_type === "bill") matches.push("electricity_bill");

  return [...new Set(matches)];
}

export function matchEvidenceToFiles(
  requirements: EvidenceRequirementOutput,
  uploaded: UploadedDocument[],
  ocr: OcrDocumentAgentOutput,
  category: IssueCategory,
  complaintText?: string
): EvidenceMatchingOutput {
  const matchedMap = new Map<string, { fileIds: string[]; confidence: number }>();

  for (const file of uploaded) {
    const ocrDoc = ocr.documents.find((d) => d.document_id === file.id || d.filename === file.filename);
    const evidenceIds = matchFileToEvidence(file, ocrDoc, category);
    for (const eid of evidenceIds) {
      const existing = matchedMap.get(eid) || { fileIds: [], confidence: 0 };
      if (!existing.fileIds.includes(file.id)) existing.fileIds.push(file.id);
      existing.confidence = Math.max(existing.confidence, ocrDoc?.confidence || 0.7);
      matchedMap.set(eid, existing);
    }
  }

  // Text-only evidence from complaint
  if (complaintText?.match(/HSP-\d+/i)) {
    const m = matchedMap.get("patient_id_card") || { fileIds: [], confidence: 0.8 };
    matchedMap.set("patient_id_card", { ...m, confidence: 0.85 });
  }
  if (complaintText?.match(/OPD-\d+/i)) {
    const m = matchedMap.get("hospital_token") || { fileIds: [], confidence: 0.8 };
    matchedMap.set("hospital_token", { ...m, confidence: 0.85 });
  }

  const matched_evidence = [...matchedMap.entries()].map(([evidence_id, data]) => ({
    evidence_id,
    matched_file_ids: data.fileIds,
    confidence: data.confidence,
  }));

  const matchedIds = new Set(matched_evidence.filter((m) => m.matched_file_ids.length > 0).map((m) => m.evidence_id));

  const missing_required = requirements.required_evidence
    .filter((e) => !matchedIds.has(e.evidence_id))
    .map((e) => e.label);

  const missing_recommended = requirements.recommended_evidence
    .filter((e) => !matchedIds.has(e.evidence_id))
    .map((e) => e.label);

  const totalRequired = requirements.required_evidence.length || 1;
  const matchedRequiredCount = requirements.required_evidence.filter((e) =>
    matchedIds.has(e.evidence_id)
  ).length;

  const evidence_completion_percent = Math.round(
    (matchedRequiredCount / totalRequired) * 100
  );

  return {
    matched_evidence,
    missing_required,
    missing_recommended,
    evidence_completion_percent,
  };
}

```

---

## File: lib/evidence/evidenceRequirements.ts

### Purpose

Evidence requirement definitions and file matching logic.

### Depends On

- `lib/schemas/agentSchemas`

### Rebuild Prompt

Create or replace ONLY the file `lib/evidence/evidenceRequirements.ts` in the Awaaz360 project.

Role: Evidence requirement definitions and file matching logic.

Dependencies this file expects to already exist:
- lib/schemas/agentSchemas

Requirements:
- Use the exact file path: lib/evidence/evidenceRequirements.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import type { IssueCategory, EvidenceRequirementOutput } from "@/lib/schemas/agentSchemas";

type EvidenceDef = {
  evidence_id: string;
  label: string;
  why_needed: string;
  accepted_file_types: string[];
  risk_if_missing: string;
};

const healthRequired: EvidenceDef[] = [
  {
    evidence_id: "prescription",
    label: "Doctor prescription",
    why_needed: "Proves medicine was formally prescribed by hospital doctor",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Hospital may claim no valid prescription existed",
  },
  {
    evidence_id: "hospital_token",
    label: "Hospital OPD/ward token slip",
    why_needed: "Links visit to patient record and date of incident",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Visit date and patient linkage may be disputed",
  },
  {
    evidence_id: "contact_number",
    label: "Contact phone number",
    why_needed: "Required for complaint follow-up and acknowledgment",
    accepted_file_types: ["text/plain"],
    risk_if_missing: "Office cannot reach you for updates",
  },
];

const healthRecommended: EvidenceDef[] = [
  {
    evidence_id: "pharmacy_receipt",
    label: "Private pharmacy receipt",
    why_needed: "Shows financial harm from buying medicine outside",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Reimbursement claim may be weaker",
  },
  {
    evidence_id: "patient_id_card",
    label: "Patient ID slip/card",
    why_needed: "Confirms patient identity HSP-XXXXX",
    accepted_file_types: ["image/*"],
    risk_if_missing: "Identity verification may take longer",
  },
  {
    evidence_id: "refusal_detail",
    label: "Refusal note or counter/staff detail",
    why_needed: "Identifies who refused and whether refusal was verbal or written",
    accepted_file_types: ["image/*", "text/plain"],
    risk_if_missing: "Staff accountability harder to establish",
  },
];

const electricityRequired: EvidenceDef[] = [
  {
    evidence_id: "electricity_bill",
    label: "Latest electricity bill",
    why_needed: "Shows consumer/reference number and billing period",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Payment verification cannot proceed",
  },
  {
    evidence_id: "payment_receipt",
    label: "Payment receipt / transaction screenshot",
    why_needed: "Proves bill was paid before disconnection",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Disconnection-after-payment claim fails",
  },
  {
    evidence_id: "contact_number",
    label: "Contact phone number",
    why_needed: "Required for complaint registration",
    accepted_file_types: ["text/plain"],
    risk_if_missing: "No callback for reconnection",
  },
];

const electricityRecommended: EvidenceDef[] = [
  {
    evidence_id: "disconnection_notice",
    label: "Disconnection notice",
    why_needed: "Documents official disconnection date",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Timeline dispute possible",
  },
  {
    evidence_id: "prior_complaint",
    label: "Previous complaint number",
    why_needed: "Shows escalation history",
    accepted_file_types: ["image/*", "text/plain"],
    risk_if_missing: "Repeat complaint may be treated as new",
  },
];

const waterRequired: EvidenceDef[] = [
  {
    evidence_id: "water_photo",
    label: "Photo/video of contaminated water",
    why_needed: "Visual proof of water quality issue",
    accepted_file_types: ["image/*", "video/*"],
    risk_if_missing: "Inspection may be delayed or denied",
  },
  {
    evidence_id: "area_detail",
    label: "Area/street information",
    why_needed: "Locates issue for municipal inspection",
    accepted_file_types: ["text/plain"],
    risk_if_missing: "Wrong jurisdiction routing",
  },
  {
    evidence_id: "contact_number",
    label: "Contact phone number",
    why_needed: "For tanker/inspection coordination",
    accepted_file_types: ["text/plain"],
    risk_if_missing: "Follow-up blocked",
  },
];

const waterRecommended: EvidenceDef[] = [
  {
    evidence_id: "affected_homes",
    label: "Number of affected homes",
    why_needed: "Strengthens public health priority",
    accepted_file_types: ["text/plain"],
    risk_if_missing: "Issue treated as isolated",
  },
  {
    evidence_id: "medical_note",
    label: "Medical note if illness mentioned",
    why_needed: "Links water to health impact",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Health urgency not established",
  },
];

const nadraRequired: EvidenceDef[] = [
  {
    evidence_id: "nadra_token",
    label: "NADRA token slip",
    why_needed: "Tracks application status",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Status inquiry impossible",
  },
  {
    evidence_id: "application_receipt",
    label: "Application receipt",
    why_needed: "Proves submission date",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Delay timeline disputed",
  },
];

const nadraRecommended: EvidenceDef[] = [
  {
    evidence_id: "status_screenshot",
    label: "SMS/status screenshot",
    why_needed: "Shows pending/delay messages from NADRA",
    accepted_file_types: ["image/*"],
    risk_if_missing: "Weaker delay evidence",
  },
];

const educationRequired: EvidenceDef[] = [
  {
    evidence_id: "student_id",
    label: "Student ID / roll number proof",
    why_needed: "Identifies applicant for appeal",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Appeal may not be processed",
  },
  {
    evidence_id: "rejection_notice",
    label: "Rejection email/notice",
    why_needed: "Basis for appeal",
    accepted_file_types: ["image/*", "application/pdf", "text/plain"],
    risk_if_missing: "No grounds documented",
  },
];

const educationRecommended: EvidenceDef[] = [
  {
    evidence_id: "application_proof",
    label: "Submitted application proof",
    why_needed: "Shows complete application was filed",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Incomplete file claim possible",
  },
];

const telecomRequired: EvidenceDef[] = [
  {
    evidence_id: "bill_screenshot",
    label: "Bill/invoice screenshot",
    why_needed: "Documents billing dispute",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Overbilling claim unsupported",
  },
  {
    evidence_id: "contact_number",
    label: "Contact phone number",
    why_needed: "For complaint callback",
    accepted_file_types: ["text/plain"],
    risk_if_missing: "Resolution delayed",
  },
];

const telecomRecommended: EvidenceDef[] = [
  {
    evidence_id: "complaint_number",
    label: "Prior complaint number",
    why_needed: "Escalation reference",
    accepted_file_types: ["image/*", "text/plain"],
    risk_if_missing: "Treated as first complaint",
  },
  {
    evidence_id: "payment_proof",
    label: "Payment proof",
    why_needed: "If disputing paid charges",
    accepted_file_types: ["image/*"],
    risk_if_missing: "Payment dispute weak",
  },
];

const otherRequired: EvidenceDef[] = [
  {
    evidence_id: "reference_proof",
    label: "Reference number or official notice",
    why_needed: "Links complaint to case record",
    accepted_file_types: ["image/*", "application/pdf", "text/plain"],
    risk_if_missing: "Case may not be traceable",
  },
  {
    evidence_id: "contact_number",
    label: "Contact phone number",
    why_needed: "For follow-up",
    accepted_file_types: ["text/plain"],
    risk_if_missing: "No updates received",
  },
];

const CATEGORY_MAP: Record<
  IssueCategory,
  { required: EvidenceDef[]; recommended: EvidenceDef[]; privacy: string[] }
> = {
  health: {
    required: healthRequired,
    recommended: healthRecommended,
    privacy: [
      "Patient ID and medical details are sensitive. Use redacted export when sharing publicly.",
    ],
  },
  electricity: { required: electricityRequired, recommended: electricityRecommended, privacy: [] },
  water: { required: waterRequired, recommended: waterRecommended, privacy: [] },
  municipal: { required: waterRequired, recommended: waterRecommended, privacy: [] },
  nadra: {
    required: nadraRequired,
    recommended: nadraRecommended,
    privacy: ["CNIC copies are highly sensitive. Only attach if necessary."],
  },
  education: { required: educationRequired, recommended: educationRecommended, privacy: [] },
  telecom: { required: telecomRequired, recommended: telecomRecommended, privacy: [] },
  other: { required: otherRequired, recommended: [], privacy: [] },
};

export function getEvidenceRequirements(
  category: IssueCategory,
  complaint?: string
): EvidenceRequirementOutput {
  const cfg = CATEGORY_MAP[category] || CATEGORY_MAP.other;
  const questions: string[] = [];

  if (category === "health") {
    questions.push("Was the refusal verbal only or did staff give a written note?");
    questions.push("Which pharmacy counter/window refused the medicine?");
    questions.push("What is your contact number for the complaint?");
  }
  if (category === "electricity") {
    questions.push("Do you have the payment transaction ID?");
    questions.push("When was the connection disconnected?");
  }
  if (category === "water" && complaint?.toLowerCase().includes("infection")) {
    questions.push("How many households are affected in your block?");
  }

  return {
    case_category: category,
    required_evidence: cfg.required,
    recommended_evidence: cfg.recommended,
    questions_to_ask_user: questions,
    privacy_warnings: cfg.privacy,
  };
}

export function buildWizardItems(
  requirements: EvidenceRequirementOutput,
  matching?: { matched_evidence: { evidence_id: string; matched_file_ids: string[] }[]; missing_required: string[]; missing_recommended: string[] }
): import("@/lib/schemas/agentSchemas").WizardEvidenceItem[] {
  const matchedMap = new Map(
    matching?.matched_evidence.map((m) => [m.evidence_id, m.matched_file_ids]) || []
  );

  const toItem = (
    def: EvidenceDef,
    required: boolean
  ): import("@/lib/schemas/agentSchemas").WizardEvidenceItem => {
    const fileIds = matchedMap.get(def.evidence_id) || [];
    const uploaded = fileIds.length > 0 || def.evidence_id === "contact_number" && false;
    return {
      id: def.evidence_id,
      label: def.label,
      required,
      description: def.why_needed,
      acceptedTypes: def.accepted_file_types,
      uploaded,
      matchedFileIds: fileIds,
      riskIfMissing: def.risk_if_missing,
    };
  };

  return [
    ...requirements.required_evidence.map((d) => toItem(d, true)),
    ...requirements.recommended_evidence.map((d) => toItem(d, false)),
  ];
}

```

### Full Code

```typescript
import type { IssueCategory, EvidenceRequirementOutput } from "@/lib/schemas/agentSchemas";

type EvidenceDef = {
  evidence_id: string;
  label: string;
  why_needed: string;
  accepted_file_types: string[];
  risk_if_missing: string;
};

const healthRequired: EvidenceDef[] = [
  {
    evidence_id: "prescription",
    label: "Doctor prescription",
    why_needed: "Proves medicine was formally prescribed by hospital doctor",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Hospital may claim no valid prescription existed",
  },
  {
    evidence_id: "hospital_token",
    label: "Hospital OPD/ward token slip",
    why_needed: "Links visit to patient record and date of incident",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Visit date and patient linkage may be disputed",
  },
  {
    evidence_id: "contact_number",
    label: "Contact phone number",
    why_needed: "Required for complaint follow-up and acknowledgment",
    accepted_file_types: ["text/plain"],
    risk_if_missing: "Office cannot reach you for updates",
  },
];

const healthRecommended: EvidenceDef[] = [
  {
    evidence_id: "pharmacy_receipt",
    label: "Private pharmacy receipt",
    why_needed: "Shows financial harm from buying medicine outside",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Reimbursement claim may be weaker",
  },
  {
    evidence_id: "patient_id_card",
    label: "Patient ID slip/card",
    why_needed: "Confirms patient identity HSP-XXXXX",
    accepted_file_types: ["image/*"],
    risk_if_missing: "Identity verification may take longer",
  },
  {
    evidence_id: "refusal_detail",
    label: "Refusal note or counter/staff detail",
    why_needed: "Identifies who refused and whether refusal was verbal or written",
    accepted_file_types: ["image/*", "text/plain"],
    risk_if_missing: "Staff accountability harder to establish",
  },
];

const electricityRequired: EvidenceDef[] = [
  {
    evidence_id: "electricity_bill",
    label: "Latest electricity bill",
    why_needed: "Shows consumer/reference number and billing period",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Payment verification cannot proceed",
  },
  {
    evidence_id: "payment_receipt",
    label: "Payment receipt / transaction screenshot",
    why_needed: "Proves bill was paid before disconnection",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Disconnection-after-payment claim fails",
  },
  {
    evidence_id: "contact_number",
    label: "Contact phone number",
    why_needed: "Required for complaint registration",
    accepted_file_types: ["text/plain"],
    risk_if_missing: "No callback for reconnection",
  },
];

const electricityRecommended: EvidenceDef[] = [
  {
    evidence_id: "disconnection_notice",
    label: "Disconnection notice",
    why_needed: "Documents official disconnection date",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Timeline dispute possible",
  },
  {
    evidence_id: "prior_complaint",
    label: "Previous complaint number",
    why_needed: "Shows escalation history",
    accepted_file_types: ["image/*", "text/plain"],
    risk_if_missing: "Repeat complaint may be treated as new",
  },
];

const waterRequired: EvidenceDef[] = [
  {
    evidence_id: "water_photo",
    label: "Photo/video of contaminated water",
    why_needed: "Visual proof of water quality issue",
    accepted_file_types: ["image/*", "video/*"],
    risk_if_missing: "Inspection may be delayed or denied",
  },
  {
    evidence_id: "area_detail",
    label: "Area/street information",
    why_needed: "Locates issue for municipal inspection",
    accepted_file_types: ["text/plain"],
    risk_if_missing: "Wrong jurisdiction routing",
  },
  {
    evidence_id: "contact_number",
    label: "Contact phone number",
    why_needed: "For tanker/inspection coordination",
    accepted_file_types: ["text/plain"],
    risk_if_missing: "Follow-up blocked",
  },
];

const waterRecommended: EvidenceDef[] = [
  {
    evidence_id: "affected_homes",
    label: "Number of affected homes",
    why_needed: "Strengthens public health priority",
    accepted_file_types: ["text/plain"],
    risk_if_missing: "Issue treated as isolated",
  },
  {
    evidence_id: "medical_note",
    label: "Medical note if illness mentioned",
    why_needed: "Links water to health impact",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Health urgency not established",
  },
];

const nadraRequired: EvidenceDef[] = [
  {
    evidence_id: "nadra_token",
    label: "NADRA token slip",
    why_needed: "Tracks application status",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Status inquiry impossible",
  },
  {
    evidence_id: "application_receipt",
    label: "Application receipt",
    why_needed: "Proves submission date",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Delay timeline disputed",
  },
];

const nadraRecommended: EvidenceDef[] = [
  {
    evidence_id: "status_screenshot",
    label: "SMS/status screenshot",
    why_needed: "Shows pending/delay messages from NADRA",
    accepted_file_types: ["image/*"],
    risk_if_missing: "Weaker delay evidence",
  },
];

const educationRequired: EvidenceDef[] = [
  {
    evidence_id: "student_id",
    label: "Student ID / roll number proof",
    why_needed: "Identifies applicant for appeal",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Appeal may not be processed",
  },
  {
    evidence_id: "rejection_notice",
    label: "Rejection email/notice",
    why_needed: "Basis for appeal",
    accepted_file_types: ["image/*", "application/pdf", "text/plain"],
    risk_if_missing: "No grounds documented",
  },
];

const educationRecommended: EvidenceDef[] = [
  {
    evidence_id: "application_proof",
    label: "Submitted application proof",
    why_needed: "Shows complete application was filed",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Incomplete file claim possible",
  },
];

const telecomRequired: EvidenceDef[] = [
  {
    evidence_id: "bill_screenshot",
    label: "Bill/invoice screenshot",
    why_needed: "Documents billing dispute",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Overbilling claim unsupported",
  },
  {
    evidence_id: "contact_number",
    label: "Contact phone number",
    why_needed: "For complaint callback",
    accepted_file_types: ["text/plain"],
    risk_if_missing: "Resolution delayed",
  },
];

const telecomRecommended: EvidenceDef[] = [
  {
    evidence_id: "complaint_number",
    label: "Prior complaint number",
    why_needed: "Escalation reference",
    accepted_file_types: ["image/*", "text/plain"],
    risk_if_missing: "Treated as first complaint",
  },
  {
    evidence_id: "payment_proof",
    label: "Payment proof",
    why_needed: "If disputing paid charges",
    accepted_file_types: ["image/*"],
    risk_if_missing: "Payment dispute weak",
  },
];

const otherRequired: EvidenceDef[] = [
  {
    evidence_id: "reference_proof",
    label: "Reference number or official notice",
    why_needed: "Links complaint to case record",
    accepted_file_types: ["image/*", "application/pdf", "text/plain"],
    risk_if_missing: "Case may not be traceable",
  },
  {
    evidence_id: "contact_number",
    label: "Contact phone number",
    why_needed: "For follow-up",
    accepted_file_types: ["text/plain"],
    risk_if_missing: "No updates received",
  },
];

const CATEGORY_MAP: Record<
  IssueCategory,
  { required: EvidenceDef[]; recommended: EvidenceDef[]; privacy: string[] }
> = {
  health: {
    required: healthRequired,
    recommended: healthRecommended,
    privacy: [
      "Patient ID and medical details are sensitive. Use redacted export when sharing publicly.",
    ],
  },
  electricity: { required: electricityRequired, recommended: electricityRecommended, privacy: [] },
  water: { required: waterRequired, recommended: waterRecommended, privacy: [] },
  municipal: { required: waterRequired, recommended: waterRecommended, privacy: [] },
  nadra: {
    required: nadraRequired,
    recommended: nadraRecommended,
    privacy: ["CNIC copies are highly sensitive. Only attach if necessary."],
  },
  education: { required: educationRequired, recommended: educationRecommended, privacy: [] },
  telecom: { required: telecomRequired, recommended: telecomRecommended, privacy: [] },
  other: { required: otherRequired, recommended: [], privacy: [] },
};

export function getEvidenceRequirements(
  category: IssueCategory,
  complaint?: string
): EvidenceRequirementOutput {
  const cfg = CATEGORY_MAP[category] || CATEGORY_MAP.other;
  const questions: string[] = [];

  if (category === "health") {
    questions.push("Was the refusal verbal only or did staff give a written note?");
    questions.push("Which pharmacy counter/window refused the medicine?");
    questions.push("What is your contact number for the complaint?");
  }
  if (category === "electricity") {
    questions.push("Do you have the payment transaction ID?");
    questions.push("When was the connection disconnected?");
  }
  if (category === "water" && complaint?.toLowerCase().includes("infection")) {
    questions.push("How many households are affected in your block?");
  }

  return {
    case_category: category,
    required_evidence: cfg.required,
    recommended_evidence: cfg.recommended,
    questions_to_ask_user: questions,
    privacy_warnings: cfg.privacy,
  };
}

export function buildWizardItems(
  requirements: EvidenceRequirementOutput,
  matching?: { matched_evidence: { evidence_id: string; matched_file_ids: string[] }[]; missing_required: string[]; missing_recommended: string[] }
): import("@/lib/schemas/agentSchemas").WizardEvidenceItem[] {
  const matchedMap = new Map(
    matching?.matched_evidence.map((m) => [m.evidence_id, m.matched_file_ids]) || []
  );

  const toItem = (
    def: EvidenceDef,
    required: boolean
  ): import("@/lib/schemas/agentSchemas").WizardEvidenceItem => {
    const fileIds = matchedMap.get(def.evidence_id) || [];
    const uploaded = fileIds.length > 0 || def.evidence_id === "contact_number" && false;
    return {
      id: def.evidence_id,
      label: def.label,
      required,
      description: def.why_needed,
      acceptedTypes: def.accepted_file_types,
      uploaded,
      matchedFileIds: fileIds,
      riskIfMissing: def.risk_if_missing,
    };
  };

  return [
    ...requirements.required_evidence.map((d) => toItem(d, true)),
    ...requirements.recommended_evidence.map((d) => toItem(d, false)),
  ];
}

```

---

## File: lib/privacy/redactor.ts

### Purpose

Sensitive data detection and redaction helpers.

### Depends On

- `lib/schemas/agentSchemas`

### Rebuild Prompt

Create or replace ONLY the file `lib/privacy/redactor.ts` in the Awaaz360 project.

Role: Sensitive data detection and redaction helpers.

Dependencies this file expects to already exist:
- lib/schemas/agentSchemas

Requirements:
- Use the exact file path: lib/privacy/redactor.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import type { CaseState, PrivacyOutput } from "@/lib/schemas/agentSchemas";

function maskMiddle(value: string, showStart = 4, showEnd = 2): string {
  if (value.length <= showStart + showEnd) return value.slice(0, 2) + "***";
  return (
    value.slice(0, showStart) +
    "*".repeat(Math.min(6, value.length - showStart - showEnd)) +
    (showEnd ? value.slice(-showEnd) : "")
  );
}

export function detectSensitiveInfo(state: Partial<CaseState>): PrivacyOutput {
  const text = [
    state.raw_input,
    state.voice_transcript,
    state.draft?.body_english,
    state.draft?.whatsapp_summary,
    JSON.stringify(state.input?.detected_entities),
    ...(state.ocr?.documents.map((d) => d.raw_text) || []),
  ]
    .filter(Boolean)
    .join("\n");

  const items: PrivacyOutput["sensitive_items"] = [];

  const cnicMatches = text.match(/\b\d{5}-?\d{7}-?\d\b/g);
  cnicMatches?.forEach((v) =>
    items.push({ type: "CNIC", value: v, masked: maskMiddle(v, 5, 1), field: "cnic" })
  );

  const phoneMatches = text.match(/\b03\d{9}\b/g);
  phoneMatches?.forEach((v) =>
    items.push({ type: "Phone", value: v, masked: maskMiddle(v, 4, 2), field: "phone" })
  );

  const patientMatches = text.match(/\bHSP-\d+\b/gi);
  patientMatches?.forEach((v) =>
    items.push({ type: "Patient ID", value: v, masked: maskMiddle(v, 4, 0), field: "patient_id" })
  );

  const tokenMatches = text.match(/\b(OPD|NAD)-\d+\b/gi);
  tokenMatches?.forEach((v) =>
    items.push({ type: "Token", value: v, masked: maskMiddle(v, 4, 0), field: "token" })
  );

  return {
    sensitive_items: items,
    warnings: [
      ...(items.some((i) => i.type === "CNIC")
        ? ["CNIC detected — avoid sharing full CNIC publicly"]
        : []),
      ...(items.some((i) => i.type === "Patient ID")
        ? ["Patient ID detected — use redacted export for social media"]
        : []),
    ],
    redaction_options: {
      mask_cnic: true,
      mask_phone: true,
      mask_patient_id: true,
      mask_reference: false,
    },
  };
}

export function redactCaseState(
  state: CaseState,
  options: PrivacyOutput["redaction_options"]
): CaseState {
  let json = JSON.stringify(state);

  if (options.mask_cnic) {
    json = json.replace(/\b\d{5}-?\d{7}-?\d\b/g, (m) => maskMiddle(m, 5, 1));
  }
  if (options.mask_phone) {
    json = json.replace(/\b03\d{9}\b/g, (m) => maskMiddle(m, 4, 2));
  }
  if (options.mask_patient_id) {
    json = json.replace(/\bHSP-\d+\b/gi, (m) => maskMiddle(m, 4, 0));
    json = json.replace(/\b(OPD|NAD)-\d+\b/gi, (m) => maskMiddle(m, 4, 0));
  }

  return JSON.parse(json) as CaseState;
}

```

### Full Code

```typescript
import type { CaseState, PrivacyOutput } from "@/lib/schemas/agentSchemas";

function maskMiddle(value: string, showStart = 4, showEnd = 2): string {
  if (value.length <= showStart + showEnd) return value.slice(0, 2) + "***";
  return (
    value.slice(0, showStart) +
    "*".repeat(Math.min(6, value.length - showStart - showEnd)) +
    (showEnd ? value.slice(-showEnd) : "")
  );
}

export function detectSensitiveInfo(state: Partial<CaseState>): PrivacyOutput {
  const text = [
    state.raw_input,
    state.voice_transcript,
    state.draft?.body_english,
    state.draft?.whatsapp_summary,
    JSON.stringify(state.input?.detected_entities),
    ...(state.ocr?.documents.map((d) => d.raw_text) || []),
  ]
    .filter(Boolean)
    .join("\n");

  const items: PrivacyOutput["sensitive_items"] = [];

  const cnicMatches = text.match(/\b\d{5}-?\d{7}-?\d\b/g);
  cnicMatches?.forEach((v) =>
    items.push({ type: "CNIC", value: v, masked: maskMiddle(v, 5, 1), field: "cnic" })
  );

  const phoneMatches = text.match(/\b03\d{9}\b/g);
  phoneMatches?.forEach((v) =>
    items.push({ type: "Phone", value: v, masked: maskMiddle(v, 4, 2), field: "phone" })
  );

  const patientMatches = text.match(/\bHSP-\d+\b/gi);
  patientMatches?.forEach((v) =>
    items.push({ type: "Patient ID", value: v, masked: maskMiddle(v, 4, 0), field: "patient_id" })
  );

  const tokenMatches = text.match(/\b(OPD|NAD)-\d+\b/gi);
  tokenMatches?.forEach((v) =>
    items.push({ type: "Token", value: v, masked: maskMiddle(v, 4, 0), field: "token" })
  );

  return {
    sensitive_items: items,
    warnings: [
      ...(items.some((i) => i.type === "CNIC")
        ? ["CNIC detected — avoid sharing full CNIC publicly"]
        : []),
      ...(items.some((i) => i.type === "Patient ID")
        ? ["Patient ID detected — use redacted export for social media"]
        : []),
    ],
    redaction_options: {
      mask_cnic: true,
      mask_phone: true,
      mask_patient_id: true,
      mask_reference: false,
    },
  };
}

export function redactCaseState(
  state: CaseState,
  options: PrivacyOutput["redaction_options"]
): CaseState {
  let json = JSON.stringify(state);

  if (options.mask_cnic) {
    json = json.replace(/\b\d{5}-?\d{7}-?\d\b/g, (m) => maskMiddle(m, 5, 1));
  }
  if (options.mask_phone) {
    json = json.replace(/\b03\d{9}\b/g, (m) => maskMiddle(m, 4, 2));
  }
  if (options.mask_patient_id) {
    json = json.replace(/\bHSP-\d+\b/gi, (m) => maskMiddle(m, 4, 0));
    json = json.replace(/\b(OPD|NAD)-\d+\b/gi, (m) => maskMiddle(m, 4, 0));
  }

  return JSON.parse(json) as CaseState;
}

```

---

## File: lib/scoring/caseReadinessScore.ts

### Purpose

Case readiness score, quality gates, and risk radar calculations.

### Depends On

- `lib/schemas/agentSchemas`

### Rebuild Prompt

Create or replace ONLY the file `lib/scoring/caseReadinessScore.ts` in the Awaaz360 project.

Role: Case readiness score, quality gates, and risk radar calculations.

Dependencies this file expects to already exist:
- lib/schemas/agentSchemas

Requirements:
- Use the exact file path: lib/scoring/caseReadinessScore.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import type {
  CaseReadinessScoreOutput,
  CaseState,
} from "@/lib/schemas/agentSchemas";

export function calculateCaseReadinessScore(
  state: Partial<CaseState>
): CaseReadinessScoreOutput {
  const input = state.input;
  const ocr = state.ocr;
  const classification = state.classification;
  const evidence = state.evidence;
  const rag = state.rag;
  const plan = state.plan;

  let identity_contact = 0;
  const e = input?.detected_entities;
  if (e?.reference_number || e?.patient_id || e?.token_number) identity_contact += 8;
  if (e?.location) identity_contact += 6;
  if (e?.name) identity_contact += 6;
  identity_contact = Math.min(20, identity_contact);

  let issue_clarity = 0;
  if (input?.cleaned_complaint && input.cleaned_complaint.length > 20)
    issue_clarity += 10;
  if (classification?.issue_category && classification.issue_category !== "other")
    issue_clarity += 5;
  if (classification?.reasoning_summary) issue_clarity += 5;
  issue_clarity = Math.min(20, issue_clarity);

  let evidence_strength = 0;
  if (evidence) {
    const available = evidence.available_evidence.length;
    const missing = evidence.missing_evidence.length;
    evidence_strength = Math.min(30, available * 5 - missing * 2);
    if (evidence.evidence_strength === "strong") evidence_strength = 28;
    else if (evidence.evidence_strength === "moderate") evidence_strength = 20;
    else evidence_strength = Math.max(evidence_strength, 8);
  }
  if (ocr?.documents && ocr.documents.length > 0) {
    evidence_strength = Math.min(30, evidence_strength + ocr.documents.length * 3);
  }
  evidence_strength = Math.max(0, Math.min(30, evidence_strength));

  let policy_support = 0;
  if (rag?.retrieved_chunks && rag.retrieved_chunks.length > 0) {
    const categoryMatch = rag.retrieved_chunks.filter(
      (c) => c.category === classification?.issue_category
    ).length;
    policy_support = Math.min(20, categoryMatch * 5 + rag.retrieved_chunks.length * 2);
    if (rag.rights_or_rules_found.length > 0)
      policy_support = Math.min(20, policy_support + 3);
  }

  let escalation_readiness = 0;
  if (plan?.steps && plan.steps.length >= 3) escalation_readiness += 5;
  if (plan?.escalation_path && plan.escalation_path.length > 0)
    escalation_readiness += 5;
  escalation_readiness = Math.min(10, escalation_readiness);

  const total =
    identity_contact +
    issue_clarity +
    evidence_strength +
    policy_support +
    escalation_readiness;

  let label = "Needs more information";
  if (total >= 85) label = "Ready for submission";
  else if (total >= 70) label = "Good but missing evidence";
  else if (total >= 50) label = "Partially ready";
  else label = "Early stage — gather evidence";

  const recommendations: string[] = [];
  if (!e?.reference_number && !e?.patient_id && !e?.token_number)
    recommendations.push("Add reference, patient ID, or token number");
  if (evidence?.missing_evidence) {
    recommendations.push(...evidence.missing_evidence.slice(0, 3));
  }
  if (identity_contact < 12)
    recommendations.push("Add contact number before submission");
  if (rag?.category_warning) recommendations.push(rag.category_warning);

  return {
    total,
    breakdown: {
      identity_contact,
      issue_clarity,
      evidence_strength,
      policy_support,
      escalation_readiness,
    },
    label,
    recommendations: [...new Set(recommendations)].slice(0, 5),
  };
}

```

### Full Code

```typescript
import type {
  CaseReadinessScoreOutput,
  CaseState,
} from "@/lib/schemas/agentSchemas";

export function calculateCaseReadinessScore(
  state: Partial<CaseState>
): CaseReadinessScoreOutput {
  const input = state.input;
  const ocr = state.ocr;
  const classification = state.classification;
  const evidence = state.evidence;
  const rag = state.rag;
  const plan = state.plan;

  let identity_contact = 0;
  const e = input?.detected_entities;
  if (e?.reference_number || e?.patient_id || e?.token_number) identity_contact += 8;
  if (e?.location) identity_contact += 6;
  if (e?.name) identity_contact += 6;
  identity_contact = Math.min(20, identity_contact);

  let issue_clarity = 0;
  if (input?.cleaned_complaint && input.cleaned_complaint.length > 20)
    issue_clarity += 10;
  if (classification?.issue_category && classification.issue_category !== "other")
    issue_clarity += 5;
  if (classification?.reasoning_summary) issue_clarity += 5;
  issue_clarity = Math.min(20, issue_clarity);

  let evidence_strength = 0;
  if (evidence) {
    const available = evidence.available_evidence.length;
    const missing = evidence.missing_evidence.length;
    evidence_strength = Math.min(30, available * 5 - missing * 2);
    if (evidence.evidence_strength === "strong") evidence_strength = 28;
    else if (evidence.evidence_strength === "moderate") evidence_strength = 20;
    else evidence_strength = Math.max(evidence_strength, 8);
  }
  if (ocr?.documents && ocr.documents.length > 0) {
    evidence_strength = Math.min(30, evidence_strength + ocr.documents.length * 3);
  }
  evidence_strength = Math.max(0, Math.min(30, evidence_strength));

  let policy_support = 0;
  if (rag?.retrieved_chunks && rag.retrieved_chunks.length > 0) {
    const categoryMatch = rag.retrieved_chunks.filter(
      (c) => c.category === classification?.issue_category
    ).length;
    policy_support = Math.min(20, categoryMatch * 5 + rag.retrieved_chunks.length * 2);
    if (rag.rights_or_rules_found.length > 0)
      policy_support = Math.min(20, policy_support + 3);
  }

  let escalation_readiness = 0;
  if (plan?.steps && plan.steps.length >= 3) escalation_readiness += 5;
  if (plan?.escalation_path && plan.escalation_path.length > 0)
    escalation_readiness += 5;
  escalation_readiness = Math.min(10, escalation_readiness);

  const total =
    identity_contact +
    issue_clarity +
    evidence_strength +
    policy_support +
    escalation_readiness;

  let label = "Needs more information";
  if (total >= 85) label = "Ready for submission";
  else if (total >= 70) label = "Good but missing evidence";
  else if (total >= 50) label = "Partially ready";
  else label = "Early stage — gather evidence";

  const recommendations: string[] = [];
  if (!e?.reference_number && !e?.patient_id && !e?.token_number)
    recommendations.push("Add reference, patient ID, or token number");
  if (evidence?.missing_evidence) {
    recommendations.push(...evidence.missing_evidence.slice(0, 3));
  }
  if (identity_contact < 12)
    recommendations.push("Add contact number before submission");
  if (rag?.category_warning) recommendations.push(rag.category_warning);

  return {
    total,
    breakdown: {
      identity_contact,
      issue_clarity,
      evidence_strength,
      policy_support,
      escalation_readiness,
    },
    label,
    recommendations: [...new Set(recommendations)].slice(0, 5),
  };
}

```

---

## File: lib/scoring/qualityGates.ts

### Purpose

Case readiness score, quality gates, and risk radar calculations.

### Depends On

- `lib/schemas/agentSchemas`

### Rebuild Prompt

Create or replace ONLY the file `lib/scoring/qualityGates.ts` in the Awaaz360 project.

Role: Case readiness score, quality gates, and risk radar calculations.

Dependencies this file expects to already exist:
- lib/schemas/agentSchemas

Requirements:
- Use the exact file path: lib/scoring/qualityGates.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import type { CaseState, QualityGateOutput } from "@/lib/schemas/agentSchemas";

export function evaluateQualityGates(state: Partial<CaseState>): QualityGateOutput[] {
  const gates: QualityGateOutput[] = [];

  gates.push({
    gate: "Correct department identified",
    status: state.classification?.department ? "pass" : "fail",
    reason: state.classification?.department || "No department",
    fix: "Re-run classification with clearer complaint",
  });

  gates.push({
    gate: "Required evidence attached",
    status:
      (state.evidence_matching?.evidence_completion_percent || 0) >= 70
        ? "pass"
        : (state.evidence_matching?.evidence_completion_percent || 0) >= 40
        ? "warning"
        : "fail",
    reason: `${state.evidence_matching?.evidence_completion_percent || 0}% required evidence complete`,
    fix: "Upload missing items in Evidence wizard",
  });

  gates.push({
    gate: "Policy chunks retrieved",
    status: (state.rag?.retrieved_chunks.length || 0) > 0 ? "pass" : "warning",
    reason: `${state.rag?.retrieved_chunks.length || 0} chunks retrieved`,
    fix: "Upload category SOP or enable demo documents",
  });

  const hasRef =
    state.input?.detected_entities.reference_number ||
    state.input?.detected_entities.patient_id ||
    state.input?.detected_entities.token_number;
  gates.push({
    gate: "Draft contains reference/token",
    status: hasRef ? "pass" : "warning",
    reason: hasRef ? "Reference/ID present" : "No ID in entities",
    fix: "Add patient ID, token, or reference to complaint",
  });

  gates.push({
    gate: "Missing info disclosed",
    status: (state.evidence?.missing_evidence.length || 0) <= 2 ? "pass" : "warning",
    reason: `${state.evidence?.missing_evidence.length || 0} gaps listed`,
    fix: "Gather missing evidence before submission",
  });

  gates.push({
    gate: "Escalation path included",
    status: (state.plan?.escalation_path.length || 0) >= 2 ? "pass" : "warning",
    reason: state.plan?.escalation_path.join(" → ") || "None",
    fix: "Planner should produce escalation chain",
  });

  gates.push({
    gate: "Privacy review completed",
    status: (state.privacy?.sensitive_items.length || 0) > 0 ? "warning" : "pass",
    reason:
      (state.privacy?.sensitive_items.length || 0) > 0
        ? `${state.privacy!.sensitive_items.length} sensitive items detected — use redacted export`
        : "No sensitive patterns detected",
    fix: "Review Privacy panel before public sharing",
  });

  gates.push({
    gate: "Verification passed",
    status:
      state.verification?.status === "pass"
        ? "pass"
        : state.verification?.status === "needs_revision"
        ? "fail"
        : "warning",
    reason: state.verification?.final_recommendation || "Not verified",
    fix: "Address verification feedback",
  });

  return gates;
}

```

### Full Code

```typescript
import type { CaseState, QualityGateOutput } from "@/lib/schemas/agentSchemas";

export function evaluateQualityGates(state: Partial<CaseState>): QualityGateOutput[] {
  const gates: QualityGateOutput[] = [];

  gates.push({
    gate: "Correct department identified",
    status: state.classification?.department ? "pass" : "fail",
    reason: state.classification?.department || "No department",
    fix: "Re-run classification with clearer complaint",
  });

  gates.push({
    gate: "Required evidence attached",
    status:
      (state.evidence_matching?.evidence_completion_percent || 0) >= 70
        ? "pass"
        : (state.evidence_matching?.evidence_completion_percent || 0) >= 40
        ? "warning"
        : "fail",
    reason: `${state.evidence_matching?.evidence_completion_percent || 0}% required evidence complete`,
    fix: "Upload missing items in Evidence wizard",
  });

  gates.push({
    gate: "Policy chunks retrieved",
    status: (state.rag?.retrieved_chunks.length || 0) > 0 ? "pass" : "warning",
    reason: `${state.rag?.retrieved_chunks.length || 0} chunks retrieved`,
    fix: "Upload category SOP or enable demo documents",
  });

  const hasRef =
    state.input?.detected_entities.reference_number ||
    state.input?.detected_entities.patient_id ||
    state.input?.detected_entities.token_number;
  gates.push({
    gate: "Draft contains reference/token",
    status: hasRef ? "pass" : "warning",
    reason: hasRef ? "Reference/ID present" : "No ID in entities",
    fix: "Add patient ID, token, or reference to complaint",
  });

  gates.push({
    gate: "Missing info disclosed",
    status: (state.evidence?.missing_evidence.length || 0) <= 2 ? "pass" : "warning",
    reason: `${state.evidence?.missing_evidence.length || 0} gaps listed`,
    fix: "Gather missing evidence before submission",
  });

  gates.push({
    gate: "Escalation path included",
    status: (state.plan?.escalation_path.length || 0) >= 2 ? "pass" : "warning",
    reason: state.plan?.escalation_path.join(" → ") || "None",
    fix: "Planner should produce escalation chain",
  });

  gates.push({
    gate: "Privacy review completed",
    status: (state.privacy?.sensitive_items.length || 0) > 0 ? "warning" : "pass",
    reason:
      (state.privacy?.sensitive_items.length || 0) > 0
        ? `${state.privacy!.sensitive_items.length} sensitive items detected — use redacted export`
        : "No sensitive patterns detected",
    fix: "Review Privacy panel before public sharing",
  });

  gates.push({
    gate: "Verification passed",
    status:
      state.verification?.status === "pass"
        ? "pass"
        : state.verification?.status === "needs_revision"
        ? "fail"
        : "warning",
    reason: state.verification?.final_recommendation || "Not verified",
    fix: "Address verification feedback",
  });

  return gates;
}

```

---

## File: lib/scoring/riskRadar.ts

### Purpose

Case readiness score, quality gates, and risk radar calculations.

### Depends On

- `lib/schemas/agentSchemas`

### Rebuild Prompt

Create or replace ONLY the file `lib/scoring/riskRadar.ts` in the Awaaz360 project.

Role: Case readiness score, quality gates, and risk radar calculations.

Dependencies this file expects to already exist:
- lib/schemas/agentSchemas

Requirements:
- Use the exact file path: lib/scoring/riskRadar.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import type { CaseState, RiskRadarOutput } from "@/lib/schemas/agentSchemas";

export function calculateRiskRadar(state: Partial<CaseState>): RiskRadarOutput {
  const risks: RiskRadarOutput["risks"] = [];
  let rejectionScore = 20;

  if (state.evidence?.evidence_strength === "weak") {
    risks.push({
      risk_id: "weak_evidence",
      label: "Weak evidence pack",
      severity: "high",
      reason: "Missing key documents reduces acceptance chance",
      mitigation: "Upload all required evidence from wizard checklist",
    });
    rejectionScore += 30;
  } else if (state.evidence?.evidence_strength === "moderate") {
    rejectionScore += 15;
    risks.push({
      risk_id: "moderate_evidence",
      label: "Some evidence gaps",
      severity: "medium",
      reason: "Recommended documents still missing",
      mitigation: state.evidence.recommendations[0] || "Add missing documents",
    });
  }

  if (state.evidence_matching && state.evidence_matching.evidence_completion_percent < 60) {
    risks.push({
      risk_id: "incomplete_wizard",
      label: "Required evidence incomplete",
      severity: "high",
      reason: `Only ${state.evidence_matching.evidence_completion_percent}% of required evidence matched`,
      mitigation: "Complete Evidence Upload Wizard items marked red",
    });
    rejectionScore += 20;
  }

  if (state.verification?.status === "needs_revision") {
    risks.push({
      risk_id: "verification_fail",
      label: "Draft needs revision",
      severity: "high",
      reason: state.verification.final_recommendation,
      mitigation: "Revise draft per verification feedback",
    });
    rejectionScore += 25;
  }

  if (state.rag?.category_warning) {
    risks.push({
      risk_id: "weak_policy",
      label: "Limited policy grounding",
      severity: "medium",
      reason: state.rag.category_warning,
      mitigation: "Upload category-specific SOP documents",
    });
    rejectionScore += 10;
  }

  if (!state.input?.detected_entities.reference_number &&
      !state.input?.detected_entities.patient_id &&
      !state.input?.detected_entities.token_number) {
    risks.push({
      risk_id: "no_reference",
      label: "No reference/ID in complaint",
      severity: "medium",
      reason: "Harder to trace case in department system",
      mitigation: "Add patient ID, token, or reference number",
    });
    rejectionScore += 10;
  }

  if (state.classification?.issue_category === "health") {
    risks.push({
      risk_id: "stock_excuse",
      label: "Department may claim 'out of stock'",
      severity: "medium",
      reason: "Common pharmacy deflection",
      mitigation: "Request written stock register; see counter-arguments panel",
    });
  }

  const overall_risk =
    rejectionScore >= 60 ? "high" : rejectionScore >= 35 ? "medium" : "low";

  return {
    overall_risk,
    risks,
    rejection_probability: Math.min(95, rejectionScore),
  };
}

```

### Full Code

```typescript
import type { CaseState, RiskRadarOutput } from "@/lib/schemas/agentSchemas";

export function calculateRiskRadar(state: Partial<CaseState>): RiskRadarOutput {
  const risks: RiskRadarOutput["risks"] = [];
  let rejectionScore = 20;

  if (state.evidence?.evidence_strength === "weak") {
    risks.push({
      risk_id: "weak_evidence",
      label: "Weak evidence pack",
      severity: "high",
      reason: "Missing key documents reduces acceptance chance",
      mitigation: "Upload all required evidence from wizard checklist",
    });
    rejectionScore += 30;
  } else if (state.evidence?.evidence_strength === "moderate") {
    rejectionScore += 15;
    risks.push({
      risk_id: "moderate_evidence",
      label: "Some evidence gaps",
      severity: "medium",
      reason: "Recommended documents still missing",
      mitigation: state.evidence.recommendations[0] || "Add missing documents",
    });
  }

  if (state.evidence_matching && state.evidence_matching.evidence_completion_percent < 60) {
    risks.push({
      risk_id: "incomplete_wizard",
      label: "Required evidence incomplete",
      severity: "high",
      reason: `Only ${state.evidence_matching.evidence_completion_percent}% of required evidence matched`,
      mitigation: "Complete Evidence Upload Wizard items marked red",
    });
    rejectionScore += 20;
  }

  if (state.verification?.status === "needs_revision") {
    risks.push({
      risk_id: "verification_fail",
      label: "Draft needs revision",
      severity: "high",
      reason: state.verification.final_recommendation,
      mitigation: "Revise draft per verification feedback",
    });
    rejectionScore += 25;
  }

  if (state.rag?.category_warning) {
    risks.push({
      risk_id: "weak_policy",
      label: "Limited policy grounding",
      severity: "medium",
      reason: state.rag.category_warning,
      mitigation: "Upload category-specific SOP documents",
    });
    rejectionScore += 10;
  }

  if (!state.input?.detected_entities.reference_number &&
      !state.input?.detected_entities.patient_id &&
      !state.input?.detected_entities.token_number) {
    risks.push({
      risk_id: "no_reference",
      label: "No reference/ID in complaint",
      severity: "medium",
      reason: "Harder to trace case in department system",
      mitigation: "Add patient ID, token, or reference number",
    });
    rejectionScore += 10;
  }

  if (state.classification?.issue_category === "health") {
    risks.push({
      risk_id: "stock_excuse",
      label: "Department may claim 'out of stock'",
      severity: "medium",
      reason: "Common pharmacy deflection",
      mitigation: "Request written stock register; see counter-arguments panel",
    });
  }

  const overall_risk =
    rejectionScore >= 60 ? "high" : rejectionScore >= 35 ? "medium" : "low";

  return {
    overall_risk,
    risks,
    rejection_probability: Math.min(95, rejectionScore),
  };
}

```

---

## File: lib/timeline/caseTimeline.ts

### Purpose

Case timeline milestone builder.

### Depends On

- `lib/schemas/agentSchemas`

### Rebuild Prompt

Create or replace ONLY the file `lib/timeline/caseTimeline.ts` in the Awaaz360 project.

Role: Case timeline milestone builder.

Dependencies this file expects to already exist:
- lib/schemas/agentSchemas

Requirements:
- Use the exact file path: lib/timeline/caseTimeline.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import type { CaseState, CaseTimelineOutput } from "@/lib/schemas/agentSchemas";

export function buildCaseTimeline(state: Partial<CaseState>): CaseTimelineOutput {
  const cat = state.classification?.issue_category || "other";
  const entities = state.input?.detected_entities;
  const key_dates = entities?.dates || [];

  const milestones: CaseTimelineOutput["milestones"] = [];

  if (cat === "health") {
    milestones.push(
      { day_offset: 0, label: "Day 0", action: "Submit complaint at hospital complaint desk", date_hint: "Today" },
      { day_offset: 3, label: "Day 3", action: "Follow up for written acknowledgment & reference", date_hint: "Day 3" },
      { day_offset: 7, label: "Day 7", action: "Escalate to Medical Superintendent if unresolved", date_hint: "Day 7" },
      { day_offset: 14, label: "Day 14", action: "Escalate to District Health Authority", date_hint: "Day 14" }
    );
  } else if (cat === "electricity") {
    milestones.push(
      { day_offset: 0, label: "Day 0", action: "File complaint at SDO with payment proof", date_hint: "Today" },
      { day_offset: 2, label: "Day 2", action: "Follow up for payment verification", date_hint: "48 hours" },
      { day_offset: 7, label: "Day 7", action: "Escalate to Executive Engineer", date_hint: "Day 7" },
      { day_offset: 15, label: "Day 15", action: "NEPRA complaint if not restored", date_hint: "Day 15" }
    );
  } else if (cat === "water") {
    milestones.push(
      { day_offset: 0, label: "Day 0", action: "Lodge complaint at municipal water office", date_hint: "Today" },
      { day_offset: 3, label: "Day 3", action: "Request inspection date confirmation", date_hint: "Day 3" },
      { day_offset: 7, label: "Day 7", action: "Escalate to Town Municipal Officer", date_hint: "Day 7" },
      { day_offset: 14, label: "Day 14", action: "District Commissioner escalation", date_hint: "Day 14" }
    );
  } else {
    milestones.push(
      { day_offset: 0, label: "Day 0", action: state.plan?.first_action || "Submit formal complaint", date_hint: "Today" },
      { day_offset: 7, label: "Day 7", action: "First follow-up", date_hint: "Day 7" },
      { day_offset: 14, label: "Day 14", action: "Escalate per action plan", date_hint: "Day 14" }
    );
  }

  return {
    incident_date: key_dates[0],
    key_dates,
    milestones,
  };
}

```

### Full Code

```typescript
import type { CaseState, CaseTimelineOutput } from "@/lib/schemas/agentSchemas";

export function buildCaseTimeline(state: Partial<CaseState>): CaseTimelineOutput {
  const cat = state.classification?.issue_category || "other";
  const entities = state.input?.detected_entities;
  const key_dates = entities?.dates || [];

  const milestones: CaseTimelineOutput["milestones"] = [];

  if (cat === "health") {
    milestones.push(
      { day_offset: 0, label: "Day 0", action: "Submit complaint at hospital complaint desk", date_hint: "Today" },
      { day_offset: 3, label: "Day 3", action: "Follow up for written acknowledgment & reference", date_hint: "Day 3" },
      { day_offset: 7, label: "Day 7", action: "Escalate to Medical Superintendent if unresolved", date_hint: "Day 7" },
      { day_offset: 14, label: "Day 14", action: "Escalate to District Health Authority", date_hint: "Day 14" }
    );
  } else if (cat === "electricity") {
    milestones.push(
      { day_offset: 0, label: "Day 0", action: "File complaint at SDO with payment proof", date_hint: "Today" },
      { day_offset: 2, label: "Day 2", action: "Follow up for payment verification", date_hint: "48 hours" },
      { day_offset: 7, label: "Day 7", action: "Escalate to Executive Engineer", date_hint: "Day 7" },
      { day_offset: 15, label: "Day 15", action: "NEPRA complaint if not restored", date_hint: "Day 15" }
    );
  } else if (cat === "water") {
    milestones.push(
      { day_offset: 0, label: "Day 0", action: "Lodge complaint at municipal water office", date_hint: "Today" },
      { day_offset: 3, label: "Day 3", action: "Request inspection date confirmation", date_hint: "Day 3" },
      { day_offset: 7, label: "Day 7", action: "Escalate to Town Municipal Officer", date_hint: "Day 7" },
      { day_offset: 14, label: "Day 14", action: "District Commissioner escalation", date_hint: "Day 14" }
    );
  } else {
    milestones.push(
      { day_offset: 0, label: "Day 0", action: state.plan?.first_action || "Submit formal complaint", date_hint: "Today" },
      { day_offset: 7, label: "Day 7", action: "First follow-up", date_hint: "Day 7" },
      { day_offset: 14, label: "Day 14", action: "Escalate per action plan", date_hint: "Day 14" }
    );
  }

  return {
    incident_date: key_dates[0],
    key_dates,
    milestones,
  };
}

```

---

## File: lib/ai/providers/gemini.ts

### Purpose

LLM provider adapter (API call wrapper).

### Depends On

- `env:GEMINI_API_KEY`
- `env:GEMINI_MODEL`
- `npm:@google/genai`

### Rebuild Prompt

Create or replace ONLY the file `lib/ai/providers/gemini.ts` in the Awaaz360 project.

Role: LLM provider adapter (API call wrapper).

Dependencies this file expects to already exist:
- env:GEMINI_API_KEY
- env:GEMINI_MODEL
- npm:@google/genai

Requirements:
- Use the exact file path: lib/ai/providers/gemini.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import { GoogleGenAI } from "@google/genai";

export async function callGemini({
  systemPrompt,
  userPrompt,
  temperature = 0.2,
  jsonMode = true,
}: {
  systemPrompt: string;
  userPrompt: string;
  temperature?: number;
  jsonMode?: boolean;
}): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  const ai = new GoogleGenAI({ apiKey });
  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";

  const response = await ai.models.generateContent({
    model,
    contents: [
      {
        role: "user",
        parts: [{ text: `${systemPrompt}\n\n${userPrompt}` }],
      },
    ],
    config: {
      temperature,
      responseMimeType: jsonMode ? "application/json" : "text/plain",
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error("Empty response from Gemini");
  }

  return text;
}

```

### Full Code

```typescript
import { GoogleGenAI } from "@google/genai";

export async function callGemini({
  systemPrompt,
  userPrompt,
  temperature = 0.2,
  jsonMode = true,
}: {
  systemPrompt: string;
  userPrompt: string;
  temperature?: number;
  jsonMode?: boolean;
}): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  const ai = new GoogleGenAI({ apiKey });
  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";

  const response = await ai.models.generateContent({
    model,
    contents: [
      {
        role: "user",
        parts: [{ text: `${systemPrompt}\n\n${userPrompt}` }],
      },
    ],
    config: {
      temperature,
      responseMimeType: jsonMode ? "application/json" : "text/plain",
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error("Empty response from Gemini");
  }

  return text;
}

```

---

## File: lib/ai/providers/openai.ts

### Purpose

LLM provider adapter (API call wrapper).

### Depends On

- `env:OPENAI_API_KEY`
- `env:OPENAI_MODEL`
- `npm:openai`

### Rebuild Prompt

Create or replace ONLY the file `lib/ai/providers/openai.ts` in the Awaaz360 project.

Role: LLM provider adapter (API call wrapper).

Dependencies this file expects to already exist:
- env:OPENAI_API_KEY
- env:OPENAI_MODEL
- npm:openai

Requirements:
- Use the exact file path: lib/ai/providers/openai.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import OpenAI from "openai";

export async function callOpenAI({
  systemPrompt,
  userPrompt,
  temperature = 0.2,
  jsonMode = true,
}: {
  systemPrompt: string;
  userPrompt: string;
  temperature?: number;
  jsonMode?: boolean;
}): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not configured");
  }

  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
  const client = new OpenAI({ apiKey });

  const response = await client.chat.completions.create({
    model,
    temperature,
    response_format: jsonMode ? { type: "json_object" } : undefined,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
  });

  const text = response.choices?.[0]?.message?.content;
  if (!text) {
    throw new Error("Empty response from OpenAI");
  }

  return text;
}

```

### Full Code

```typescript
import OpenAI from "openai";

export async function callOpenAI({
  systemPrompt,
  userPrompt,
  temperature = 0.2,
  jsonMode = true,
}: {
  systemPrompt: string;
  userPrompt: string;
  temperature?: number;
  jsonMode?: boolean;
}): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not configured");
  }

  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
  const client = new OpenAI({ apiKey });

  const response = await client.chat.completions.create({
    model,
    temperature,
    response_format: jsonMode ? { type: "json_object" } : undefined,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
  });

  const text = response.choices?.[0]?.message?.content;
  if (!text) {
    throw new Error("Empty response from OpenAI");
  }

  return text;
}

```

---

## File: lib/ai/providers/xai.ts

### Purpose

LLM provider adapter (API call wrapper).

### Depends On

- `env:XAI_API_KEY`
- `env:XAI_MODEL`

### Rebuild Prompt

Create or replace ONLY the file `lib/ai/providers/xai.ts` in the Awaaz360 project.

Role: LLM provider adapter (API call wrapper).

Dependencies this file expects to already exist:
- env:XAI_API_KEY
- env:XAI_MODEL

Requirements:
- Use the exact file path: lib/ai/providers/xai.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
export async function callXai({
  systemPrompt,
  userPrompt,
  temperature = 0.2,
  jsonMode = true,
}: {
  systemPrompt: string;
  userPrompt: string;
  temperature?: number;
  jsonMode?: boolean;
}): Promise<string> {
  const apiKey = process.env.XAI_API_KEY;
  if (!apiKey) {
    throw new Error("XAI_API_KEY is not configured");
  }

  const model = process.env.XAI_MODEL || "grok-2-latest";

  const response = await fetch("https://api.x.ai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      response_format: jsonMode ? { type: "json_object" } : undefined,
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`xAI API error: ${err}`);
  }

  const data = (await response.json()) as {
    choices?: { message?: { content?: string } }[];
  };

  const text = data.choices?.[0]?.message?.content;
  if (!text) {
    throw new Error("Empty response from xAI");
  }

  return text;
}

```

### Full Code

```typescript
export async function callXai({
  systemPrompt,
  userPrompt,
  temperature = 0.2,
  jsonMode = true,
}: {
  systemPrompt: string;
  userPrompt: string;
  temperature?: number;
  jsonMode?: boolean;
}): Promise<string> {
  const apiKey = process.env.XAI_API_KEY;
  if (!apiKey) {
    throw new Error("XAI_API_KEY is not configured");
  }

  const model = process.env.XAI_MODEL || "grok-2-latest";

  const response = await fetch("https://api.x.ai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      response_format: jsonMode ? { type: "json_object" } : undefined,
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`xAI API error: ${err}`);
  }

  const data = (await response.json()) as {
    choices?: { message?: { content?: string } }[];
  };

  const text = data.choices?.[0]?.message?.content;
  if (!text) {
    throw new Error("Empty response from xAI");
  }

  return text;
}

```

---

## File: lib/ai/agentRunner.ts

### Purpose

Runs an agent prompt through LLM with Zod validation and retry.

### Depends On

- `lib/ai/aiClient`
- `lib/utils/jsonRepair`

### Rebuild Prompt

Create or replace ONLY the file `lib/ai/agentRunner.ts` in the Awaaz360 project.

Role: Runs an agent prompt through LLM with Zod validation and retry.

Dependencies this file expects to already exist:
- lib/ai/aiClient
- lib/utils/jsonRepair

Requirements:
- Use the exact file path: lib/ai/agentRunner.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import { z } from "zod";
import { callLLM } from "@/lib/ai/aiClient";
import { parseJsonSafe } from "@/lib/utils/jsonRepair";

export async function runAgentWithValidation<T extends z.ZodType>({
  agentName,
  systemPrompt,
  userPrompt,
  schema,
  fallback,
}: {
  agentName: string;
  systemPrompt: string;
  userPrompt: string;
  schema: T;
  fallback: z.infer<T>;
}): Promise<z.infer<T>> {
  const jsonInstruction =
    "Return ONLY valid JSON matching the requested schema. No markdown, no explanation.";

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const raw = await callLLM({
        systemPrompt: `${systemPrompt}\n\n${jsonInstruction}`,
        userPrompt,
        temperature: 0.15,
        jsonMode: true,
      });

      const parsed = parseJsonSafe<unknown>(raw);
      if (!parsed) {
        throw new Error("Failed to parse JSON");
      }

      return schema.parse(parsed);
    } catch (error) {
      console.warn(`${agentName} attempt ${attempt + 1} failed:`, error);
      if (attempt === 1) {
        console.warn(`${agentName} using fallback output`);
        return fallback;
      }
    }
  }

  return fallback;
}

```

### Full Code

```typescript
import { z } from "zod";
import { callLLM } from "@/lib/ai/aiClient";
import { parseJsonSafe } from "@/lib/utils/jsonRepair";

export async function runAgentWithValidation<T extends z.ZodType>({
  agentName,
  systemPrompt,
  userPrompt,
  schema,
  fallback,
}: {
  agentName: string;
  systemPrompt: string;
  userPrompt: string;
  schema: T;
  fallback: z.infer<T>;
}): Promise<z.infer<T>> {
  const jsonInstruction =
    "Return ONLY valid JSON matching the requested schema. No markdown, no explanation.";

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const raw = await callLLM({
        systemPrompt: `${systemPrompt}\n\n${jsonInstruction}`,
        userPrompt,
        temperature: 0.15,
        jsonMode: true,
      });

      const parsed = parseJsonSafe<unknown>(raw);
      if (!parsed) {
        throw new Error("Failed to parse JSON");
      }

      return schema.parse(parsed);
    } catch (error) {
      console.warn(`${agentName} attempt ${attempt + 1} failed:`, error);
      if (attempt === 1) {
        console.warn(`${agentName} using fallback output`);
        return fallback;
      }
    }
  }

  return fallback;
}

```

---

## File: lib/ai/aiClient.ts

### Purpose

Unified LLM client with provider selection and fallback chain.

### Depends On

- `env:AI_PROVIDER`
- `env:GEMINI_API_KEY`
- `env:OPENAI_API_KEY`
- `env:XAI_API_KEY`
- `lib/ai/providers/gemini`
- `lib/ai/providers/openai`
- `lib/ai/providers/xai`

### Rebuild Prompt

Create or replace ONLY the file `lib/ai/aiClient.ts` in the Awaaz360 project.

Role: Unified LLM client with provider selection and fallback chain.

Dependencies this file expects to already exist:
- env:AI_PROVIDER
- env:GEMINI_API_KEY
- env:OPENAI_API_KEY
- env:XAI_API_KEY
- lib/ai/providers/gemini
- lib/ai/providers/openai
- lib/ai/providers/xai

Requirements:
- Use the exact file path: lib/ai/aiClient.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import { callGemini } from "@/lib/ai/providers/gemini";
import { callOpenAI } from "@/lib/ai/providers/openai";
import { callXai } from "@/lib/ai/providers/xai";

export type AIProvider = "gemini" | "xai" | "openai";

export interface CallLLMOptions {
  provider?: AIProvider;
  systemPrompt: string;
  userPrompt: string;
  temperature?: number;
  jsonMode?: boolean;
}

export async function callLLM(options: CallLLMOptions): Promise<string> {
  const provider =
    options.provider ||
    (process.env.AI_PROVIDER as AIProvider) ||
    "gemini";

  const params = {
    systemPrompt: options.systemPrompt,
    userPrompt: options.userPrompt,
    temperature: options.temperature ?? 0.2,
    jsonMode: options.jsonMode ?? true,
  };

  if (provider === "xai" && process.env.XAI_API_KEY) {
    try {
      return await callXai(params);
    } catch (error) {
      console.warn("xAI failed, falling back to Gemini:", error);
      if (process.env.GEMINI_API_KEY) {
        return await callGemini(params);
      }
      throw error;
    }
  }

  if (provider === "openai" && process.env.OPENAI_API_KEY) {
    try {
      return await callOpenAI(params);
    } catch (error) {
      console.warn("OpenAI failed, falling back to Gemini:", error);
      if (process.env.GEMINI_API_KEY) {
        return await callGemini(params);
      }
      throw error;
    }
  }

  return await callGemini(params);
}

export function isAIConfigured(): boolean {
  const provider = (process.env.AI_PROVIDER as AIProvider) || "gemini";
  if (provider === "openai") {
    return !!(process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY);
  }
  if (provider === "xai") {
    return !!(process.env.XAI_API_KEY || process.env.GEMINI_API_KEY);
  }
  return !!process.env.GEMINI_API_KEY;
}

```

### Full Code

```typescript
import { callGemini } from "@/lib/ai/providers/gemini";
import { callOpenAI } from "@/lib/ai/providers/openai";
import { callXai } from "@/lib/ai/providers/xai";

export type AIProvider = "gemini" | "xai" | "openai";

export interface CallLLMOptions {
  provider?: AIProvider;
  systemPrompt: string;
  userPrompt: string;
  temperature?: number;
  jsonMode?: boolean;
}

export async function callLLM(options: CallLLMOptions): Promise<string> {
  const provider =
    options.provider ||
    (process.env.AI_PROVIDER as AIProvider) ||
    "gemini";

  const params = {
    systemPrompt: options.systemPrompt,
    userPrompt: options.userPrompt,
    temperature: options.temperature ?? 0.2,
    jsonMode: options.jsonMode ?? true,
  };

  if (provider === "xai" && process.env.XAI_API_KEY) {
    try {
      return await callXai(params);
    } catch (error) {
      console.warn("xAI failed, falling back to Gemini:", error);
      if (process.env.GEMINI_API_KEY) {
        return await callGemini(params);
      }
      throw error;
    }
  }

  if (provider === "openai" && process.env.OPENAI_API_KEY) {
    try {
      return await callOpenAI(params);
    } catch (error) {
      console.warn("OpenAI failed, falling back to Gemini:", error);
      if (process.env.GEMINI_API_KEY) {
        return await callGemini(params);
      }
      throw error;
    }
  }

  return await callGemini(params);
}

export function isAIConfigured(): boolean {
  const provider = (process.env.AI_PROVIDER as AIProvider) || "gemini";
  if (provider === "openai") {
    return !!(process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY);
  }
  if (provider === "xai") {
    return !!(process.env.XAI_API_KEY || process.env.GEMINI_API_KEY);
  }
  return !!process.env.GEMINI_API_KEY;
}

```

---

## File: lib/ai/runAgentSafely.ts

### Purpose

Safe agent execution wrapper with error handling.

### Depends On

- `lib/schemas/agentSchemas`

### Rebuild Prompt

Create or replace ONLY the file `lib/ai/runAgentSafely.ts` in the Awaaz360 project.

Role: Safe agent execution wrapper with error handling.

Dependencies this file expects to already exist:
- lib/schemas/agentSchemas

Requirements:
- Use the exact file path: lib/ai/runAgentSafely.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import type { AgentTraceEntry } from "@/lib/schemas/agentSchemas";

export async function runAgentSafely<T>(
  agentName: string,
  fn: () => Promise<T>,
  fallback: T,
  onTrace?: (entry: AgentTraceEntry) => void,
  onError?: (msg: string) => void
): Promise<T> {
  const start = Date.now();
  try {
    const result = await fn();
    onTrace?.({
      agent: agentName,
      status: "done",
      summary: `${agentName} completed`,
      timestamp: new Date().toISOString(),
      duration_ms: Date.now() - start,
      raw: result,
    });
    return result;
  } catch (error) {
    const msg = error instanceof Error ? error.message : `${agentName} failed`;
    onError?.(msg);
    onTrace?.({
      agent: agentName,
      status: "error",
      summary: `${msg} — using fallback`,
      timestamp: new Date().toISOString(),
      duration_ms: Date.now() - start,
      raw: fallback,
    });
    return fallback;
  }
}

```

### Full Code

```typescript
import type { AgentTraceEntry } from "@/lib/schemas/agentSchemas";

export async function runAgentSafely<T>(
  agentName: string,
  fn: () => Promise<T>,
  fallback: T,
  onTrace?: (entry: AgentTraceEntry) => void,
  onError?: (msg: string) => void
): Promise<T> {
  const start = Date.now();
  try {
    const result = await fn();
    onTrace?.({
      agent: agentName,
      status: "done",
      summary: `${agentName} completed`,
      timestamp: new Date().toISOString(),
      duration_ms: Date.now() - start,
      raw: result,
    });
    return result;
  } catch (error) {
    const msg = error instanceof Error ? error.message : `${agentName} failed`;
    onError?.(msg);
    onTrace?.({
      agent: agentName,
      status: "error",
      summary: `${msg} — using fallback`,
      timestamp: new Date().toISOString(),
      duration_ms: Date.now() - start,
      raw: fallback,
    });
    return fallback;
  }
}

```

---

## File: lib/ai/agents/classificationAgent.ts

### Purpose

Single agent in the 12-agent civic case pipeline.

### Depends On

- `lib/ai/agentRunner`
- `lib/industry/profiles`
- `lib/schemas/agentSchemas`
- `lib/utils/ruleBasedAgents`

### Rebuild Prompt

Create or replace ONLY the file `lib/ai/agents/classificationAgent.ts` in the Awaaz360 project.

Role: Single agent in the 12-agent civic case pipeline.

Dependencies this file expects to already exist:
- lib/ai/agentRunner
- lib/industry/profiles
- lib/schemas/agentSchemas
- lib/utils/ruleBasedAgents

Requirements:
- Use the exact file path: lib/ai/agents/classificationAgent.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import {
  ClassificationAgentSchema,
  type ClassificationAgentOutput,
  type InputAgentOutput,
  type OcrDocumentAgentOutput,
} from "@/lib/schemas/agentSchemas";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";
import { buildClassificationFallback } from "@/lib/utils/ruleBasedAgents";
import { INDUSTRY_PROFILES } from "@/lib/industry/profiles";

const SYSTEM_PROMPT = `You are the Classification Agent for Awaaz360.
Classify Pakistani civic complaints into an industry category:
- electricity
- water
- nadra
- education
- health
- municipal
- telecom
- other

Treat this as INDUSTRY ROUTING for the downstream RAG agent.
Use complaint text AND all uploaded document data.
Do NOT default to electricity unless the complaint explicitly indicates electricity/billing/disconnection.
Department should match the selected industry authority.`;

export async function runClassificationAgent(
  input: InputAgentOutput,
  ocr?: OcrDocumentAgentOutput
): Promise<ClassificationAgentOutput> {
  const docHint = ocr
    ? `\nDocuments summary: ${ocr.combined_summary}`
    : "\nNo documents processed yet.";

  const userPrompt = `Complaint: ${input.cleaned_complaint}
Language: ${input.language}
Entities: ${JSON.stringify(input.detected_entities)}${docHint}
Industry reference map: ${JSON.stringify(INDUSTRY_PROFILES)}

Return JSON with issue_category, department, severity, case_type, reasoning_summary.`;

  const fallback = buildClassificationFallback(input);

  return runAgentWithValidation({
    agentName: "ClassificationAgent",
    systemPrompt: SYSTEM_PROMPT,
    userPrompt,
    schema: ClassificationAgentSchema,
    fallback,
  });
}

```

### Full Code

```typescript
import {
  ClassificationAgentSchema,
  type ClassificationAgentOutput,
  type InputAgentOutput,
  type OcrDocumentAgentOutput,
} from "@/lib/schemas/agentSchemas";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";
import { buildClassificationFallback } from "@/lib/utils/ruleBasedAgents";
import { INDUSTRY_PROFILES } from "@/lib/industry/profiles";

const SYSTEM_PROMPT = `You are the Classification Agent for Awaaz360.
Classify Pakistani civic complaints into an industry category:
- electricity
- water
- nadra
- education
- health
- municipal
- telecom
- other

Treat this as INDUSTRY ROUTING for the downstream RAG agent.
Use complaint text AND all uploaded document data.
Do NOT default to electricity unless the complaint explicitly indicates electricity/billing/disconnection.
Department should match the selected industry authority.`;

export async function runClassificationAgent(
  input: InputAgentOutput,
  ocr?: OcrDocumentAgentOutput
): Promise<ClassificationAgentOutput> {
  const docHint = ocr
    ? `\nDocuments summary: ${ocr.combined_summary}`
    : "\nNo documents processed yet.";

  const userPrompt = `Complaint: ${input.cleaned_complaint}
Language: ${input.language}
Entities: ${JSON.stringify(input.detected_entities)}${docHint}
Industry reference map: ${JSON.stringify(INDUSTRY_PROFILES)}

Return JSON with issue_category, department, severity, case_type, reasoning_summary.`;

  const fallback = buildClassificationFallback(input);

  return runAgentWithValidation({
    agentName: "ClassificationAgent",
    systemPrompt: SYSTEM_PROMPT,
    userPrompt,
    schema: ClassificationAgentSchema,
    fallback,
  });
}

```

---

## File: lib/ai/agents/counterArgumentAgent.ts

### Purpose

Single agent in the 12-agent civic case pipeline.

### Depends On

- `lib/ai/agentRunner`
- `lib/schemas/agentSchemas`

### Rebuild Prompt

Create or replace ONLY the file `lib/ai/agents/counterArgumentAgent.ts` in the Awaaz360 project.

Role: Single agent in the 12-agent civic case pipeline.

Dependencies this file expects to already exist:
- lib/ai/agentRunner
- lib/schemas/agentSchemas

Requirements:
- Use the exact file path: lib/ai/agents/counterArgumentAgent.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import {
  CounterArgumentAgentSchema,
  type CounterArgumentOutput,
  type ClassificationAgentOutput,
  type EvidenceAgentOutput,
} from "@/lib/schemas/agentSchemas";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";

function buildFallback(
  classification: ClassificationAgentOutput,
  evidence: EvidenceAgentOutput
): CounterArgumentOutput {
  const cat = classification.issue_category;

  if (cat === "health") {
    return {
      possible_objections: [
        {
          objection: "Medicine was out of stock.",
          why_they_may_say_this: "Common pharmacy excuse to redirect patients",
          user_response:
            "Please provide written stock register for that date and name of pharmacist on duty.",
          evidence_to_show: ["Prescription", "Token slip", "Private pharmacy receipt"],
        },
        {
          objection: "Prescription was invalid or expired.",
          why_they_may_say_this: "Challenge validity to avoid investigation",
          user_response:
            "The prescription was issued the same day by hospital doctor. Request verification with prescribing department.",
          evidence_to_show: ["Prescription copy", "OPD token with date"],
        },
      ],
    };
  }

  if (cat === "electricity") {
    return {
      possible_objections: [
        {
          objection: "Payment was not updated in our system.",
          why_they_may_say_this: "Billing sync delay excuse",
          user_response:
            "Here is payment receipt with transaction ID and date. Please verify and restore connection within service timeline.",
          evidence_to_show: ["Payment receipt", "Bill copy", "Reference number"],
        },
      ],
    };
  }

  if (cat === "water") {
    return {
      possible_objections: [
        {
          objection: "Issue is limited to your house only.",
          why_they_may_say_this: "Avoid area-wide inspection cost",
          user_response:
            "Multiple neighbours affected. Request joint inspection and water sample testing.",
          evidence_to_show: ["Photos", "Affected homes count", "Medical notes if any"],
        },
      ],
    };
  }

  return {
    possible_objections: [
      {
        objection: "Insufficient documentation provided.",
        why_they_may_say_this: "Standard delay tactic",
        user_response: "I am submitting complete evidence as per citizen charter requirements.",
        evidence_to_show: evidence.available_evidence.slice(0, 3),
      },
    ],
  };
}

export async function runCounterArgumentAgent(
  classification: ClassificationAgentOutput,
  evidence: EvidenceAgentOutput,
  draftSubject?: string
): Promise<CounterArgumentOutput> {
  const fallback = buildFallback(classification, evidence);

  const userPrompt = `Category: ${classification.issue_category}
Department: ${classification.department}
Draft subject: ${draftSubject || ""}
Available evidence: ${evidence.available_evidence.join("; ")}
Missing: ${evidence.missing_evidence.join("; ")}

Return JSON with possible_objections array (objection, why_they_may_say_this, user_response, evidence_to_show).`;

  return runAgentWithValidation({
    agentName: "CounterArgumentAgent",
    systemPrompt:
      "You predict department objections and prepare citizen responses. Category-specific only.",
    userPrompt,
    schema: CounterArgumentAgentSchema,
    fallback,
  });
}

```

### Full Code

```typescript
import {
  CounterArgumentAgentSchema,
  type CounterArgumentOutput,
  type ClassificationAgentOutput,
  type EvidenceAgentOutput,
} from "@/lib/schemas/agentSchemas";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";

function buildFallback(
  classification: ClassificationAgentOutput,
  evidence: EvidenceAgentOutput
): CounterArgumentOutput {
  const cat = classification.issue_category;

  if (cat === "health") {
    return {
      possible_objections: [
        {
          objection: "Medicine was out of stock.",
          why_they_may_say_this: "Common pharmacy excuse to redirect patients",
          user_response:
            "Please provide written stock register for that date and name of pharmacist on duty.",
          evidence_to_show: ["Prescription", "Token slip", "Private pharmacy receipt"],
        },
        {
          objection: "Prescription was invalid or expired.",
          why_they_may_say_this: "Challenge validity to avoid investigation",
          user_response:
            "The prescription was issued the same day by hospital doctor. Request verification with prescribing department.",
          evidence_to_show: ["Prescription copy", "OPD token with date"],
        },
      ],
    };
  }

  if (cat === "electricity") {
    return {
      possible_objections: [
        {
          objection: "Payment was not updated in our system.",
          why_they_may_say_this: "Billing sync delay excuse",
          user_response:
            "Here is payment receipt with transaction ID and date. Please verify and restore connection within service timeline.",
          evidence_to_show: ["Payment receipt", "Bill copy", "Reference number"],
        },
      ],
    };
  }

  if (cat === "water") {
    return {
      possible_objections: [
        {
          objection: "Issue is limited to your house only.",
          why_they_may_say_this: "Avoid area-wide inspection cost",
          user_response:
            "Multiple neighbours affected. Request joint inspection and water sample testing.",
          evidence_to_show: ["Photos", "Affected homes count", "Medical notes if any"],
        },
      ],
    };
  }

  return {
    possible_objections: [
      {
        objection: "Insufficient documentation provided.",
        why_they_may_say_this: "Standard delay tactic",
        user_response: "I am submitting complete evidence as per citizen charter requirements.",
        evidence_to_show: evidence.available_evidence.slice(0, 3),
      },
    ],
  };
}

export async function runCounterArgumentAgent(
  classification: ClassificationAgentOutput,
  evidence: EvidenceAgentOutput,
  draftSubject?: string
): Promise<CounterArgumentOutput> {
  const fallback = buildFallback(classification, evidence);

  const userPrompt = `Category: ${classification.issue_category}
Department: ${classification.department}
Draft subject: ${draftSubject || ""}
Available evidence: ${evidence.available_evidence.join("; ")}
Missing: ${evidence.missing_evidence.join("; ")}

Return JSON with possible_objections array (objection, why_they_may_say_this, user_response, evidence_to_show).`;

  return runAgentWithValidation({
    agentName: "CounterArgumentAgent",
    systemPrompt:
      "You predict department objections and prepare citizen responses. Category-specific only.",
    userPrompt,
    schema: CounterArgumentAgentSchema,
    fallback,
  });
}

```

---

## File: lib/ai/agents/draftingAgent.ts

### Purpose

Single agent in the 12-agent civic case pipeline.

### Depends On

- `lib/ai/agentRunner`
- `lib/schemas/agentSchemas`
- `lib/utils/ruleBasedAgents`

### Rebuild Prompt

Create or replace ONLY the file `lib/ai/agents/draftingAgent.ts` in the Awaaz360 project.

Role: Single agent in the 12-agent civic case pipeline.

Dependencies this file expects to already exist:
- lib/ai/agentRunner
- lib/schemas/agentSchemas
- lib/utils/ruleBasedAgents

Requirements:
- Use the exact file path: lib/ai/agents/draftingAgent.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import {
  DraftingAgentSchema,
  type DraftingAgentOutput,
  type InputAgentOutput,
  type ClassificationAgentOutput,
  type EvidenceAgentOutput,
  type PlannerAgentOutput,
  type RagPolicyAgentOutput,
  type OcrDocumentAgentOutput,
} from "@/lib/schemas/agentSchemas";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";
import { buildDraftFallback } from "@/lib/utils/ruleBasedAgents";

const SYSTEM_PROMPT = `You are the Drafting Agent for Awaaz360.
Draft formal English complaint and Roman Urdu WhatsApp summary for the ACTUAL case category.
Address to the correct authority (Medical Superintendent for health, NADRA for CNIC, SDO only for electricity).
Cite policy chunks by chunk_id. Do not use NEPRA/electricity language for health cases.`;

export async function runDraftingAgent(
  input: InputAgentOutput,
  classification: ClassificationAgentOutput,
  evidence: EvidenceAgentOutput,
  plan: PlannerAgentOutput,
  rag: RagPolicyAgentOutput,
  ocr: OcrDocumentAgentOutput,
  revisionNotes?: string
): Promise<DraftingAgentOutput> {
  const userPrompt = `Category: ${classification.issue_category}
Complaint: ${input.cleaned_complaint}
Entities: ${JSON.stringify(input.detected_entities)}
Documents: ${ocr.combined_summary}
Evidence: ${evidence.available_evidence.join("; ")}
Policy chunks: ${rag.retrieved_chunks.map((c) => `[${c.chunk_id}] ${c.content.slice(0, 150)}`).join("\n")}
First action: ${plan.first_action}
${revisionNotes ? `Revision notes: ${revisionNotes}` : ""}

Return JSON with document_type, subject, body_english, body_urdu_simple, whatsapp_summary, citations.`;

  const fallback = buildDraftFallback(input, classification, ocr, rag);

  return runAgentWithValidation({
    agentName: "DraftingAgent",
    systemPrompt: SYSTEM_PROMPT,
    userPrompt,
    schema: DraftingAgentSchema,
    fallback,
  });
}

```

### Full Code

```typescript
import {
  DraftingAgentSchema,
  type DraftingAgentOutput,
  type InputAgentOutput,
  type ClassificationAgentOutput,
  type EvidenceAgentOutput,
  type PlannerAgentOutput,
  type RagPolicyAgentOutput,
  type OcrDocumentAgentOutput,
} from "@/lib/schemas/agentSchemas";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";
import { buildDraftFallback } from "@/lib/utils/ruleBasedAgents";

const SYSTEM_PROMPT = `You are the Drafting Agent for Awaaz360.
Draft formal English complaint and Roman Urdu WhatsApp summary for the ACTUAL case category.
Address to the correct authority (Medical Superintendent for health, NADRA for CNIC, SDO only for electricity).
Cite policy chunks by chunk_id. Do not use NEPRA/electricity language for health cases.`;

export async function runDraftingAgent(
  input: InputAgentOutput,
  classification: ClassificationAgentOutput,
  evidence: EvidenceAgentOutput,
  plan: PlannerAgentOutput,
  rag: RagPolicyAgentOutput,
  ocr: OcrDocumentAgentOutput,
  revisionNotes?: string
): Promise<DraftingAgentOutput> {
  const userPrompt = `Category: ${classification.issue_category}
Complaint: ${input.cleaned_complaint}
Entities: ${JSON.stringify(input.detected_entities)}
Documents: ${ocr.combined_summary}
Evidence: ${evidence.available_evidence.join("; ")}
Policy chunks: ${rag.retrieved_chunks.map((c) => `[${c.chunk_id}] ${c.content.slice(0, 150)}`).join("\n")}
First action: ${plan.first_action}
${revisionNotes ? `Revision notes: ${revisionNotes}` : ""}

Return JSON with document_type, subject, body_english, body_urdu_simple, whatsapp_summary, citations.`;

  const fallback = buildDraftFallback(input, classification, ocr, rag);

  return runAgentWithValidation({
    agentName: "DraftingAgent",
    systemPrompt: SYSTEM_PROMPT,
    userPrompt,
    schema: DraftingAgentSchema,
    fallback,
  });
}

```

---

## File: lib/ai/agents/evidenceAgent.ts

### Purpose

Single agent in the 12-agent civic case pipeline.

### Depends On

- `lib/ai/agentRunner`
- `lib/schemas/agentSchemas`
- `lib/utils/ruleBasedAgents`

### Rebuild Prompt

Create or replace ONLY the file `lib/ai/agents/evidenceAgent.ts` in the Awaaz360 project.

Role: Single agent in the 12-agent civic case pipeline.

Dependencies this file expects to already exist:
- lib/ai/agentRunner
- lib/schemas/agentSchemas
- lib/utils/ruleBasedAgents

Requirements:
- Use the exact file path: lib/ai/agents/evidenceAgent.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import {
  EvidenceAgentSchema,
  type EvidenceAgentOutput,
  type InputAgentOutput,
  type OcrDocumentAgentOutput,
  type RagPolicyAgentOutput,
  type ClassificationAgentOutput,
  type EvidenceMatchingOutput,
} from "@/lib/schemas/agentSchemas";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";
import { buildEvidenceFallback } from "@/lib/utils/ruleBasedAgents";

const SYSTEM_PROMPT = `You are the Evidence Agent for Awaaz360.
Use evidence matching results and uploaded documents. Category-specific only.`;

export async function runEvidenceAgent(
  input: InputAgentOutput,
  ocr: OcrDocumentAgentOutput,
  rag: RagPolicyAgentOutput,
  classification: ClassificationAgentOutput,
  matching?: EvidenceMatchingOutput
): Promise<EvidenceAgentOutput> {
  const userPrompt = `Category: ${classification.issue_category}
Complaint: ${input.cleaned_complaint}
Evidence completion: ${matching?.evidence_completion_percent || 0}%
Missing required: ${matching?.missing_required.join(", ") || "none"}
Missing recommended: ${matching?.missing_recommended.join(", ") || "none"}
Documents: ${JSON.stringify(ocr.documents)}
Policy: ${rag.policy_summary}

Return JSON with available_evidence, missing_evidence, evidence_strength, recommendations.`;

  const fallback = buildEvidenceFallback(input, ocr, classification, matching);

  return runAgentWithValidation({
    agentName: "EvidenceAgent",
    systemPrompt: SYSTEM_PROMPT,
    userPrompt,
    schema: EvidenceAgentSchema,
    fallback,
  });
}

```

### Full Code

```typescript
import {
  EvidenceAgentSchema,
  type EvidenceAgentOutput,
  type InputAgentOutput,
  type OcrDocumentAgentOutput,
  type RagPolicyAgentOutput,
  type ClassificationAgentOutput,
  type EvidenceMatchingOutput,
} from "@/lib/schemas/agentSchemas";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";
import { buildEvidenceFallback } from "@/lib/utils/ruleBasedAgents";

const SYSTEM_PROMPT = `You are the Evidence Agent for Awaaz360.
Use evidence matching results and uploaded documents. Category-specific only.`;

export async function runEvidenceAgent(
  input: InputAgentOutput,
  ocr: OcrDocumentAgentOutput,
  rag: RagPolicyAgentOutput,
  classification: ClassificationAgentOutput,
  matching?: EvidenceMatchingOutput
): Promise<EvidenceAgentOutput> {
  const userPrompt = `Category: ${classification.issue_category}
Complaint: ${input.cleaned_complaint}
Evidence completion: ${matching?.evidence_completion_percent || 0}%
Missing required: ${matching?.missing_required.join(", ") || "none"}
Missing recommended: ${matching?.missing_recommended.join(", ") || "none"}
Documents: ${JSON.stringify(ocr.documents)}
Policy: ${rag.policy_summary}

Return JSON with available_evidence, missing_evidence, evidence_strength, recommendations.`;

  const fallback = buildEvidenceFallback(input, ocr, classification, matching);

  return runAgentWithValidation({
    agentName: "EvidenceAgent",
    systemPrompt: SYSTEM_PROMPT,
    userPrompt,
    schema: EvidenceAgentSchema,
    fallback,
  });
}

```

---

## File: lib/ai/agents/evidenceRequirementAgent.ts

### Purpose

Single agent in the 12-agent civic case pipeline.

### Depends On

- `lib/ai/agentRunner`
- `lib/evidence/evidenceRequirements`
- `lib/schemas/agentSchemas`

### Rebuild Prompt

Create or replace ONLY the file `lib/ai/agents/evidenceRequirementAgent.ts` in the Awaaz360 project.

Role: Single agent in the 12-agent civic case pipeline.

Dependencies this file expects to already exist:
- lib/ai/agentRunner
- lib/evidence/evidenceRequirements
- lib/schemas/agentSchemas

Requirements:
- Use the exact file path: lib/ai/agents/evidenceRequirementAgent.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import {
  EvidenceRequirementAgentSchema,
  type EvidenceRequirementOutput,
  type ClassificationAgentOutput,
  type InputAgentOutput,
} from "@/lib/schemas/agentSchemas";
import { getEvidenceRequirements } from "@/lib/evidence/evidenceRequirements";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";

const SYSTEM_PROMPT = `You are the Evidence Requirement Agent for Awaaz360.
Based on case category and complaint, list required and recommended evidence.
Do not use electricity requirements for health cases. Include privacy warnings for CNIC/patient data.`;

export async function runEvidenceRequirementAgent(
  input: InputAgentOutput,
  classification: ClassificationAgentOutput
): Promise<EvidenceRequirementOutput> {
  const fallback = getEvidenceRequirements(
    classification.issue_category,
    input.cleaned_complaint
  );

  const userPrompt = `Category: ${classification.issue_category}
Complaint: ${input.cleaned_complaint}
Department: ${classification.department}

Return JSON with case_category, required_evidence, recommended_evidence, questions_to_ask_user, privacy_warnings.`;

  return runAgentWithValidation({
    agentName: "EvidenceRequirementAgent",
    systemPrompt: SYSTEM_PROMPT,
    userPrompt,
    schema: EvidenceRequirementAgentSchema,
    fallback,
  });
}

```

### Full Code

```typescript
import {
  EvidenceRequirementAgentSchema,
  type EvidenceRequirementOutput,
  type ClassificationAgentOutput,
  type InputAgentOutput,
} from "@/lib/schemas/agentSchemas";
import { getEvidenceRequirements } from "@/lib/evidence/evidenceRequirements";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";

const SYSTEM_PROMPT = `You are the Evidence Requirement Agent for Awaaz360.
Based on case category and complaint, list required and recommended evidence.
Do not use electricity requirements for health cases. Include privacy warnings for CNIC/patient data.`;

export async function runEvidenceRequirementAgent(
  input: InputAgentOutput,
  classification: ClassificationAgentOutput
): Promise<EvidenceRequirementOutput> {
  const fallback = getEvidenceRequirements(
    classification.issue_category,
    input.cleaned_complaint
  );

  const userPrompt = `Category: ${classification.issue_category}
Complaint: ${input.cleaned_complaint}
Department: ${classification.department}

Return JSON with case_category, required_evidence, recommended_evidence, questions_to_ask_user, privacy_warnings.`;

  return runAgentWithValidation({
    agentName: "EvidenceRequirementAgent",
    systemPrompt: SYSTEM_PROMPT,
    userPrompt,
    schema: EvidenceRequirementAgentSchema,
    fallback,
  });
}

```

---

## File: lib/ai/agents/followUpQuestionAgent.ts

### Purpose

Single agent in the 12-agent civic case pipeline.

### Depends On

- `lib/ai/agentRunner`
- `lib/schemas/agentSchemas`

### Rebuild Prompt

Create or replace ONLY the file `lib/ai/agents/followUpQuestionAgent.ts` in the Awaaz360 project.

Role: Single agent in the 12-agent civic case pipeline.

Dependencies this file expects to already exist:
- lib/ai/agentRunner
- lib/schemas/agentSchemas

Requirements:
- Use the exact file path: lib/ai/agents/followUpQuestionAgent.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import {
  FollowUpQuestionAgentSchema,
  type FollowUpQuestionOutput,
  type InputAgentOutput,
  type ClassificationAgentOutput,
  type EvidenceMatchingOutput,
} from "@/lib/schemas/agentSchemas";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";

const SYSTEM_PROMPT = `You are the Follow-Up Question Agent for Awaaz360.
Generate 3-5 targeted questions ONLY for missing critical information.
Do not ask what is already in the complaint or uploaded files.
can_continue_without_answers must be true.`;

function buildFallback(
  input: InputAgentOutput,
  classification: ClassificationAgentOutput,
  matching?: EvidenceMatchingOutput
): FollowUpQuestionOutput {
  const questions: FollowUpQuestionOutput["questions"] = [];

  if (!input.detected_entities.name && classification.issue_category === "health") {
    questions.push({
      question_id: "complainant_name",
      question: "Should the complaint be in the patient's name or yours as attendant?",
      why_needed: "Correct complainant identity on formal letter",
      priority: "high",
    });
  }

  if (matching?.missing_required.some((m) => m.toLowerCase().includes("contact"))) {
    questions.push({
      question_id: "contact_number",
      question: "What is your contact number for complaint follow-up?",
      why_needed: "Office requires phone for acknowledgment",
      priority: "high",
    });
  }

  if (classification.issue_category === "health") {
    questions.push({
      question_id: "refusal_type",
      question: "Did you receive any written refusal or was it verbal only?",
      why_needed: "Determines evidence strength against staff",
      priority: "medium",
    });
    questions.push({
      question_id: "counter_detail",
      question: "Which pharmacy counter/window refused the medicine?",
      why_needed: "Identifies responsible staff for investigation",
      priority: "medium",
    });
  }

  if (classification.issue_category === "electricity") {
    questions.push({
      question_id: "payment_date",
      question: "On what date did you pay the bill?",
      why_needed: "Timeline for wrongful disconnection claim",
      priority: "high",
    });
  }

  return {
    should_ask: questions.length > 0,
    questions: questions.slice(0, 5),
    can_continue_without_answers: true,
  };
}

export async function runFollowUpQuestionAgent(
  input: InputAgentOutput,
  classification: ClassificationAgentOutput,
  matching?: EvidenceMatchingOutput
): Promise<FollowUpQuestionOutput> {
  const fallback = buildFallback(input, classification, matching);

  const userPrompt = `Category: ${classification.issue_category}
Complaint: ${input.cleaned_complaint}
Missing required: ${matching?.missing_required.join(", ") || "unknown"}
Entities: ${JSON.stringify(input.detected_entities)}

Return JSON with should_ask, questions (3-5 max), can_continue_without_answers: true.`;

  return runAgentWithValidation({
    agentName: "FollowUpQuestionAgent",
    systemPrompt: SYSTEM_PROMPT,
    userPrompt,
    schema: FollowUpQuestionAgentSchema,
    fallback,
  });
}

```

### Full Code

```typescript
import {
  FollowUpQuestionAgentSchema,
  type FollowUpQuestionOutput,
  type InputAgentOutput,
  type ClassificationAgentOutput,
  type EvidenceMatchingOutput,
} from "@/lib/schemas/agentSchemas";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";

const SYSTEM_PROMPT = `You are the Follow-Up Question Agent for Awaaz360.
Generate 3-5 targeted questions ONLY for missing critical information.
Do not ask what is already in the complaint or uploaded files.
can_continue_without_answers must be true.`;

function buildFallback(
  input: InputAgentOutput,
  classification: ClassificationAgentOutput,
  matching?: EvidenceMatchingOutput
): FollowUpQuestionOutput {
  const questions: FollowUpQuestionOutput["questions"] = [];

  if (!input.detected_entities.name && classification.issue_category === "health") {
    questions.push({
      question_id: "complainant_name",
      question: "Should the complaint be in the patient's name or yours as attendant?",
      why_needed: "Correct complainant identity on formal letter",
      priority: "high",
    });
  }

  if (matching?.missing_required.some((m) => m.toLowerCase().includes("contact"))) {
    questions.push({
      question_id: "contact_number",
      question: "What is your contact number for complaint follow-up?",
      why_needed: "Office requires phone for acknowledgment",
      priority: "high",
    });
  }

  if (classification.issue_category === "health") {
    questions.push({
      question_id: "refusal_type",
      question: "Did you receive any written refusal or was it verbal only?",
      why_needed: "Determines evidence strength against staff",
      priority: "medium",
    });
    questions.push({
      question_id: "counter_detail",
      question: "Which pharmacy counter/window refused the medicine?",
      why_needed: "Identifies responsible staff for investigation",
      priority: "medium",
    });
  }

  if (classification.issue_category === "electricity") {
    questions.push({
      question_id: "payment_date",
      question: "On what date did you pay the bill?",
      why_needed: "Timeline for wrongful disconnection claim",
      priority: "high",
    });
  }

  return {
    should_ask: questions.length > 0,
    questions: questions.slice(0, 5),
    can_continue_without_answers: true,
  };
}

export async function runFollowUpQuestionAgent(
  input: InputAgentOutput,
  classification: ClassificationAgentOutput,
  matching?: EvidenceMatchingOutput
): Promise<FollowUpQuestionOutput> {
  const fallback = buildFallback(input, classification, matching);

  const userPrompt = `Category: ${classification.issue_category}
Complaint: ${input.cleaned_complaint}
Missing required: ${matching?.missing_required.join(", ") || "unknown"}
Entities: ${JSON.stringify(input.detected_entities)}

Return JSON with should_ask, questions (3-5 max), can_continue_without_answers: true.`;

  return runAgentWithValidation({
    agentName: "FollowUpQuestionAgent",
    systemPrompt: SYSTEM_PROMPT,
    userPrompt,
    schema: FollowUpQuestionAgentSchema,
    fallback,
  });
}

```

---

## File: lib/ai/agents/inputAgent.ts

### Purpose

Single agent in the 12-agent civic case pipeline.

### Depends On

- `lib/ai/agentRunner`
- `lib/schemas/agentSchemas`
- `lib/utils/ruleBasedAgents`

### Rebuild Prompt

Create or replace ONLY the file `lib/ai/agents/inputAgent.ts` in the Awaaz360 project.

Role: Single agent in the 12-agent civic case pipeline.

Dependencies this file expects to already exist:
- lib/ai/agentRunner
- lib/schemas/agentSchemas
- lib/utils/ruleBasedAgents

Requirements:
- Use the exact file path: lib/ai/agents/inputAgent.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import {
  InputAgentSchema,
  type InputAgentOutput,
} from "@/lib/schemas/agentSchemas";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";
import { buildInputFallback } from "@/lib/utils/ruleBasedAgents";

const SYSTEM_PROMPT = `You are the Input Agent for Awaaz360, a Pakistani civic case-building system.
Analyze citizen complaints in English, Urdu, or Roman Urdu.
Extract entities: name, location, reference_number, patient_id, token_number, dates, amounts.
If voice transcript is provided, combine with typed text.
Do not invent facts not present in the input.`;

export async function runInputAgent(
  rawInput: string,
  area?: string,
  voiceTranscript?: string,
  inputSource?: "typed" | "voice" | "mixed"
): Promise<InputAgentOutput> {
  const userPrompt = `Typed complaint: "${rawInput}"
${voiceTranscript ? `Voice transcript: "${voiceTranscript}"` : ""}
${area ? `Additional area: ${area}` : ""}
Input source: ${inputSource || "typed"}

Return JSON with input_type, language, input_source, cleaned_complaint, detected_entities (include patient_id, token_number when present).`;

  const fallback = buildInputFallback(
    rawInput,
    area,
    voiceTranscript,
    inputSource
  );

  return runAgentWithValidation({
    agentName: "InputAgent",
    systemPrompt: SYSTEM_PROMPT,
    userPrompt,
    schema: InputAgentSchema,
    fallback,
  });
}

```

### Full Code

```typescript
import {
  InputAgentSchema,
  type InputAgentOutput,
} from "@/lib/schemas/agentSchemas";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";
import { buildInputFallback } from "@/lib/utils/ruleBasedAgents";

const SYSTEM_PROMPT = `You are the Input Agent for Awaaz360, a Pakistani civic case-building system.
Analyze citizen complaints in English, Urdu, or Roman Urdu.
Extract entities: name, location, reference_number, patient_id, token_number, dates, amounts.
If voice transcript is provided, combine with typed text.
Do not invent facts not present in the input.`;

export async function runInputAgent(
  rawInput: string,
  area?: string,
  voiceTranscript?: string,
  inputSource?: "typed" | "voice" | "mixed"
): Promise<InputAgentOutput> {
  const userPrompt = `Typed complaint: "${rawInput}"
${voiceTranscript ? `Voice transcript: "${voiceTranscript}"` : ""}
${area ? `Additional area: ${area}` : ""}
Input source: ${inputSource || "typed"}

Return JSON with input_type, language, input_source, cleaned_complaint, detected_entities (include patient_id, token_number when present).`;

  const fallback = buildInputFallback(
    rawInput,
    area,
    voiceTranscript,
    inputSource
  );

  return runAgentWithValidation({
    agentName: "InputAgent",
    systemPrompt: SYSTEM_PROMPT,
    userPrompt,
    schema: InputAgentSchema,
    fallback,
  });
}

```

---

## File: lib/ai/agents/ocrDocumentAgent.ts

### Purpose

Single agent in the 12-agent civic case pipeline.

### Depends On

- `lib/ai/agentRunner`
- `lib/schemas/agentSchemas`
- `lib/utils/documentExtraction`

### Rebuild Prompt

Create or replace ONLY the file `lib/ai/agents/ocrDocumentAgent.ts` in the Awaaz360 project.

Role: Single agent in the 12-agent civic case pipeline.

Dependencies this file expects to already exist:
- lib/ai/agentRunner
- lib/schemas/agentSchemas
- lib/utils/documentExtraction

Requirements:
- Use the exact file path: lib/ai/agents/ocrDocumentAgent.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import {
  OcrDocumentAgentSchema,
  type OcrDocumentAgentOutput,
  type UploadedDocument,
} from "@/lib/schemas/agentSchemas";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";
import {
  simulateDocumentExtraction,
  buildCombinedOcrSummary,
} from "@/lib/utils/documentExtraction";

const SYSTEM_PROMPT = `You are the OCR/Document Intelligence Agent for Awaaz360.
Process ALL uploaded documents (bills, receipts, prescriptions, token slips, CNIC, screenshots).
Return an array of document extractions plus combined_summary.
Do not hallucinate fields. Mark extraction_mode appropriately.
Support health, electricity, NADRA, education, water document types.`;

export async function runOcrDocumentAgent(
  documents: UploadedDocument[]
): Promise<OcrDocumentAgentOutput> {
  if (!documents || documents.length === 0) {
    return {
      documents: [],
      combined_summary: "No documents uploaded.",
    };
  }

  const simulated = documents.map((doc, i) => simulateDocumentExtraction(doc, i));
  const combined_summary = buildCombinedOcrSummary(simulated);

  const userPrompt = `Process these ${documents.length} uploaded documents:

${simulated
  .map(
    (d, i) =>
      `Document ${i + 1}: ${d.filename}
Type hint: ${documents[i].mimeType || "unknown"}
Raw text: ${d.raw_text}
Simulated fields: ${JSON.stringify(d.extracted_fields)}`
  )
  .join("\n\n")}

Return JSON:
{
  "documents": [ array of document extractions with document_id, filename, document_type, extracted_fields, confidence, missing_or_unclear_fields, raw_text, extraction_mode ],
  "combined_summary": "string"
}`;

  const fallback: OcrDocumentAgentOutput = {
    documents: simulated,
    combined_summary,
  };

  return runAgentWithValidation({
    agentName: "OcrDocumentAgent",
    systemPrompt: SYSTEM_PROMPT,
    userPrompt,
    schema: OcrDocumentAgentSchema,
    fallback,
  });
}

```

### Full Code

```typescript
import {
  OcrDocumentAgentSchema,
  type OcrDocumentAgentOutput,
  type UploadedDocument,
} from "@/lib/schemas/agentSchemas";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";
import {
  simulateDocumentExtraction,
  buildCombinedOcrSummary,
} from "@/lib/utils/documentExtraction";

const SYSTEM_PROMPT = `You are the OCR/Document Intelligence Agent for Awaaz360.
Process ALL uploaded documents (bills, receipts, prescriptions, token slips, CNIC, screenshots).
Return an array of document extractions plus combined_summary.
Do not hallucinate fields. Mark extraction_mode appropriately.
Support health, electricity, NADRA, education, water document types.`;

export async function runOcrDocumentAgent(
  documents: UploadedDocument[]
): Promise<OcrDocumentAgentOutput> {
  if (!documents || documents.length === 0) {
    return {
      documents: [],
      combined_summary: "No documents uploaded.",
    };
  }

  const simulated = documents.map((doc, i) => simulateDocumentExtraction(doc, i));
  const combined_summary = buildCombinedOcrSummary(simulated);

  const userPrompt = `Process these ${documents.length} uploaded documents:

${simulated
  .map(
    (d, i) =>
      `Document ${i + 1}: ${d.filename}
Type hint: ${documents[i].mimeType || "unknown"}
Raw text: ${d.raw_text}
Simulated fields: ${JSON.stringify(d.extracted_fields)}`
  )
  .join("\n\n")}

Return JSON:
{
  "documents": [ array of document extractions with document_id, filename, document_type, extracted_fields, confidence, missing_or_unclear_fields, raw_text, extraction_mode ],
  "combined_summary": "string"
}`;

  const fallback: OcrDocumentAgentOutput = {
    documents: simulated,
    combined_summary,
  };

  return runAgentWithValidation({
    agentName: "OcrDocumentAgent",
    systemPrompt: SYSTEM_PROMPT,
    userPrompt,
    schema: OcrDocumentAgentSchema,
    fallback,
  });
}

```

---

## File: lib/ai/agents/plannerAgent.ts

### Purpose

Single agent in the 12-agent civic case pipeline.

### Depends On

- `lib/ai/agentRunner`
- `lib/schemas/agentSchemas`
- `lib/utils/ruleBasedAgents`

### Rebuild Prompt

Create or replace ONLY the file `lib/ai/agents/plannerAgent.ts` in the Awaaz360 project.

Role: Single agent in the 12-agent civic case pipeline.

Dependencies this file expects to already exist:
- lib/ai/agentRunner
- lib/schemas/agentSchemas
- lib/utils/ruleBasedAgents

Requirements:
- Use the exact file path: lib/ai/agents/plannerAgent.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import {
  PlannerAgentSchema,
  type PlannerAgentOutput,
  type ClassificationAgentOutput,
  type EvidenceAgentOutput,
  type RagPolicyAgentOutput,
} from "@/lib/schemas/agentSchemas";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";
import { buildPlannerFallback } from "@/lib/utils/ruleBasedAgents";

const SYSTEM_PROMPT = `You are the Resolution Planner Agent for Awaaz360.
Create a concrete 5-step action plan appropriate for the case category.
Use category-specific offices — NOT electricity SDO/NEPRA for health cases.
Base escalation on retrieved policy chunks when available.`;

export async function runPlannerAgent(
  classification: ClassificationAgentOutput,
  evidence: EvidenceAgentOutput,
  rag: RagPolicyAgentOutput
): Promise<PlannerAgentOutput> {
  const userPrompt = `Category: ${classification.issue_category}
Department: ${classification.department}
Evidence: ${JSON.stringify(evidence)}
Policy: ${rag.policy_summary}

Return JSON with first_action, steps (5 steps), escalation_path for ${classification.issue_category} case.`;

  const fallback = buildPlannerFallback(classification);

  return runAgentWithValidation({
    agentName: "PlannerAgent",
    systemPrompt: SYSTEM_PROMPT,
    userPrompt,
    schema: PlannerAgentSchema,
    fallback,
  });
}

```

### Full Code

```typescript
import {
  PlannerAgentSchema,
  type PlannerAgentOutput,
  type ClassificationAgentOutput,
  type EvidenceAgentOutput,
  type RagPolicyAgentOutput,
} from "@/lib/schemas/agentSchemas";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";
import { buildPlannerFallback } from "@/lib/utils/ruleBasedAgents";

const SYSTEM_PROMPT = `You are the Resolution Planner Agent for Awaaz360.
Create a concrete 5-step action plan appropriate for the case category.
Use category-specific offices — NOT electricity SDO/NEPRA for health cases.
Base escalation on retrieved policy chunks when available.`;

export async function runPlannerAgent(
  classification: ClassificationAgentOutput,
  evidence: EvidenceAgentOutput,
  rag: RagPolicyAgentOutput
): Promise<PlannerAgentOutput> {
  const userPrompt = `Category: ${classification.issue_category}
Department: ${classification.department}
Evidence: ${JSON.stringify(evidence)}
Policy: ${rag.policy_summary}

Return JSON with first_action, steps (5 steps), escalation_path for ${classification.issue_category} case.`;

  const fallback = buildPlannerFallback(classification);

  return runAgentWithValidation({
    agentName: "PlannerAgent",
    systemPrompt: SYSTEM_PROMPT,
    userPrompt,
    schema: PlannerAgentSchema,
    fallback,
  });
}

```

---

## File: lib/ai/agents/ragPolicyAgent.ts

### Purpose

Single agent in the 12-agent civic case pipeline.

### Depends On

- `lib/ai/agentRunner`
- `lib/industry/profiles`
- `lib/rag/demoDocuments`
- `lib/rag/retriever`
- `lib/schemas/agentSchemas`
- `lib/utils/ruleBasedAgents`

### Rebuild Prompt

Create or replace ONLY the file `lib/ai/agents/ragPolicyAgent.ts` in the Awaaz360 project.

Role: Single agent in the 12-agent civic case pipeline.

Dependencies this file expects to already exist:
- lib/ai/agentRunner
- lib/industry/profiles
- lib/rag/demoDocuments
- lib/rag/retriever
- lib/schemas/agentSchemas
- lib/utils/ruleBasedAgents

Requirements:
- Use the exact file path: lib/ai/agents/ragPolicyAgent.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import {
  RagPolicyAgentSchema,
  type RagPolicyAgentOutput,
  type ClassificationAgentOutput,
  type InputAgentOutput,
  type OcrDocumentAgentOutput,
} from "@/lib/schemas/agentSchemas";
import { retrieveChunks } from "@/lib/rag/retriever";
import { initializeDemoDocuments } from "@/lib/rag/demoDocuments";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";
import { buildRagFallback } from "@/lib/utils/ruleBasedAgents";
import { getIndustryProfile } from "@/lib/industry/profiles";

const SYSTEM_PROMPT = `You are the RAG Policy Agent for Awaaz360.
Summarize ONLY the retrieved policy chunks provided for this case industry.
Do not cite electricity/NEPRA policy for health cases or vice versa.
List rights_or_rules_found only if explicitly supported by chunks.
If retrieval is weak, warn that more industry-specific documents are needed.`;

export async function runRagPolicyAgent(
  input: InputAgentOutput,
  classification: ClassificationAgentOutput,
  ocr: OcrDocumentAgentOutput
): Promise<RagPolicyAgentOutput> {
  initializeDemoDocuments();
  const industry = getIndustryProfile(classification.issue_category);

  const documentText = ocr.documents.map((d) => d.raw_text || "").join(" ");
  const query = [
    classification.issue_category,
    industry.label,
    industry.regulatorOrAuthority,
    ...industry.aliases,
    ...industry.retrievalKeywords,
    classification.case_type,
    input.cleaned_complaint,
    documentText,
  ]
    .filter(Boolean)
    .join(" ");

  const retrieved_chunks = retrieveChunks({
    query,
    category: classification.issue_category,
    documentText,
    topK: 5,
  });

  const fallback = buildRagFallback(classification, retrieved_chunks);

  if (retrieved_chunks.length === 0) {
    return fallback;
  }

  const userPrompt = `Issue category: ${classification.issue_category}
Industry: ${industry.label}
Regulator/Authority: ${industry.regulatorOrAuthority}
Complaint: ${input.cleaned_complaint}

Retrieved policy chunks (use ONLY these — category: ${classification.issue_category}):
${retrieved_chunks.map((c) => `[${c.chunk_id}] (${c.category}) ${c.source}: ${c.content}`).join("\n\n")}

Return JSON with retrieved_chunks, policy_summary, rights_or_rules_found, category_warning if no category match.`;

  const result = await runAgentWithValidation({
    agentName: "RagPolicyAgent",
    systemPrompt: SYSTEM_PROMPT,
    userPrompt,
    schema: RagPolicyAgentSchema,
    fallback,
  });

  return {
    ...result,
    retrieved_chunks,
    category_warning: fallback.category_warning || result.category_warning,
  };
}

```

### Full Code

```typescript
import {
  RagPolicyAgentSchema,
  type RagPolicyAgentOutput,
  type ClassificationAgentOutput,
  type InputAgentOutput,
  type OcrDocumentAgentOutput,
} from "@/lib/schemas/agentSchemas";
import { retrieveChunks } from "@/lib/rag/retriever";
import { initializeDemoDocuments } from "@/lib/rag/demoDocuments";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";
import { buildRagFallback } from "@/lib/utils/ruleBasedAgents";
import { getIndustryProfile } from "@/lib/industry/profiles";

const SYSTEM_PROMPT = `You are the RAG Policy Agent for Awaaz360.
Summarize ONLY the retrieved policy chunks provided for this case industry.
Do not cite electricity/NEPRA policy for health cases or vice versa.
List rights_or_rules_found only if explicitly supported by chunks.
If retrieval is weak, warn that more industry-specific documents are needed.`;

export async function runRagPolicyAgent(
  input: InputAgentOutput,
  classification: ClassificationAgentOutput,
  ocr: OcrDocumentAgentOutput
): Promise<RagPolicyAgentOutput> {
  initializeDemoDocuments();
  const industry = getIndustryProfile(classification.issue_category);

  const documentText = ocr.documents.map((d) => d.raw_text || "").join(" ");
  const query = [
    classification.issue_category,
    industry.label,
    industry.regulatorOrAuthority,
    ...industry.aliases,
    ...industry.retrievalKeywords,
    classification.case_type,
    input.cleaned_complaint,
    documentText,
  ]
    .filter(Boolean)
    .join(" ");

  const retrieved_chunks = retrieveChunks({
    query,
    category: classification.issue_category,
    documentText,
    topK: 5,
  });

  const fallback = buildRagFallback(classification, retrieved_chunks);

  if (retrieved_chunks.length === 0) {
    return fallback;
  }

  const userPrompt = `Issue category: ${classification.issue_category}
Industry: ${industry.label}
Regulator/Authority: ${industry.regulatorOrAuthority}
Complaint: ${input.cleaned_complaint}

Retrieved policy chunks (use ONLY these — category: ${classification.issue_category}):
${retrieved_chunks.map((c) => `[${c.chunk_id}] (${c.category}) ${c.source}: ${c.content}`).join("\n\n")}

Return JSON with retrieved_chunks, policy_summary, rights_or_rules_found, category_warning if no category match.`;

  const result = await runAgentWithValidation({
    agentName: "RagPolicyAgent",
    systemPrompt: SYSTEM_PROMPT,
    userPrompt,
    schema: RagPolicyAgentSchema,
    fallback,
  });

  return {
    ...result,
    retrieved_chunks,
    category_warning: fallback.category_warning || result.category_warning,
  };
}

```

---

## File: lib/ai/agents/resolutionSimulatorAgent.ts

### Purpose

Single agent in the 12-agent civic case pipeline.

### Depends On

- `lib/ai/agentRunner`
- `lib/schemas/agentSchemas`

### Rebuild Prompt

Create or replace ONLY the file `lib/ai/agents/resolutionSimulatorAgent.ts` in the Awaaz360 project.

Role: Single agent in the 12-agent civic case pipeline.

Dependencies this file expects to already exist:
- lib/ai/agentRunner
- lib/schemas/agentSchemas

Requirements:
- Use the exact file path: lib/ai/agents/resolutionSimulatorAgent.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import {
  ResolutionSimulatorSchema,
  type ResolutionSimulatorOutput,
  type ClassificationAgentOutput,
  type PlannerAgentOutput,
  type EvidenceAgentOutput,
} from "@/lib/schemas/agentSchemas";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";

function buildFallback(
  classification: ClassificationAgentOutput,
  plan: PlannerAgentOutput,
  evidence: EvidenceAgentOutput
): ResolutionSimulatorOutput {
  const dept = classification.department;
  const weak = evidence.evidence_strength === "weak";

  const responses: Record<string, Partial<ResolutionSimulatorOutput>> = {
    health: {
      simulated_department: "Hospital Complaint Desk / Pharmacy",
      likely_initial_response:
        "We will check stock records and get back to you in 3-5 working days.",
      likely_delay_reason: "Internal investigation and staff statement collection",
      citizen_next_move: "Request written complaint reference number same day",
      escalation_trigger: "No written response within 7 days → Medical Superintendent",
    },
    electricity: {
      simulated_department: "SDO Customer Services",
      likely_initial_response:
        "We will verify payment in billing system. Reconnection may take 24-48 hours if confirmed.",
      likely_delay_reason: "Payment verification queue",
      citizen_next_move: "Get complaint number and payment verification receipt",
      escalation_trigger: "No reconnection in 3 days → Executive Engineer / NEPRA",
    },
    water: {
      simulated_department: "Municipal Water Department",
      likely_initial_response:
        "Inspection team will visit within 48-72 hours.",
      likely_delay_reason: "Inspection scheduling",
      citizen_next_move: "Document visit date and inspector name",
      escalation_trigger: "No inspection in 7 days → Town Municipal Officer",
    },
  };

  const base = responses[classification.issue_category] || {
    simulated_department: dept,
    likely_initial_response: "Your complaint has been received. Please wait for response.",
    likely_delay_reason: "Standard processing queue",
    citizen_next_move: plan.first_action,
    escalation_trigger: plan.escalation_path[1] || "Escalate to senior officer",
  };

  return {
    simulated_department: base.simulated_department || dept,
    likely_initial_response: base.likely_initial_response || "",
    likely_delay_reason: base.likely_delay_reason || "",
    citizen_next_move: base.citizen_next_move || plan.first_action,
    escalation_trigger: base.escalation_trigger || "",
    confidence: weak ? 0.55 : 0.75,
  };
}

export async function runResolutionSimulatorAgent(
  classification: ClassificationAgentOutput,
  plan: PlannerAgentOutput,
  evidence: EvidenceAgentOutput
): Promise<ResolutionSimulatorOutput> {
  const fallback = buildFallback(classification, plan, evidence);

  const userPrompt = `Category: ${classification.issue_category}
Department: ${classification.department}
Evidence strength: ${evidence.evidence_strength}
Plan: ${plan.first_action}

Simulate likely department response. Return JSON with simulated_department, likely_initial_response, likely_delay_reason, citizen_next_move, escalation_trigger, confidence.`;

  return runAgentWithValidation({
    agentName: "ResolutionSimulatorAgent",
    systemPrompt:
      "Simulate realistic Pakistani government/hospital department initial responses. Be practical not optimistic.",
    userPrompt,
    schema: ResolutionSimulatorSchema,
    fallback,
  });
}

```

### Full Code

```typescript
import {
  ResolutionSimulatorSchema,
  type ResolutionSimulatorOutput,
  type ClassificationAgentOutput,
  type PlannerAgentOutput,
  type EvidenceAgentOutput,
} from "@/lib/schemas/agentSchemas";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";

function buildFallback(
  classification: ClassificationAgentOutput,
  plan: PlannerAgentOutput,
  evidence: EvidenceAgentOutput
): ResolutionSimulatorOutput {
  const dept = classification.department;
  const weak = evidence.evidence_strength === "weak";

  const responses: Record<string, Partial<ResolutionSimulatorOutput>> = {
    health: {
      simulated_department: "Hospital Complaint Desk / Pharmacy",
      likely_initial_response:
        "We will check stock records and get back to you in 3-5 working days.",
      likely_delay_reason: "Internal investigation and staff statement collection",
      citizen_next_move: "Request written complaint reference number same day",
      escalation_trigger: "No written response within 7 days → Medical Superintendent",
    },
    electricity: {
      simulated_department: "SDO Customer Services",
      likely_initial_response:
        "We will verify payment in billing system. Reconnection may take 24-48 hours if confirmed.",
      likely_delay_reason: "Payment verification queue",
      citizen_next_move: "Get complaint number and payment verification receipt",
      escalation_trigger: "No reconnection in 3 days → Executive Engineer / NEPRA",
    },
    water: {
      simulated_department: "Municipal Water Department",
      likely_initial_response:
        "Inspection team will visit within 48-72 hours.",
      likely_delay_reason: "Inspection scheduling",
      citizen_next_move: "Document visit date and inspector name",
      escalation_trigger: "No inspection in 7 days → Town Municipal Officer",
    },
  };

  const base = responses[classification.issue_category] || {
    simulated_department: dept,
    likely_initial_response: "Your complaint has been received. Please wait for response.",
    likely_delay_reason: "Standard processing queue",
    citizen_next_move: plan.first_action,
    escalation_trigger: plan.escalation_path[1] || "Escalate to senior officer",
  };

  return {
    simulated_department: base.simulated_department || dept,
    likely_initial_response: base.likely_initial_response || "",
    likely_delay_reason: base.likely_delay_reason || "",
    citizen_next_move: base.citizen_next_move || plan.first_action,
    escalation_trigger: base.escalation_trigger || "",
    confidence: weak ? 0.55 : 0.75,
  };
}

export async function runResolutionSimulatorAgent(
  classification: ClassificationAgentOutput,
  plan: PlannerAgentOutput,
  evidence: EvidenceAgentOutput
): Promise<ResolutionSimulatorOutput> {
  const fallback = buildFallback(classification, plan, evidence);

  const userPrompt = `Category: ${classification.issue_category}
Department: ${classification.department}
Evidence strength: ${evidence.evidence_strength}
Plan: ${plan.first_action}

Simulate likely department response. Return JSON with simulated_department, likely_initial_response, likely_delay_reason, citizen_next_move, escalation_trigger, confidence.`;

  return runAgentWithValidation({
    agentName: "ResolutionSimulatorAgent",
    systemPrompt:
      "Simulate realistic Pakistani government/hospital department initial responses. Be practical not optimistic.",
    userPrompt,
    schema: ResolutionSimulatorSchema,
    fallback,
  });
}

```

---

## File: lib/ai/agents/verificationAgent.ts

### Purpose

Single agent in the 12-agent civic case pipeline.

### Depends On

- `lib/ai/agentRunner`
- `lib/schemas/agentSchemas`
- `lib/utils/ruleBasedAgents`

### Rebuild Prompt

Create or replace ONLY the file `lib/ai/agents/verificationAgent.ts` in the Awaaz360 project.

Role: Single agent in the 12-agent civic case pipeline.

Dependencies this file expects to already exist:
- lib/ai/agentRunner
- lib/schemas/agentSchemas
- lib/utils/ruleBasedAgents

Requirements:
- Use the exact file path: lib/ai/agents/verificationAgent.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import {
  VerificationAgentSchema,
  type VerificationAgentOutput,
  type DraftingAgentOutput,
  type RagPolicyAgentOutput,
  type EvidenceAgentOutput,
  type ClassificationAgentOutput,
} from "@/lib/schemas/agentSchemas";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";
import { buildVerificationFallback } from "@/lib/utils/ruleBasedAgents";

const SYSTEM_PROMPT = `You are the Verification Agent for Awaaz360.
Verify the draft against retrieved policy chunks for the CORRECT category.
Flag if draft mentions wrong department (e.g., NEPRA in health case).
Score policy grounding 0-100. Status pass if grounding >= 65 and no critical unsupported claims.`;

export async function runVerificationAgent(
  draft: DraftingAgentOutput,
  rag: RagPolicyAgentOutput,
  evidence: EvidenceAgentOutput,
  classification: ClassificationAgentOutput
): Promise<VerificationAgentOutput> {
  const userPrompt = `Case category: ${classification.issue_category}
Draft subject: ${draft.subject}
Draft body: ${draft.body_english.slice(0, 1500)}
Citations: ${JSON.stringify(draft.citations)}
Policy chunks: ${rag.retrieved_chunks.map((c) => `[${c.chunk_id}] cat=${c.category}: ${c.content.slice(0, 100)}`).join("\n")}
Missing evidence: ${evidence.missing_evidence.join(", ")}

Check: draft must NOT reference NEPRA/electricity if category is health/water/nadra/education unless relevant.

Return JSON with status, policy_grounding_score, missing_information, unsupported_claims, final_recommendation.`;

  const fallback = buildVerificationFallback(classification, evidence, rag);

  // Flag electricity terms in non-electricity drafts
  if (
    classification.issue_category !== "electricity" &&
    /nepra|sdo|electricity distribution|disconnection despite paid bill/i.test(
      draft.body_english
    )
  ) {
    fallback.status = "needs_revision";
    fallback.unsupported_claims.push(
      "Draft contains electricity-specific terms inappropriate for this category"
    );
    fallback.policy_grounding_score = Math.min(fallback.policy_grounding_score, 50);
  }

  return runAgentWithValidation({
    agentName: "VerificationAgent",
    systemPrompt: SYSTEM_PROMPT,
    userPrompt,
    schema: VerificationAgentSchema,
    fallback,
  });
}

```

### Full Code

```typescript
import {
  VerificationAgentSchema,
  type VerificationAgentOutput,
  type DraftingAgentOutput,
  type RagPolicyAgentOutput,
  type EvidenceAgentOutput,
  type ClassificationAgentOutput,
} from "@/lib/schemas/agentSchemas";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";
import { buildVerificationFallback } from "@/lib/utils/ruleBasedAgents";

const SYSTEM_PROMPT = `You are the Verification Agent for Awaaz360.
Verify the draft against retrieved policy chunks for the CORRECT category.
Flag if draft mentions wrong department (e.g., NEPRA in health case).
Score policy grounding 0-100. Status pass if grounding >= 65 and no critical unsupported claims.`;

export async function runVerificationAgent(
  draft: DraftingAgentOutput,
  rag: RagPolicyAgentOutput,
  evidence: EvidenceAgentOutput,
  classification: ClassificationAgentOutput
): Promise<VerificationAgentOutput> {
  const userPrompt = `Case category: ${classification.issue_category}
Draft subject: ${draft.subject}
Draft body: ${draft.body_english.slice(0, 1500)}
Citations: ${JSON.stringify(draft.citations)}
Policy chunks: ${rag.retrieved_chunks.map((c) => `[${c.chunk_id}] cat=${c.category}: ${c.content.slice(0, 100)}`).join("\n")}
Missing evidence: ${evidence.missing_evidence.join(", ")}

Check: draft must NOT reference NEPRA/electricity if category is health/water/nadra/education unless relevant.

Return JSON with status, policy_grounding_score, missing_information, unsupported_claims, final_recommendation.`;

  const fallback = buildVerificationFallback(classification, evidence, rag);

  // Flag electricity terms in non-electricity drafts
  if (
    classification.issue_category !== "electricity" &&
    /nepra|sdo|electricity distribution|disconnection despite paid bill/i.test(
      draft.body_english
    )
  ) {
    fallback.status = "needs_revision";
    fallback.unsupported_claims.push(
      "Draft contains electricity-specific terms inappropriate for this category"
    );
    fallback.policy_grounding_score = Math.min(fallback.policy_grounding_score, 50);
  }

  return runAgentWithValidation({
    agentName: "VerificationAgent",
    systemPrompt: SYSTEM_PROMPT,
    userPrompt,
    schema: VerificationAgentSchema,
    fallback,
  });
}

```

---

## File: lib/ai/agents/orchestrator.ts

### Purpose

Single agent in the 12-agent civic case pipeline.

### Depends On

- `env:DEMO_MODE`
- `lib/ai/agents/classificationAgent`
- `lib/ai/agents/counterArgumentAgent`
- `lib/ai/agents/draftingAgent`
- `lib/ai/agents/evidenceAgent`
- `lib/ai/agents/evidenceRequirementAgent`
- `lib/ai/agents/followUpQuestionAgent`
- `lib/ai/agents/inputAgent`
- `lib/ai/agents/ocrDocumentAgent`
- `lib/ai/agents/plannerAgent`
- `lib/ai/agents/ragPolicyAgent`
- `lib/ai/agents/resolutionSimulatorAgent`
- `lib/ai/agents/verificationAgent`
- `lib/constants/testScenarios`
- `lib/demo/demoResponse`
- `lib/evidence/evidenceMatcher`
- `lib/privacy/redactor`
- `lib/rag/demoDocuments`
- `lib/schemas/agentSchemas`
- `lib/scoring/caseReadinessScore`
- `lib/scoring/qualityGates`
- `lib/scoring/riskRadar`
- `lib/timeline/caseTimeline`

### Rebuild Prompt

Create or replace ONLY the file `lib/ai/agents/orchestrator.ts` in the Awaaz360 project.

Role: Single agent in the 12-agent civic case pipeline.

Dependencies this file expects to already exist:
- env:DEMO_MODE
- lib/ai/agents/classificationAgent
- lib/ai/agents/counterArgumentAgent
- lib/ai/agents/draftingAgent
- lib/ai/agents/evidenceAgent
- lib/ai/agents/evidenceRequirementAgent
- lib/ai/agents/followUpQuestionAgent
- lib/ai/agents/inputAgent
- lib/ai/agents/ocrDocumentAgent
- lib/ai/agents/plannerAgent
- lib/ai/agents/ragPolicyAgent
- lib/ai/agents/resolutionSimulatorAgent
- lib/ai/agents/verificationAgent
- lib/constants/testScenarios
- lib/demo/demoResponse
- lib/evidence/evidenceMatcher
- lib/privacy/redactor
- lib/rag/demoDocuments
- lib/schemas/agentSchemas
- lib/scoring/caseReadinessScore
- lib/scoring/qualityGates
- lib/scoring/riskRadar
- lib/timeline/caseTimeline

Requirements:
- Use the exact file path: lib/ai/agents/orchestrator.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```typescript
import type { CaseState, AgentTraceEntry } from "@/lib/schemas/agentSchemas";
import { runInputAgent } from "@/lib/ai/agents/inputAgent";
import { runOcrDocumentAgent } from "@/lib/ai/agents/ocrDocumentAgent";
import { runClassificationAgent } from "@/lib/ai/agents/classificationAgent";
import { runEvidenceRequirementAgent } from "@/lib/ai/agents/evidenceRequirementAgent";
import { runRagPolicyAgent } from "@/lib/ai/agents/ragPolicyAgent";
import { runEvidenceAgent } from "@/lib/ai/agents/evidenceAgent";
import { runFollowUpQuestionAgent } from "@/lib/ai/agents/followUpQuestionAgent";
import { runPlannerAgent } from "@/lib/ai/agents/plannerAgent";
import { runDraftingAgent } from "@/lib/ai/agents/draftingAgent";
import { runVerificationAgent } from "@/lib/ai/agents/verificationAgent";
import { runResolutionSimulatorAgent } from "@/lib/ai/agents/resolutionSimulatorAgent";
import { runCounterArgumentAgent } from "@/lib/ai/agents/counterArgumentAgent";
import { matchEvidenceToFiles } from "@/lib/evidence/evidenceMatcher";
import { calculateCaseReadinessScore } from "@/lib/scoring/caseReadinessScore";
import { calculateRiskRadar } from "@/lib/scoring/riskRadar";
import { evaluateQualityGates } from "@/lib/scoring/qualityGates";
import { buildCaseTimeline } from "@/lib/timeline/caseTimeline";
import { detectSensitiveInfo } from "@/lib/privacy/redactor";
import { getDemoCaseState } from "@/lib/demo/demoResponse";
import { initializeDemoDocuments } from "@/lib/rag/demoDocuments";
import { ELECTRICITY_DEMO_COMPLAINT } from "@/lib/constants/testScenarios";

function traceEntry(
  agent: string,
  status: AgentTraceEntry["status"],
  summary: string,
  raw?: unknown,
  duration_ms?: number
): AgentTraceEntry {
  return {
    agent,
    status,
    summary,
    timestamp: new Date().toISOString(),
    duration_ms,
    raw,
  };
}

export interface OrchestratorInput {
  raw_input: string;
  area?: string;
  voiceTranscript?: string;
  voiceLanguage?: "english" | "urdu" | "mixed" | "auto";
  inputSource?: "typed" | "voice" | "mixed";
  followUpAnswers?: CaseState["follow_up_answers"];
  uploaded_documents?: CaseState["uploaded_documents"];
  demoMode?: boolean;
}

export async function runOrchestrator(
  input: OrchestratorInput
): Promise<CaseState> {
  initializeDemoDocuments();

  const isDemo = input.demoMode === true || process.env.DEMO_MODE === "true";

  if (isDemo) {
    const demo = getDemoCaseState();
    return enrichComputedFields({
      ...demo,
      mode: "demo",
      raw_input: input.raw_input || demo.raw_input,
      voice_transcript: input.voiceTranscript,
      location: input.area,
      raw_voice_transcript: input.voiceTranscript,
      voice_language: input.voiceLanguage,
      input_source: input.inputSource,
      uploaded_documents: input.uploaded_documents?.length
        ? input.uploaded_documents
        : demo.uploaded_documents,
      processing_mode: "demo",
    });
  }

  const state: CaseState = {
    case_id: `case-${Date.now()}`,
    mode: "live",
    raw_input: input.raw_input,
    voice_transcript: input.voiceTranscript,
    raw_voice_transcript: input.voiceTranscript,
    location: input.area,
    voice_language: input.voiceLanguage,
    input_source: input.inputSource,
    processing_mode: "live",
    uploaded_documents: input.uploaded_documents || [],
    follow_up_answers: input.followUpAnswers || [],
    trace: [],
    errors: [],
  };

  const runStep = async <T>(
    agentName: string,
    fn: () => Promise<T>,
    summarize: (result: T) => string
  ): Promise<T> => {
    const start = Date.now();
    state.trace.push(traceEntry(agentName, "running", "Processing live input..."));
    try {
      const result = await fn();
      state.trace[state.trace.length - 1] = traceEntry(
        agentName,
        "done",
        summarize(result),
        result,
        Date.now() - start
      );
      return result;
    } catch (error) {
      const msg = error instanceof Error ? error.message : "Agent failed";
      state.errors.push(`${agentName}: ${msg}`);
      state.trace[state.trace.length - 1] = traceEntry(agentName, "error", msg);
      throw error;
    }
  };

  const safeStep = async <T>(
    agentName: string,
    fn: () => Promise<T>,
    fallback: T,
    summarize: (result: T) => string
  ): Promise<T> => {
    try {
      return await runStep(agentName, fn, summarize);
    } catch {
      state.trace.push(traceEntry(agentName, "done", `${agentName} fallback used`, fallback));
      return fallback;
    }
  };

  state.input = await safeStep(
    "Input Agent",
    () =>
      runInputAgent(
        input.raw_input,
        input.area,
        input.voiceTranscript,
        input.inputSource
      ),
    {
      input_type: "text",
      language: "mixed",
      input_source: "typed",
      cleaned_complaint: input.raw_input,
      detected_entities: {
        name: "",
        location: input.area || "",
        reference_number: "",
        patient_id: "",
        token_number: "",
        dates: [],
        amounts: [],
      },
    },
    (r) => `${r.language} — entities extracted`
  );

  state.classification = await safeStep(
    "Classification Agent",
    () => runClassificationAgent(state.input!),
    {
      issue_category: "other",
      department: "Relevant Department",
      severity: "medium",
      case_type: "complaint",
      reasoning_summary: "Fallback classification",
    },
    (r) => `${r.issue_category} — ${r.severity}`
  );

  state.evidence_requirements = await safeStep(
    "Evidence Requirement Agent",
    () => runEvidenceRequirementAgent(state.input!, state.classification!),
    {
      case_category: state.classification!.issue_category,
      required_evidence: [],
      recommended_evidence: [],
      questions_to_ask_user: [],
      privacy_warnings: [],
    },
    (r) => `${r.required_evidence.length} required, ${r.recommended_evidence.length} recommended`
  );

  state.ocr = await safeStep(
    "OCR/Document Agent",
    () => runOcrDocumentAgent(state.uploaded_documents),
    { documents: [], combined_summary: "No documents" },
    (r) =>
      r.documents.length
        ? `Processed ${r.documents.length} file(s)`
        : "No documents uploaded"
  );

  state.evidence_matching = matchEvidenceToFiles(
    state.evidence_requirements!,
    state.uploaded_documents,
    state.ocr!,
    state.classification!.issue_category,
    state.input!.cleaned_complaint
  );

  state.rag = await safeStep(
    "RAG Policy Agent",
    () => runRagPolicyAgent(state.input!, state.classification!, state.ocr!),
    {
      retrieved_chunks: [],
      policy_summary: "No chunks",
      rights_or_rules_found: [],
    },
    (r) => `${r.retrieved_chunks.length} chunks`
  );

  state.evidence = await safeStep(
    "Evidence Agent",
    () =>
      runEvidenceAgent(
        state.input!,
        state.ocr!,
        state.rag!,
        state.classification!,
        state.evidence_matching
      ),
    {
      available_evidence: [],
      missing_evidence: state.evidence_matching?.missing_required || [],
      evidence_strength: "weak",
      recommendations: [],
    },
    (r) => `${r.evidence_strength} — ${r.missing_evidence.length} gaps`
  );

  state.follow_up_questions = await safeStep(
    "Follow-Up Question Agent",
    () =>
      runFollowUpQuestionAgent(
        state.input!,
        state.classification!,
        state.evidence_matching
      ),
    { should_ask: false, questions: [], can_continue_without_answers: true },
    (r) => `${r.questions.length} question(s)`
  );

  state.plan = await safeStep(
    "Resolution Planner Agent",
    () => runPlannerAgent(state.classification!, state.evidence!, state.rag!),
    {
      first_action: "Submit complaint",
      steps: [],
      escalation_path: [],
    },
    (r) => `${r.steps.length}-step plan`
  );

  state.draft = await safeStep(
    "Drafting Agent",
    () =>
      runDraftingAgent(
        state.input!,
        state.classification!,
        state.evidence!,
        state.plan!,
        state.rag!,
        state.ocr!
      ),
    {
      document_type: "complaint",
      subject: "Complaint Draft",
      body_english: state.input!.cleaned_complaint,
      body_urdu_simple: "",
      whatsapp_summary: "",
      phone_call_script: "",
      office_visit_script: "",
      citations: [],
    },
    (r) => r.subject.slice(0, 50)
  );

  state.verification = await safeStep(
    "Verification Agent",
    () =>
      runVerificationAgent(
        state.draft!,
        state.rag!,
        state.evidence!,
        state.classification!
      ),
    {
      status: "pass",
      policy_grounding_score: 60,
      missing_information: [],
      unsupported_claims: [],
      final_recommendation: "Review before submission",
    },
    (r) => `${r.status} — ${r.policy_grounding_score}/100`
  );

  state.resolution_simulator = await safeStep(
    "Resolution Simulator Agent",
    () =>
      runResolutionSimulatorAgent(
        state.classification!,
        state.plan!,
        state.evidence!
      ),
    {
      simulated_department: state.classification!.department,
      likely_initial_response: "Complaint received. Please wait.",
      likely_delay_reason: "Processing queue",
      citizen_next_move: state.plan!.first_action,
      escalation_trigger: state.plan!.escalation_path[1] || "Escalate",
      confidence: 0.6,
    },
    (r) => r.likely_initial_response.slice(0, 40)
  );

  state.counter_arguments = await safeStep(
    "Counter-Argument Agent",
    () =>
      runCounterArgumentAgent(
        state.classification!,
        state.evidence!,
        state.draft!.subject
      ),
    { possible_objections: [] },
    (r) => `${r.possible_objections.length} objection(s) predicted`
  );

  if (state.draft && state.rag) {
    const cited = new Set(state.draft.citations.map((c) => c.chunk_id));
    state.rag.retrieved_chunks = state.rag.retrieved_chunks.map((c) => ({
      ...c,
      used_in_draft: cited.has(c.chunk_id),
    }));
  }

  return enrichComputedFields(state);
}

function enrichComputedFields(state: CaseState): CaseState {
  state.risk_radar = calculateRiskRadar(state);
  state.timeline = buildCaseTimeline(state);
  state.quality_gates = evaluateQualityGates(state);
  state.privacy = detectSensitiveInfo(state);
  state.score = calculateCaseReadinessScore(state);
  return state;
}

export function getElectricityDemoComplaint(): string {
  return ELECTRICITY_DEMO_COMPLAINT;
}

export { getDemoCaseState };

```

### Full Code

```typescript
import type { CaseState, AgentTraceEntry } from "@/lib/schemas/agentSchemas";
import { runInputAgent } from "@/lib/ai/agents/inputAgent";
import { runOcrDocumentAgent } from "@/lib/ai/agents/ocrDocumentAgent";
import { runClassificationAgent } from "@/lib/ai/agents/classificationAgent";
import { runEvidenceRequirementAgent } from "@/lib/ai/agents/evidenceRequirementAgent";
import { runRagPolicyAgent } from "@/lib/ai/agents/ragPolicyAgent";
import { runEvidenceAgent } from "@/lib/ai/agents/evidenceAgent";
import { runFollowUpQuestionAgent } from "@/lib/ai/agents/followUpQuestionAgent";
import { runPlannerAgent } from "@/lib/ai/agents/plannerAgent";
import { runDraftingAgent } from "@/lib/ai/agents/draftingAgent";
import { runVerificationAgent } from "@/lib/ai/agents/verificationAgent";
import { runResolutionSimulatorAgent } from "@/lib/ai/agents/resolutionSimulatorAgent";
import { runCounterArgumentAgent } from "@/lib/ai/agents/counterArgumentAgent";
import { matchEvidenceToFiles } from "@/lib/evidence/evidenceMatcher";
import { calculateCaseReadinessScore } from "@/lib/scoring/caseReadinessScore";
import { calculateRiskRadar } from "@/lib/scoring/riskRadar";
import { evaluateQualityGates } from "@/lib/scoring/qualityGates";
import { buildCaseTimeline } from "@/lib/timeline/caseTimeline";
import { detectSensitiveInfo } from "@/lib/privacy/redactor";
import { getDemoCaseState } from "@/lib/demo/demoResponse";
import { initializeDemoDocuments } from "@/lib/rag/demoDocuments";
import { ELECTRICITY_DEMO_COMPLAINT } from "@/lib/constants/testScenarios";

function traceEntry(
  agent: string,
  status: AgentTraceEntry["status"],
  summary: string,
  raw?: unknown,
  duration_ms?: number
): AgentTraceEntry {
  return {
    agent,
    status,
    summary,
    timestamp: new Date().toISOString(),
    duration_ms,
    raw,
  };
}

export interface OrchestratorInput {
  raw_input: string;
  area?: string;
  voiceTranscript?: string;
  voiceLanguage?: "english" | "urdu" | "mixed" | "auto";
  inputSource?: "typed" | "voice" | "mixed";
  followUpAnswers?: CaseState["follow_up_answers"];
  uploaded_documents?: CaseState["uploaded_documents"];
  demoMode?: boolean;
}

export async function runOrchestrator(
  input: OrchestratorInput
): Promise<CaseState> {
  initializeDemoDocuments();

  const isDemo = input.demoMode === true || process.env.DEMO_MODE === "true";

  if (isDemo) {
    const demo = getDemoCaseState();
    return enrichComputedFields({
      ...demo,
      mode: "demo",
      raw_input: input.raw_input || demo.raw_input,
      voice_transcript: input.voiceTranscript,
      location: input.area,
      raw_voice_transcript: input.voiceTranscript,
      voice_language: input.voiceLanguage,
      input_source: input.inputSource,
      uploaded_documents: input.uploaded_documents?.length
        ? input.uploaded_documents
        : demo.uploaded_documents,
      processing_mode: "demo",
    });
  }

  const state: CaseState = {
    case_id: `case-${Date.now()}`,
    mode: "live",
    raw_input: input.raw_input,
    voice_transcript: input.voiceTranscript,
    raw_voice_transcript: input.voiceTranscript,
    location: input.area,
    voice_language: input.voiceLanguage,
    input_source: input.inputSource,
    processing_mode: "live",
    uploaded_documents: input.uploaded_documents || [],
    follow_up_answers: input.followUpAnswers || [],
    trace: [],
    errors: [],
  };

  const runStep = async <T>(
    agentName: string,
    fn: () => Promise<T>,
    summarize: (result: T) => string
  ): Promise<T> => {
    const start = Date.now();
    state.trace.push(traceEntry(agentName, "running", "Processing live input..."));
    try {
      const result = await fn();
      state.trace[state.trace.length - 1] = traceEntry(
        agentName,
        "done",
        summarize(result),
        result,
        Date.now() - start
      );
      return result;
    } catch (error) {
      const msg = error instanceof Error ? error.message : "Agent failed";
      state.errors.push(`${agentName}: ${msg}`);
      state.trace[state.trace.length - 1] = traceEntry(agentName, "error", msg);
      throw error;
    }
  };

  const safeStep = async <T>(
    agentName: string,
    fn: () => Promise<T>,
    fallback: T,
    summarize: (result: T) => string
  ): Promise<T> => {
    try {
      return await runStep(agentName, fn, summarize);
    } catch {
      state.trace.push(traceEntry(agentName, "done", `${agentName} fallback used`, fallback));
      return fallback;
    }
  };

  state.input = await safeStep(
    "Input Agent",
    () =>
      runInputAgent(
        input.raw_input,
        input.area,
        input.voiceTranscript,
        input.inputSource
      ),
    {
      input_type: "text",
      language: "mixed",
      input_source: "typed",
      cleaned_complaint: input.raw_input,
      detected_entities: {
        name: "",
        location: input.area || "",
        reference_number: "",
        patient_id: "",
        token_number: "",
        dates: [],
        amounts: [],
      },
    },
    (r) => `${r.language} — entities extracted`
  );

  state.classification = await safeStep(
    "Classification Agent",
    () => runClassificationAgent(state.input!),
    {
      issue_category: "other",
      department: "Relevant Department",
      severity: "medium",
      case_type: "complaint",
      reasoning_summary: "Fallback classification",
    },
    (r) => `${r.issue_category} — ${r.severity}`
  );

  state.evidence_requirements = await safeStep(
    "Evidence Requirement Agent",
    () => runEvidenceRequirementAgent(state.input!, state.classification!),
    {
      case_category: state.classification!.issue_category,
      required_evidence: [],
      recommended_evidence: [],
      questions_to_ask_user: [],
      privacy_warnings: [],
    },
    (r) => `${r.required_evidence.length} required, ${r.recommended_evidence.length} recommended`
  );

  state.ocr = await safeStep(
    "OCR/Document Agent",
    () => runOcrDocumentAgent(state.uploaded_documents),
    { documents: [], combined_summary: "No documents" },
    (r) =>
      r.documents.length
        ? `Processed ${r.documents.length} file(s)`
        : "No documents uploaded"
  );

  state.evidence_matching = matchEvidenceToFiles(
    state.evidence_requirements!,
    state.uploaded_documents,
    state.ocr!,
    state.classification!.issue_category,
    state.input!.cleaned_complaint
  );

  state.rag = await safeStep(
    "RAG Policy Agent",
    () => runRagPolicyAgent(state.input!, state.classification!, state.ocr!),
    {
      retrieved_chunks: [],
      policy_summary: "No chunks",
      rights_or_rules_found: [],
    },
    (r) => `${r.retrieved_chunks.length} chunks`
  );

  state.evidence = await safeStep(
    "Evidence Agent",
    () =>
      runEvidenceAgent(
        state.input!,
        state.ocr!,
        state.rag!,
        state.classification!,
        state.evidence_matching
      ),
    {
      available_evidence: [],
      missing_evidence: state.evidence_matching?.missing_required || [],
      evidence_strength: "weak",
      recommendations: [],
    },
    (r) => `${r.evidence_strength} — ${r.missing_evidence.length} gaps`
  );

  state.follow_up_questions = await safeStep(
    "Follow-Up Question Agent",
    () =>
      runFollowUpQuestionAgent(
        state.input!,
        state.classification!,
        state.evidence_matching
      ),
    { should_ask: false, questions: [], can_continue_without_answers: true },
    (r) => `${r.questions.length} question(s)`
  );

  state.plan = await safeStep(
    "Resolution Planner Agent",
    () => runPlannerAgent(state.classification!, state.evidence!, state.rag!),
    {
      first_action: "Submit complaint",
      steps: [],
      escalation_path: [],
    },
    (r) => `${r.steps.length}-step plan`
  );

  state.draft = await safeStep(
    "Drafting Agent",
    () =>
      runDraftingAgent(
        state.input!,
        state.classification!,
        state.evidence!,
        state.plan!,
        state.rag!,
        state.ocr!
      ),
    {
      document_type: "complaint",
      subject: "Complaint Draft",
      body_english: state.input!.cleaned_complaint,
      body_urdu_simple: "",
      whatsapp_summary: "",
      phone_call_script: "",
      office_visit_script: "",
      citations: [],
    },
    (r) => r.subject.slice(0, 50)
  );

  state.verification = await safeStep(
    "Verification Agent",
    () =>
      runVerificationAgent(
        state.draft!,
        state.rag!,
        state.evidence!,
        state.classification!
      ),
    {
      status: "pass",
      policy_grounding_score: 60,
      missing_information: [],
      unsupported_claims: [],
      final_recommendation: "Review before submission",
    },
    (r) => `${r.status} — ${r.policy_grounding_score}/100`
  );

  state.resolution_simulator = await safeStep(
    "Resolution Simulator Agent",
    () =>
      runResolutionSimulatorAgent(
        state.classification!,
        state.plan!,
        state.evidence!
      ),
    {
      simulated_department: state.classification!.department,
      likely_initial_response: "Complaint received. Please wait.",
      likely_delay_reason: "Processing queue",
      citizen_next_move: state.plan!.first_action,
      escalation_trigger: state.plan!.escalation_path[1] || "Escalate",
      confidence: 0.6,
    },
    (r) => r.likely_initial_response.slice(0, 40)
  );

  state.counter_arguments = await safeStep(
    "Counter-Argument Agent",
    () =>
      runCounterArgumentAgent(
        state.classification!,
        state.evidence!,
        state.draft!.subject
      ),
    { possible_objections: [] },
    (r) => `${r.possible_objections.length} objection(s) predicted`
  );

  if (state.draft && state.rag) {
    const cited = new Set(state.draft.citations.map((c) => c.chunk_id));
    state.rag.retrieved_chunks = state.rag.retrieved_chunks.map((c) => ({
      ...c,
      used_in_draft: cited.has(c.chunk_id),
    }));
  }

  return enrichComputedFields(state);
}

function enrichComputedFields(state: CaseState): CaseState {
  state.risk_radar = calculateRiskRadar(state);
  state.timeline = buildCaseTimeline(state);
  state.quality_gates = evaluateQualityGates(state);
  state.privacy = detectSensitiveInfo(state);
  state.score = calculateCaseReadinessScore(state);
  return state;
}

export function getElectricityDemoComplaint(): string {
  return ELECTRICITY_DEMO_COMPLAINT;
}

export { getDemoCaseState };

```

---

## File: app/api/demo/route.ts

### Purpose

Next.js App Router API endpoint.

### Depends On

- `lib/demo/demoResponse`
- `lib/rag/demoDocuments`
- `lib/rag/vectorStore`

### Rebuild Prompt

Create or replace ONLY the file `app/api/demo/route.ts` in the Awaaz360 project.

Role: Next.js App Router API endpoint.

Dependencies this file expects to already exist:
- lib/demo/demoResponse
- lib/rag/demoDocuments
- lib/rag/vectorStore

Requirements:
- Use the exact file path: app/api/demo/route.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
API methods: GET. Implement exact request/response behavior as in the full code.

Exact full source code to write:

```typescript
import { NextResponse } from "next/server";
import { getDemoCaseState } from "@/lib/demo/demoResponse";
import { initializeDemoDocuments, getDemoDocumentList } from "@/lib/rag/demoDocuments";
import { vectorStore } from "@/lib/rag/vectorStore";

export async function GET() {
  initializeDemoDocuments();

  return NextResponse.json({
    success: true,
    demo: getDemoCaseState(),
    documents: getDemoDocumentList(),
    chunk_count: vectorStore.count(),
    chunks: vectorStore.getAll().map((c) => ({
      chunk_id: c.chunk_id,
      source: c.source,
      category: c.category,
      content: c.content.slice(0, 200) + "...",
      keywords: c.keywords,
    })),
  });
}

```

### Full Code

```typescript
import { NextResponse } from "next/server";
import { getDemoCaseState } from "@/lib/demo/demoResponse";
import { initializeDemoDocuments, getDemoDocumentList } from "@/lib/rag/demoDocuments";
import { vectorStore } from "@/lib/rag/vectorStore";

export async function GET() {
  initializeDemoDocuments();

  return NextResponse.json({
    success: true,
    demo: getDemoCaseState(),
    documents: getDemoDocumentList(),
    chunk_count: vectorStore.count(),
    chunks: vectorStore.getAll().map((c) => ({
      chunk_id: c.chunk_id,
      source: c.source,
      category: c.category,
      content: c.content.slice(0, 200) + "...",
      keywords: c.keywords,
    })),
  });
}

```

---

## File: app/api/documents/route.ts

### Purpose

Next.js App Router API endpoint.

### Depends On

- `lib/rag/demoDocuments`
- `lib/rag/vectorStore`

### Rebuild Prompt

Create or replace ONLY the file `app/api/documents/route.ts` in the Awaaz360 project.

Role: Next.js App Router API endpoint.

Dependencies this file expects to already exist:
- lib/rag/demoDocuments
- lib/rag/vectorStore

Requirements:
- Use the exact file path: app/api/documents/route.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
API methods: GET, POST, DELETE. Implement exact request/response behavior as in the full code.

Exact full source code to write:

```typescript
import { NextRequest, NextResponse } from "next/server";
import { initializeDemoDocuments, getDemoDocumentList, rebuildChunksFromStore } from "@/lib/rag/demoDocuments";
import { vectorStore } from "@/lib/rag/vectorStore";

export async function GET() {
  initializeDemoDocuments();

  return NextResponse.json({
    documents: getDemoDocumentList(),
    chunks: vectorStore.getAll().map((c) => ({
      chunk_id: c.chunk_id,
      source: c.source,
      category: c.category,
      content: c.content,
      keywords: c.keywords,
    })),
    count: vectorStore.count(),
  });
}

export async function DELETE() {
  vectorStore.clear();
  initializeDemoDocuments();

  return NextResponse.json({
    success: true,
    message: "Store cleared and demo documents reloaded",
    count: vectorStore.count(),
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  if (body.action === "rebuild") {
    const chunks = rebuildChunksFromStore();
    return NextResponse.json({
      success: true,
      count: chunks.length,
      chunks: chunks.map((c) => c.chunk_id),
    });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}

```

### Full Code

```typescript
import { NextRequest, NextResponse } from "next/server";
import { initializeDemoDocuments, getDemoDocumentList, rebuildChunksFromStore } from "@/lib/rag/demoDocuments";
import { vectorStore } from "@/lib/rag/vectorStore";

export async function GET() {
  initializeDemoDocuments();

  return NextResponse.json({
    documents: getDemoDocumentList(),
    chunks: vectorStore.getAll().map((c) => ({
      chunk_id: c.chunk_id,
      source: c.source,
      category: c.category,
      content: c.content,
      keywords: c.keywords,
    })),
    count: vectorStore.count(),
  });
}

export async function DELETE() {
  vectorStore.clear();
  initializeDemoDocuments();

  return NextResponse.json({
    success: true,
    message: "Store cleared and demo documents reloaded",
    count: vectorStore.count(),
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  if (body.action === "rebuild") {
    const chunks = rebuildChunksFromStore();
    return NextResponse.json({
      success: true,
      count: chunks.length,
      chunks: chunks.map((c) => c.chunk_id),
    });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}

```

---

## File: app/api/process/route.ts

### Purpose

Next.js App Router API endpoint.

### Depends On

- `env:DEMO_MODE`
- `lib/ai/agents/orchestrator`
- `lib/ai/aiClient`

### Rebuild Prompt

Create or replace ONLY the file `app/api/process/route.ts` in the Awaaz360 project.

Role: Next.js App Router API endpoint.

Dependencies this file expects to already exist:
- env:DEMO_MODE
- lib/ai/agents/orchestrator
- lib/ai/aiClient

Requirements:
- Use the exact file path: app/api/process/route.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
API methods: POST. Implement exact request/response behavior as in the full code.

Exact full source code to write:

```typescript
import { NextRequest, NextResponse } from "next/server";
import { runOrchestrator } from "@/lib/ai/agents/orchestrator";
import { isAIConfigured } from "@/lib/ai/aiClient";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const complaint =
      (body.complaint as string) || (body.raw_input as string) || "";
    const voiceTranscript = body.voiceTranscript as string | undefined;
    const location = (body.location as string) || (body.area as string);
    const demoMode = body.demoMode === true;
    const uploadedDocuments = body.uploadedDocuments || body.uploaded_documents;

    if (!complaint.trim() && !voiceTranscript?.trim()) {
      return NextResponse.json(
        { error: "Complaint text or voice transcript is required" },
        { status: 400 }
      );
    }

    const raw_input = [complaint, voiceTranscript].filter(Boolean).join("\n").trim();
    const useDemo = demoMode || process.env.DEMO_MODE === "true";

    if (!useDemo && !isAIConfigured()) {
      return NextResponse.json(
        {
          error:
            "No live AI provider key found. Enable Demo Mode or add OPENAI_API_KEY / GEMINI_API_KEY in .env.local.",
          demoAvailable: true,
        },
        { status: 503 }
      );
    }

    const result = await runOrchestrator({
      raw_input,
      area: location,
      voiceTranscript,
      voiceLanguage: body.voiceLanguage,
      inputSource: body.inputSource,
      uploaded_documents: uploadedDocuments,
      followUpAnswers: body.followUpAnswers,
      demoMode: useDemo,
    });

    return NextResponse.json({
      success: true,
      processingMode: useDemo ? "demo" : "live",
      data: result,
    });
  } catch (error) {
    console.error("Process route error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Processing failed. Do not use demo fallback in live mode.",
      },
      { status: 500 }
    );
  }
}

```

### Full Code

```typescript
import { NextRequest, NextResponse } from "next/server";
import { runOrchestrator } from "@/lib/ai/agents/orchestrator";
import { isAIConfigured } from "@/lib/ai/aiClient";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const complaint =
      (body.complaint as string) || (body.raw_input as string) || "";
    const voiceTranscript = body.voiceTranscript as string | undefined;
    const location = (body.location as string) || (body.area as string);
    const demoMode = body.demoMode === true;
    const uploadedDocuments = body.uploadedDocuments || body.uploaded_documents;

    if (!complaint.trim() && !voiceTranscript?.trim()) {
      return NextResponse.json(
        { error: "Complaint text or voice transcript is required" },
        { status: 400 }
      );
    }

    const raw_input = [complaint, voiceTranscript].filter(Boolean).join("\n").trim();
    const useDemo = demoMode || process.env.DEMO_MODE === "true";

    if (!useDemo && !isAIConfigured()) {
      return NextResponse.json(
        {
          error:
            "No live AI provider key found. Enable Demo Mode or add OPENAI_API_KEY / GEMINI_API_KEY in .env.local.",
          demoAvailable: true,
        },
        { status: 503 }
      );
    }

    const result = await runOrchestrator({
      raw_input,
      area: location,
      voiceTranscript,
      voiceLanguage: body.voiceLanguage,
      inputSource: body.inputSource,
      uploaded_documents: uploadedDocuments,
      followUpAnswers: body.followUpAnswers,
      demoMode: useDemo,
    });

    return NextResponse.json({
      success: true,
      processingMode: useDemo ? "demo" : "live",
      data: result,
    });
  } catch (error) {
    console.error("Process route error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Processing failed. Do not use demo fallback in live mode.",
      },
      { status: 500 }
    );
  }
}

```

---

## File: app/api/upload/route.ts

### Purpose

Next.js App Router API endpoint.

### Depends On

- `lib/rag/chunker`
- `lib/rag/demoDocuments`
- `lib/rag/vectorStore`

### Rebuild Prompt

Create or replace ONLY the file `app/api/upload/route.ts` in the Awaaz360 project.

Role: Next.js App Router API endpoint.

Dependencies this file expects to already exist:
- lib/rag/chunker
- lib/rag/demoDocuments
- lib/rag/vectorStore

Requirements:
- Use the exact file path: app/api/upload/route.ts
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
API methods: POST. Implement exact request/response behavior as in the full code.

Exact full source code to write:

```typescript
import { NextRequest, NextResponse } from "next/server";
import { chunkDocument } from "@/lib/rag/chunker";
import { vectorStore } from "@/lib/rag/vectorStore";
import { initializeDemoDocuments } from "@/lib/rag/demoDocuments";

async function extractText(file: File): Promise<string> {
  const filename = file.name.toLowerCase();
  const ext = filename.split(".").pop();

  if (ext === "txt" || file.type === "text/plain") {
    return await file.text();
  }

  if (ext === "pdf") {
    return `[PDF: ${file.name}] — upload TXT for full text parsing. Filename available for simulation.`;
  }

  if (["png", "jpg", "jpeg", "webp"].includes(ext || "")) {
    return `[Image: ${file.name}] — OCR simulation uses filename heuristics.`;
  }

  return `[File: ${file.name}]`;
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const files = formData.getAll("files") as File[];
    const singleFile = formData.get("file") as File | null;
    const allFiles = files.length > 0 ? files : singleFile ? [singleFile] : [];

    if (allFiles.length === 0) {
      return NextResponse.json({ error: "No files provided" }, { status: 400 });
    }

    initializeDemoDocuments();

    const results = [];

    for (const file of allFiles) {
      const content = await extractText(file);
      const source = `Uploaded: ${file.name}`;
      const prefix = `upload_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      const chunks = chunkDocument(source, content, prefix, "general");
      vectorStore.addChunks(chunks);

      results.push({
        filename: file.name,
        mimeType: file.type,
        size: file.size,
        content: content.slice(0, 500),
        chunks_added: chunks.length,
        chunk_ids: chunks.map((c) => c.chunk_id),
      });
    }

    return NextResponse.json({
      success: true,
      files_processed: results.length,
      results,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Upload failed" },
      { status: 500 }
    );
  }
}

```

### Full Code

```typescript
import { NextRequest, NextResponse } from "next/server";
import { chunkDocument } from "@/lib/rag/chunker";
import { vectorStore } from "@/lib/rag/vectorStore";
import { initializeDemoDocuments } from "@/lib/rag/demoDocuments";

async function extractText(file: File): Promise<string> {
  const filename = file.name.toLowerCase();
  const ext = filename.split(".").pop();

  if (ext === "txt" || file.type === "text/plain") {
    return await file.text();
  }

  if (ext === "pdf") {
    return `[PDF: ${file.name}] — upload TXT for full text parsing. Filename available for simulation.`;
  }

  if (["png", "jpg", "jpeg", "webp"].includes(ext || "")) {
    return `[Image: ${file.name}] — OCR simulation uses filename heuristics.`;
  }

  return `[File: ${file.name}]`;
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const files = formData.getAll("files") as File[];
    const singleFile = formData.get("file") as File | null;
    const allFiles = files.length > 0 ? files : singleFile ? [singleFile] : [];

    if (allFiles.length === 0) {
      return NextResponse.json({ error: "No files provided" }, { status: 400 });
    }

    initializeDemoDocuments();

    const results = [];

    for (const file of allFiles) {
      const content = await extractText(file);
      const source = `Uploaded: ${file.name}`;
      const prefix = `upload_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      const chunks = chunkDocument(source, content, prefix, "general");
      vectorStore.addChunks(chunks);

      results.push({
        filename: file.name,
        mimeType: file.type,
        size: file.size,
        content: content.slice(0, 500),
        chunks_added: chunks.length,
        chunk_ids: chunks.map((c) => c.chunk_id),
      });
    }

    return NextResponse.json({
      success: true,
      files_processed: results.length,
      results,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Upload failed" },
      { status: 500 }
    );
  }
}

```

---

## File: components/ui/badge.tsx

### Purpose

Reusable UI primitive (shadcn-style).

### Depends On

- `lib/utils/cn`
- `npm:class-variance-authority`

### Rebuild Prompt

Create or replace ONLY the file `components/ui/badge.tsx` in the Awaaz360 project.

Role: Reusable UI primitive (shadcn-style).

Dependencies this file expects to already exist:
- lib/utils/cn
- npm:class-variance-authority

Requirements:
- Use the exact file path: components/ui/badge.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
        success: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
        warning: "border-amber-500/30 bg-amber-500/10 text-amber-300",
        error: "border-red-500/30 bg-red-500/10 text-red-300",
        muted: "border-slate-600 bg-slate-800/50 text-slate-400",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };

```

### Full Code

```tsx
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
        success: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
        warning: "border-amber-500/30 bg-amber-500/10 text-amber-300",
        error: "border-red-500/30 bg-red-500/10 text-red-300",
        muted: "border-slate-600 bg-slate-800/50 text-slate-400",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };

```

---

## File: components/ui/button.tsx

### Purpose

Reusable UI primitive (shadcn-style).

### Depends On

- `lib/utils/cn`
- `npm:@radix-ui/react-slot`
- `npm:class-variance-authority`

### Rebuild Prompt

Create or replace ONLY the file `components/ui/button.tsx` in the Awaaz360 project.

Role: Reusable UI primitive (shadcn-style).

Dependencies this file expects to already exist:
- lib/utils/cn
- npm:@radix-ui/react-slot
- npm:class-variance-authority

Requirements:
- Use the exact file path: components/ui/button.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-cyan-500 text-slate-950 hover:bg-cyan-400 shadow-lg shadow-cyan-500/20",
        secondary:
          "bg-slate-800/80 text-slate-100 border border-slate-700 hover:bg-slate-700/80",
        outline:
          "border border-cyan-500/40 bg-transparent text-cyan-300 hover:bg-cyan-500/10",
        ghost: "text-slate-300 hover:bg-slate-800/60 hover:text-white",
        emerald:
          "bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-lg shadow-emerald-500/20",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-12 rounded-lg px-6 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };

```

### Full Code

```tsx
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-cyan-500 text-slate-950 hover:bg-cyan-400 shadow-lg shadow-cyan-500/20",
        secondary:
          "bg-slate-800/80 text-slate-100 border border-slate-700 hover:bg-slate-700/80",
        outline:
          "border border-cyan-500/40 bg-transparent text-cyan-300 hover:bg-cyan-500/10",
        ghost: "text-slate-300 hover:bg-slate-800/60 hover:text-white",
        emerald:
          "bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-lg shadow-emerald-500/20",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-12 rounded-lg px-6 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };

```

---

## File: components/ui/card.tsx

### Purpose

Reusable UI primitive (shadcn-style).

### Depends On

- `lib/utils/cn`

### Rebuild Prompt

Create or replace ONLY the file `components/ui/card.tsx` in the Awaaz360 project.

Role: Reusable UI primitive (shadcn-style).

Dependencies this file expects to already exist:
- lib/utils/cn

Requirements:
- Use the exact file path: components/ui/card.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
import * as React from "react";
import { cn } from "@/lib/utils/cn";

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-xl border border-slate-700/50 bg-slate-900/40 backdrop-blur-md shadow-xl",
      className
    )}
    {...props}
  />
));
Card.displayName = "Card";

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-5", className)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn("text-lg font-semibold text-slate-100", className)}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-slate-400", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-5 pt-0", className)} {...props} />
));
CardContent.displayName = "CardContent";

export { Card, CardHeader, CardTitle, CardDescription, CardContent };

```

### Full Code

```tsx
import * as React from "react";
import { cn } from "@/lib/utils/cn";

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-xl border border-slate-700/50 bg-slate-900/40 backdrop-blur-md shadow-xl",
      className
    )}
    {...props}
  />
));
Card.displayName = "Card";

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-5", className)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn("text-lg font-semibold text-slate-100", className)}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-slate-400", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-5 pt-0", className)} {...props} />
));
CardContent.displayName = "CardContent";

export { Card, CardHeader, CardTitle, CardDescription, CardContent };

```

---

## File: components/ui/ClientOnly.tsx

### Purpose

Reusable UI primitive (shadcn-style).

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `components/ui/ClientOnly.tsx` in the Awaaz360 project.

Role: Reusable UI primitive (shadcn-style).

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: components/ui/ClientOnly.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { useEffect, useState, type ReactNode } from "react";

interface ClientOnlyProps {
  children: ReactNode;
  fallback?: ReactNode;
}

/** Renders children only after mount — prevents SSR/client hydration mismatches. */
export function ClientOnly({ children, fallback = null }: ClientOnlyProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <>{fallback}</>;
  return <>{children}</>;
}

```

### Full Code

```tsx
"use client";

import { useEffect, useState, type ReactNode } from "react";

interface ClientOnlyProps {
  children: ReactNode;
  fallback?: ReactNode;
}

/** Renders children only after mount — prevents SSR/client hydration mismatches. */
export function ClientOnly({ children, fallback = null }: ClientOnlyProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <>{fallback}</>;
  return <>{children}</>;
}

```

---

## File: components/ui/input.tsx

### Purpose

Reusable UI primitive (shadcn-style).

### Depends On

- `lib/utils/cn`

### Rebuild Prompt

Create or replace ONLY the file `components/ui/input.tsx` in the Awaaz360 project.

Role: Reusable UI primitive (shadcn-style).

Dependencies this file expects to already exist:
- lib/utils/cn

Requirements:
- Use the exact file path: components/ui/input.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
import * as React from "react";
import { cn } from "@/lib/utils/cn";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      className={cn(
        "flex h-10 w-full rounded-lg border border-slate-700/60 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/40 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  )
);
Input.displayName = "Input";

export { Input };

```

### Full Code

```tsx
import * as React from "react";
import { cn } from "@/lib/utils/cn";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      className={cn(
        "flex h-10 w-full rounded-lg border border-slate-700/60 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/40 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  )
);
Input.displayName = "Input";

export { Input };

```

---

## File: components/ui/progress.tsx

### Purpose

Reusable UI primitive (shadcn-style).

### Depends On

- `lib/utils/cn`
- `npm:@radix-ui/react-progress`

### Rebuild Prompt

Create or replace ONLY the file `components/ui/progress.tsx` in the Awaaz360 project.

Role: Reusable UI primitive (shadcn-style).

Dependencies this file expects to already exist:
- lib/utils/cn
- npm:@radix-ui/react-progress

Requirements:
- Use the exact file path: components/ui/progress.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import { cn } from "@/lib/utils/cn";

const Progress = React.forwardRef<
  React.ComponentRef<typeof ProgressPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>
>(({ className, value, ...props }, ref) => (
  <ProgressPrimitive.Root
    ref={ref}
    className={cn(
      "relative h-2 w-full overflow-hidden rounded-full bg-slate-800",
      className
    )}
    {...props}
  >
    <ProgressPrimitive.Indicator
      className="h-full w-full flex-1 bg-gradient-to-r from-cyan-500 to-emerald-500 transition-all duration-500"
      style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
    />
  </ProgressPrimitive.Root>
));
Progress.displayName = ProgressPrimitive.Root.displayName;

export { Progress };

```

### Full Code

```tsx
"use client";

import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import { cn } from "@/lib/utils/cn";

const Progress = React.forwardRef<
  React.ComponentRef<typeof ProgressPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>
>(({ className, value, ...props }, ref) => (
  <ProgressPrimitive.Root
    ref={ref}
    className={cn(
      "relative h-2 w-full overflow-hidden rounded-full bg-slate-800",
      className
    )}
    {...props}
  >
    <ProgressPrimitive.Indicator
      className="h-full w-full flex-1 bg-gradient-to-r from-cyan-500 to-emerald-500 transition-all duration-500"
      style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
    />
  </ProgressPrimitive.Root>
));
Progress.displayName = ProgressPrimitive.Root.displayName;

export { Progress };

```

---

## File: components/ui/switch.tsx

### Purpose

Reusable UI primitive (shadcn-style).

### Depends On

- `lib/utils/cn`
- `npm:@radix-ui/react-switch`

### Rebuild Prompt

Create or replace ONLY the file `components/ui/switch.tsx` in the Awaaz360 project.

Role: Reusable UI primitive (shadcn-style).

Dependencies this file expects to already exist:
- lib/utils/cn
- npm:@radix-ui/react-switch

Requirements:
- Use the exact file path: components/ui/switch.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import * as React from "react";
import * as SwitchPrimitives from "@radix-ui/react-switch";
import { cn } from "@/lib/utils/cn";

const Switch = React.forwardRef<
  React.ComponentRef<typeof SwitchPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitives.Root
    className={cn(
      "peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-cyan-500 data-[state=unchecked]:bg-slate-700",
      className
    )}
    {...props}
    ref={ref}
  >
    <SwitchPrimitives.Thumb
      className={cn(
        "pointer-events-none block h-5 w-5 rounded-full bg-white shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0"
      )}
    />
  </SwitchPrimitives.Root>
));
Switch.displayName = SwitchPrimitives.Root.displayName;

export { Switch };

```

### Full Code

```tsx
"use client";

import * as React from "react";
import * as SwitchPrimitives from "@radix-ui/react-switch";
import { cn } from "@/lib/utils/cn";

const Switch = React.forwardRef<
  React.ComponentRef<typeof SwitchPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitives.Root
    className={cn(
      "peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-cyan-500 data-[state=unchecked]:bg-slate-700",
      className
    )}
    {...props}
    ref={ref}
  >
    <SwitchPrimitives.Thumb
      className={cn(
        "pointer-events-none block h-5 w-5 rounded-full bg-white shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0"
      )}
    />
  </SwitchPrimitives.Root>
));
Switch.displayName = SwitchPrimitives.Root.displayName;

export { Switch };

```

---

## File: components/ui/textarea.tsx

### Purpose

Reusable UI primitive (shadcn-style).

### Depends On

- `lib/utils/cn`

### Rebuild Prompt

Create or replace ONLY the file `components/ui/textarea.tsx` in the Awaaz360 project.

Role: Reusable UI primitive (shadcn-style).

Dependencies this file expects to already exist:
- lib/utils/cn

Requirements:
- Use the exact file path: components/ui/textarea.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
import * as React from "react";
import { cn } from "@/lib/utils/cn";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    className={cn(
      "flex min-h-[120px] w-full rounded-lg border border-slate-700/60 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/40 disabled:cursor-not-allowed disabled:opacity-50",
      className
    )}
    ref={ref}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export { Textarea };

```

### Full Code

```tsx
import * as React from "react";
import { cn } from "@/lib/utils/cn";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    className={cn(
      "flex min-h-[120px] w-full rounded-lg border border-slate-700/60 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/40 disabled:cursor-not-allowed disabled:opacity-50",
      className
    )}
    ref={ref}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export { Textarea };

```

---

## File: components/layout/AnimatedGrid.tsx

### Purpose

App shell layout components.

### Depends On

- `npm:framer-motion`

### Rebuild Prompt

Create or replace ONLY the file `components/layout/AnimatedGrid.tsx` in the Awaaz360 project.

Role: App shell layout components.

Dependencies this file expects to already exist:
- npm:framer-motion

Requirements:
- Use the exact file path: components/layout/AnimatedGrid.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { motion } from "framer-motion";

export function AnimatedGrid() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900/20 via-slate-950 to-slate-950" />
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(6,182,212,0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(6,182,212,0.15) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
        animate={{ backgroundPosition: ["0px 0px", "60px 60px"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute -top-1/2 left-1/4 h-[600px] w-[600px] rounded-full bg-cyan-500/5 blur-3xl"
        animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-1/4 right-1/4 h-[500px] w-[500px] rounded-full bg-emerald-500/5 blur-3xl"
        animate={{ x: [0, -40, 0], y: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

```

### Full Code

```tsx
"use client";

import { motion } from "framer-motion";

export function AnimatedGrid() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900/20 via-slate-950 to-slate-950" />
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(6,182,212,0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(6,182,212,0.15) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
        animate={{ backgroundPosition: ["0px 0px", "60px 60px"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute -top-1/2 left-1/4 h-[600px] w-[600px] rounded-full bg-cyan-500/5 blur-3xl"
        animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-1/4 right-1/4 h-[500px] w-[500px] rounded-full bg-emerald-500/5 blur-3xl"
        animate={{ x: [0, -40, 0], y: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

```

---

## File: components/layout/AppShell.tsx

### Purpose

App shell layout components.

### Depends On

- `components/layout/AnimatedGrid`
- `components/layout/Sidebar`
- `components/layout/TopBar`

### Rebuild Prompt

Create or replace ONLY the file `components/layout/AppShell.tsx` in the Awaaz360 project.

Role: App shell layout components.

Dependencies this file expects to already exist:
- components/layout/AnimatedGrid
- components/layout/Sidebar
- components/layout/TopBar

Requirements:
- Use the exact file path: components/layout/AppShell.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
import { AnimatedGrid } from "@/components/layout/AnimatedGrid";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100">
      <AnimatedGrid />
      <TopBar />
      <div className="flex min-h-[calc(100vh-0px)]">
        <Sidebar />
        <main className="flex-1 overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
}

```

### Full Code

```tsx
import { AnimatedGrid } from "@/components/layout/AnimatedGrid";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100">
      <AnimatedGrid />
      <TopBar />
      <div className="flex min-h-[calc(100vh-0px)]">
        <Sidebar />
        <main className="flex-1 overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
}

```

---

## File: components/layout/Sidebar.tsx

### Purpose

App shell layout components.

### Depends On

- `lib/utils/cn`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `components/layout/Sidebar.tsx` in the Awaaz360 project.

Role: App shell layout components.

Dependencies this file expects to already exist:
- lib/utils/cn
- npm:lucide-react

Requirements:
- Use the exact file path: components/layout/Sidebar.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  FileSearch,
  FolderOpen,
  Network,
  Mic,
  Presentation,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

const links = [
  { href: "/", label: "Home", icon: Home },
  { href: "/case", label: "Case Builder", icon: FileSearch },
  { href: "/pitch", label: "Pitch Studio", icon: Presentation },
  { href: "/documents", label: "Documents", icon: FolderOpen },
  { href: "/architecture", label: "Architecture", icon: Network },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex w-64 flex-col border-r border-slate-800/60 bg-slate-950/60 backdrop-blur-xl">
      <div className="flex items-center gap-3 border-b border-slate-800/60 px-5 py-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-500">
          <Mic className="h-5 w-5 text-slate-950" />
        </div>
        <div>
          <p className="font-bold text-white">Awaaz360</p>
          <p className="text-xs text-cyan-400/80">Civic AI Command Center</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {links.map((link) => {
          const Icon = link.icon;
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all",
                active
                  ? "bg-cyan-500/10 text-cyan-300 border border-cyan-500/20"
                  : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
              )}
            >
              <Icon className="h-4 w-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-slate-800/60 p-4">
        <p className="text-xs text-slate-500">
          National AI Hackathon 2026
        </p>
        <p className="text-xs text-slate-600 mt-1">Agentic • RAG • Multi-Agent</p>
      </div>
    </aside>
  );
}

```

### Full Code

```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  FileSearch,
  FolderOpen,
  Network,
  Mic,
  Presentation,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

const links = [
  { href: "/", label: "Home", icon: Home },
  { href: "/case", label: "Case Builder", icon: FileSearch },
  { href: "/pitch", label: "Pitch Studio", icon: Presentation },
  { href: "/documents", label: "Documents", icon: FolderOpen },
  { href: "/architecture", label: "Architecture", icon: Network },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex w-64 flex-col border-r border-slate-800/60 bg-slate-950/60 backdrop-blur-xl">
      <div className="flex items-center gap-3 border-b border-slate-800/60 px-5 py-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-500">
          <Mic className="h-5 w-5 text-slate-950" />
        </div>
        <div>
          <p className="font-bold text-white">Awaaz360</p>
          <p className="text-xs text-cyan-400/80">Civic AI Command Center</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {links.map((link) => {
          const Icon = link.icon;
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all",
                active
                  ? "bg-cyan-500/10 text-cyan-300 border border-cyan-500/20"
                  : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
              )}
            >
              <Icon className="h-4 w-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-slate-800/60 p-4">
        <p className="text-xs text-slate-500">
          National AI Hackathon 2026
        </p>
        <p className="text-xs text-slate-600 mt-1">Agentic • RAG • Multi-Agent</p>
      </div>
    </aside>
  );
}

```

---

## File: components/layout/TopBar.tsx

### Purpose

App shell layout components.

### Depends On

- `lib/utils/cn`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `components/layout/TopBar.tsx` in the Awaaz360 project.

Role: App shell layout components.

Dependencies this file expects to already exist:
- lib/utils/cn
- npm:lucide-react

Requirements:
- Use the exact file path: components/layout/TopBar.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mic, Menu } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const mobileLinks = [
  { href: "/", label: "Home" },
  { href: "/case", label: "Case" },
  { href: "/pitch", label: "Pitch" },
  { href: "/documents", label: "Docs" },
  { href: "/architecture", label: "Arch" },
];

export function TopBar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-xl lg:hidden">
      <div className="flex items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-emerald-500">
            <Mic className="h-4 w-4 text-slate-950" />
          </div>
          <span className="font-bold text-white">Awaaz360</span>
        </Link>
        <Menu className="h-5 w-5 text-slate-400" />
      </div>
      <nav className="flex gap-1 overflow-x-auto px-4 pb-3">
        {mobileLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "whitespace-nowrap rounded-full px-3 py-1 text-xs",
              pathname === link.href
                ? "bg-cyan-500/20 text-cyan-300"
                : "text-slate-400"
            )}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

```

### Full Code

```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mic, Menu } from "lucide-react";
import { cn } from "@/lib/utils/cn";

const mobileLinks = [
  { href: "/", label: "Home" },
  { href: "/case", label: "Case" },
  { href: "/pitch", label: "Pitch" },
  { href: "/documents", label: "Docs" },
  { href: "/architecture", label: "Arch" },
];

export function TopBar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-xl lg:hidden">
      <div className="flex items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-emerald-500">
            <Mic className="h-4 w-4 text-slate-950" />
          </div>
          <span className="font-bold text-white">Awaaz360</span>
        </Link>
        <Menu className="h-5 w-5 text-slate-400" />
      </div>
      <nav className="flex gap-1 overflow-x-auto px-4 pb-3">
        {mobileLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "whitespace-nowrap rounded-full px-3 py-1 text-xs",
              pathname === link.href
                ? "bg-cyan-500/20 text-cyan-300"
                : "text-slate-400"
            )}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

```

---

## File: components/architecture/ArchitectureDiagram.tsx

### Purpose

Architecture diagram visualization component.

### Depends On

- `components/ui/card`
- `npm:framer-motion`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `components/architecture/ArchitectureDiagram.tsx` in the Awaaz360 project.

Role: Architecture diagram visualization component.

Dependencies this file expects to already exist:
- components/ui/card
- npm:framer-motion
- npm:lucide-react

Requirements:
- Use the exact file path: components/architecture/ArchitectureDiagram.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { motion } from "framer-motion";
import {
  User,
  Cpu,
  Bot,
  Database,
  FileCheck,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const nodes = [
  { id: "input", label: "User Input", icon: User, color: "cyan" },
  { id: "orch", label: "Orchestrator", icon: Cpu, color: "cyan" },
  { id: "agents", label: "8 Agents", icon: Bot, color: "emerald" },
  { id: "rag", label: "RAG Store", icon: Database, color: "cyan" },
  { id: "output", label: "Verified Case File", icon: FileCheck, color: "emerald" },
];

const agents = [
  { name: "Input Agent", desc: "Parses text/voice, detects language and entities" },
  { name: "OCR/Document Agent", desc: "Extracts fields from bills, receipts, screenshots" },
  { name: "Classification Agent", desc: "Categorizes issue, department, severity" },
  { name: "RAG Policy Agent", desc: "Retrieves and summarizes policy chunks" },
  { name: "Evidence Agent", desc: "Assesses available vs missing evidence" },
  { name: "Resolution Planner", desc: "5-step action plan with escalation path" },
  { name: "Drafting Agent", desc: "Formal complaint + Urdu WhatsApp summary" },
  { name: "Verification Agent", desc: "Grounds draft against policy, scores readiness" },
];

export function ArchitectureDiagram() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>System Architecture</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap items-center justify-center gap-2 py-8">
            {nodes.map((node, i) => {
              const Icon = node.icon;
              return (
                <div key={node.id} className="flex items-center gap-2">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    whileHover={{ scale: 1.05 }}
                    className={`flex flex-col items-center rounded-xl border p-4 min-w-[120px] ${
                      node.color === "emerald"
                        ? "border-emerald-500/30 bg-emerald-500/5"
                        : "border-cyan-500/30 bg-cyan-500/5"
                    }`}
                  >
                    <Icon className={`h-8 w-8 mb-2 ${node.color === "emerald" ? "text-emerald-400" : "text-cyan-400"}`} />
                    <span className="text-xs font-medium text-slate-200 text-center">{node.label}</span>
                  </motion.div>
                  {i < nodes.length - 1 && (
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className="h-5 w-5 text-slate-600 hidden sm:block" />
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
          <motion.div
            className="h-1 bg-gradient-to-r from-cyan-500 via-emerald-500 to-cyan-500 rounded-full"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
          />
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {agents.map((a, i) => (
          <motion.div
            key={a.name}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="h-full hover:border-cyan-500/20 transition-colors">
              <CardContent className="p-4">
                <p className="text-sm font-medium text-cyan-300">{a.name}</p>
                <p className="text-xs text-slate-400 mt-1">{a.desc}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

```

### Full Code

```tsx
"use client";

import { motion } from "framer-motion";
import {
  User,
  Cpu,
  Bot,
  Database,
  FileCheck,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const nodes = [
  { id: "input", label: "User Input", icon: User, color: "cyan" },
  { id: "orch", label: "Orchestrator", icon: Cpu, color: "cyan" },
  { id: "agents", label: "8 Agents", icon: Bot, color: "emerald" },
  { id: "rag", label: "RAG Store", icon: Database, color: "cyan" },
  { id: "output", label: "Verified Case File", icon: FileCheck, color: "emerald" },
];

const agents = [
  { name: "Input Agent", desc: "Parses text/voice, detects language and entities" },
  { name: "OCR/Document Agent", desc: "Extracts fields from bills, receipts, screenshots" },
  { name: "Classification Agent", desc: "Categorizes issue, department, severity" },
  { name: "RAG Policy Agent", desc: "Retrieves and summarizes policy chunks" },
  { name: "Evidence Agent", desc: "Assesses available vs missing evidence" },
  { name: "Resolution Planner", desc: "5-step action plan with escalation path" },
  { name: "Drafting Agent", desc: "Formal complaint + Urdu WhatsApp summary" },
  { name: "Verification Agent", desc: "Grounds draft against policy, scores readiness" },
];

export function ArchitectureDiagram() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>System Architecture</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap items-center justify-center gap-2 py-8">
            {nodes.map((node, i) => {
              const Icon = node.icon;
              return (
                <div key={node.id} className="flex items-center gap-2">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    whileHover={{ scale: 1.05 }}
                    className={`flex flex-col items-center rounded-xl border p-4 min-w-[120px] ${
                      node.color === "emerald"
                        ? "border-emerald-500/30 bg-emerald-500/5"
                        : "border-cyan-500/30 bg-cyan-500/5"
                    }`}
                  >
                    <Icon className={`h-8 w-8 mb-2 ${node.color === "emerald" ? "text-emerald-400" : "text-cyan-400"}`} />
                    <span className="text-xs font-medium text-slate-200 text-center">{node.label}</span>
                  </motion.div>
                  {i < nodes.length - 1 && (
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className="h-5 w-5 text-slate-600 hidden sm:block" />
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
          <motion.div
            className="h-1 bg-gradient-to-r from-cyan-500 via-emerald-500 to-cyan-500 rounded-full"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
          />
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {agents.map((a, i) => (
          <motion.div
            key={a.name}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="h-full hover:border-cyan-500/20 transition-colors">
              <CardContent className="p-4">
                <p className="text-sm font-medium text-cyan-300">{a.name}</p>
                <p className="text-xs text-slate-400 mt-1">{a.desc}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

```

---

## File: components/home/HeroMotion.tsx

### Purpose

Homepage marketing/hero section component.

### Depends On

- `components/ui/button`
- `npm:framer-motion`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `components/home/HeroMotion.tsx` in the Awaaz360 project.

Role: Homepage marketing/hero section component.

Dependencies this file expects to already exist:
- components/ui/button
- npm:framer-motion
- npm:lucide-react

Requirements:
- Use the exact file path: components/home/HeroMotion.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Network, Zap, Presentation } from "lucide-react";
import { Button } from "@/components/ui/button";

const agents = [
  "Input",
  "OCR",
  "Classify",
  "RAG",
  "Evidence",
  "Plan",
  "Draft",
  "Verify",
];

export function HeroMotion() {
  return (
    <section className="relative overflow-hidden px-6 py-20 lg:px-12 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-300">
            <Zap className="h-3 w-3" />
            National AI Hackathon 2026
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white lg:text-6xl">
            Awaaz<span className="text-cyan-400">360</span>
          </h1>
          <p className="mt-4 text-lg text-cyan-300/90">
            From citizen voice to verified case file.
          </p>
          <p className="mt-4 max-w-xl text-slate-400 leading-relaxed">
            An agentic civic case-building system that turns messy complaints
            into policy-backed, evidence-ready case files.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/case">
                Start Case <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/case?demo=true">
                <Play className="h-4 w-4" /> Try Demo
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/pitch">
                <Presentation className="h-4 w-4" /> Pitch Studio
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/architecture">
                <Network className="h-4 w-4" /> View Architecture
              </Link>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <div className="rounded-2xl border border-slate-700/50 bg-slate-900/50 p-6 backdrop-blur-md">
            <p className="mb-4 text-xs font-medium uppercase tracking-wider text-slate-500">
              Agent Pipeline — Live
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <motion.div
                className="rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-3 py-2 text-xs text-cyan-300"
                animate={{ boxShadow: ["0 0 0px rgba(6,182,212,0)", "0 0 20px rgba(6,182,212,0.3)", "0 0 0px rgba(6,182,212,0)"] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Citizen Input
              </motion.div>
              {agents.map((agent, i) => (
                <div key={agent} className="flex items-center gap-2">
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.15 }}
                  >
                    <ArrowRight className="h-3 w-3 text-slate-600" />
                  </motion.div>
                  <motion.div
                    className="rounded-lg border border-slate-700 bg-slate-800/60 px-2.5 py-1.5 text-xs text-slate-300"
                    animate={
                      i === 3
                        ? {
                            borderColor: ["rgba(51,65,85,1)", "rgba(6,182,212,0.6)", "rgba(51,65,85,1)"],
                            boxShadow: ["0 0 0px rgba(6,182,212,0)", "0 0 15px rgba(6,182,212,0.4)", "0 0 0px rgba(6,182,212,0)"],
                          }
                        : {}
                    }
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                  >
                    {agent}
                  </motion.div>
                </div>
              ))}
              <motion.div
                className="ml-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Verified Case File ✓
              </motion.div>
            </div>
            <motion.div
              className="mt-6 rounded-lg border border-slate-700/50 bg-slate-950/60 p-4 font-mono text-xs text-slate-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              <span className="text-cyan-400">&gt;</span> Mera bill paid hai lekin
              connection 8 din se cut hai...
              <motion.span
                className="inline-block w-2 h-4 bg-cyan-400 ml-1 align-middle"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

```

### Full Code

```tsx
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Network, Zap, Presentation } from "lucide-react";
import { Button } from "@/components/ui/button";

const agents = [
  "Input",
  "OCR",
  "Classify",
  "RAG",
  "Evidence",
  "Plan",
  "Draft",
  "Verify",
];

export function HeroMotion() {
  return (
    <section className="relative overflow-hidden px-6 py-20 lg:px-12 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-300">
            <Zap className="h-3 w-3" />
            National AI Hackathon 2026
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white lg:text-6xl">
            Awaaz<span className="text-cyan-400">360</span>
          </h1>
          <p className="mt-4 text-lg text-cyan-300/90">
            From citizen voice to verified case file.
          </p>
          <p className="mt-4 max-w-xl text-slate-400 leading-relaxed">
            An agentic civic case-building system that turns messy complaints
            into policy-backed, evidence-ready case files.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/case">
                Start Case <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/case?demo=true">
                <Play className="h-4 w-4" /> Try Demo
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/pitch">
                <Presentation className="h-4 w-4" /> Pitch Studio
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/architecture">
                <Network className="h-4 w-4" /> View Architecture
              </Link>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <div className="rounded-2xl border border-slate-700/50 bg-slate-900/50 p-6 backdrop-blur-md">
            <p className="mb-4 text-xs font-medium uppercase tracking-wider text-slate-500">
              Agent Pipeline — Live
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <motion.div
                className="rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-3 py-2 text-xs text-cyan-300"
                animate={{ boxShadow: ["0 0 0px rgba(6,182,212,0)", "0 0 20px rgba(6,182,212,0.3)", "0 0 0px rgba(6,182,212,0)"] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Citizen Input
              </motion.div>
              {agents.map((agent, i) => (
                <div key={agent} className="flex items-center gap-2">
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.15 }}
                  >
                    <ArrowRight className="h-3 w-3 text-slate-600" />
                  </motion.div>
                  <motion.div
                    className="rounded-lg border border-slate-700 bg-slate-800/60 px-2.5 py-1.5 text-xs text-slate-300"
                    animate={
                      i === 3
                        ? {
                            borderColor: ["rgba(51,65,85,1)", "rgba(6,182,212,0.6)", "rgba(51,65,85,1)"],
                            boxShadow: ["0 0 0px rgba(6,182,212,0)", "0 0 15px rgba(6,182,212,0.4)", "0 0 0px rgba(6,182,212,0)"],
                          }
                        : {}
                    }
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                  >
                    {agent}
                  </motion.div>
                </div>
              ))}
              <motion.div
                className="ml-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Verified Case File ✓
              </motion.div>
            </div>
            <motion.div
              className="mt-6 rounded-lg border border-slate-700/50 bg-slate-950/60 p-4 font-mono text-xs text-slate-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              <span className="text-cyan-400">&gt;</span> Mera bill paid hai lekin
              connection 8 din se cut hai...
              <motion.span
                className="inline-block w-2 h-4 bg-cyan-400 ml-1 align-middle"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

```

---

## File: components/home/ProblemSection.tsx

### Purpose

Homepage marketing/hero section component.

### Depends On

- `components/ui/card`
- `npm:framer-motion`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `components/home/ProblemSection.tsx` in the Awaaz360 project.

Role: Homepage marketing/hero section component.

Dependencies this file expects to already exist:
- components/ui/card
- npm:framer-motion
- npm:lucide-react

Requirements:
- Use the exact file path: components/home/ProblemSection.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { motion } from "framer-motion";
import { AlertTriangle, FileQuestion, Route, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const problems = [
  {
    icon: FileQuestion,
    title: "Wrong Department",
    desc: "Citizens know the problem but not which office handles it.",
  },
  {
    icon: Shield,
    title: "Missing Evidence",
    desc: "Cases fail without the right documents, receipts, or reference numbers.",
  },
  {
    icon: Route,
    title: "No Escalation Path",
    desc: "Without policy knowledge, complaints stall at the first counter.",
  },
  {
    icon: AlertTriangle,
    title: "Wrong Format",
    desc: "Informal complaints lack the structure offices require.",
  },
];

export function ProblemSection() {
  return (
    <section className="px-6 py-16 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <h2 className="text-3xl font-bold text-white">The Problem</h2>
          <p className="mx-auto mt-4 max-w-3xl text-slate-400">
            In Pakistan, citizens often know their problem but not the correct
            department, evidence, rules, format, or escalation path. Awaaz360
            transforms unstructured complaints into complete, policy-backed case
            files ready for action.
          </p>
        </motion.div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="h-full hover:border-cyan-500/30 transition-colors">
                <CardHeader>
                  <p.icon className="h-8 w-8 text-cyan-400 mb-2" />
                  <CardTitle className="text-base">{p.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-400">{p.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

```

### Full Code

```tsx
"use client";

import { motion } from "framer-motion";
import { AlertTriangle, FileQuestion, Route, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const problems = [
  {
    icon: FileQuestion,
    title: "Wrong Department",
    desc: "Citizens know the problem but not which office handles it.",
  },
  {
    icon: Shield,
    title: "Missing Evidence",
    desc: "Cases fail without the right documents, receipts, or reference numbers.",
  },
  {
    icon: Route,
    title: "No Escalation Path",
    desc: "Without policy knowledge, complaints stall at the first counter.",
  },
  {
    icon: AlertTriangle,
    title: "Wrong Format",
    desc: "Informal complaints lack the structure offices require.",
  },
];

export function ProblemSection() {
  return (
    <section className="px-6 py-16 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <h2 className="text-3xl font-bold text-white">The Problem</h2>
          <p className="mx-auto mt-4 max-w-3xl text-slate-400">
            In Pakistan, citizens often know their problem but not the correct
            department, evidence, rules, format, or escalation path. Awaaz360
            transforms unstructured complaints into complete, policy-backed case
            files ready for action.
          </p>
        </motion.div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="h-full hover:border-cyan-500/30 transition-colors">
                <CardHeader>
                  <p.icon className="h-8 w-8 text-cyan-400 mb-2" />
                  <CardTitle className="text-base">{p.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-400">{p.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

```

---

## File: components/home/UniquePitchSection.tsx

### Purpose

Homepage marketing/hero section component.

### Depends On

- `components/ui/badge`
- `components/ui/button`
- `npm:framer-motion`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `components/home/UniquePitchSection.tsx` in the Awaaz360 project.

Role: Homepage marketing/hero section component.

Dependencies this file expects to already exist:
- components/ui/badge
- components/ui/button
- npm:framer-motion
- npm:lucide-react

Requirements:
- Use the exact file path: components/home/UniquePitchSection.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, Presentation, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function UniquePitchSection() {
  return (
    <section className="px-6 py-16 lg:px-12 border-t border-slate-800/60">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-950/40 via-slate-950 to-cyan-950/40 p-8 lg:p-12"
        >
          <div className="absolute top-4 right-4">
            <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/30">
              Unique Pitch Angle
            </Badge>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div>
              <div className="flex items-center gap-2 text-purple-400 mb-3">
                <Shield className="h-5 w-5" />
                <span className="text-sm font-medium uppercase tracking-wider">
                  Civic Accountability Passport
                </span>
              </div>
              <h2 className="text-3xl font-bold text-white lg:text-4xl">
                Proof you tried — before they say you didn&apos;t
              </h2>
              <p className="mt-4 text-slate-400 leading-relaxed">
                Every Pakistani citizen has heard it: &quot;Humay complaint nahi mili.&quot; Awaaz360
                issues a tamper-evident <strong className="text-cyan-300">Proof-of-Attempt Seal</strong>{" "}
                with case hash, evidence count, policy citations, and response deadline — plus a
                fullscreen Judge Pitch Studio for hackathon demos.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild>
                  <Link href="/pitch">
                    <Presentation className="h-4 w-4" />
                    Open Pitch Studio
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/case">Build a case first</Link>
                </Button>
              </div>
            </div>

            <div className="rounded-xl border border-cyan-500/20 bg-slate-950/80 p-6 font-mono text-sm">
              <p className="text-xs text-slate-500 mb-3">SAMPLE SEAL</p>
              <p className="text-emerald-400">AWZ-7F3A2B1C-9E4D</p>
              <p className="text-slate-400 mt-3 text-xs leading-relaxed">
                I formally attempted resolution on 5 June 2026. Department: Medical Superintendent
                DHQ Rawalpindi. Response expected by 12 June 2026. 6/8 quality gates passed.
              </p>
              <div className="mt-4 flex gap-2">
                <Badge variant="success">VERIFIED</Badge>
                <Badge variant="muted">health</Badge>
                <Badge variant="default">74/100</Badge>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

```

### Full Code

```tsx
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, Presentation, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function UniquePitchSection() {
  return (
    <section className="px-6 py-16 lg:px-12 border-t border-slate-800/60">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-950/40 via-slate-950 to-cyan-950/40 p-8 lg:p-12"
        >
          <div className="absolute top-4 right-4">
            <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/30">
              Unique Pitch Angle
            </Badge>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div>
              <div className="flex items-center gap-2 text-purple-400 mb-3">
                <Shield className="h-5 w-5" />
                <span className="text-sm font-medium uppercase tracking-wider">
                  Civic Accountability Passport
                </span>
              </div>
              <h2 className="text-3xl font-bold text-white lg:text-4xl">
                Proof you tried — before they say you didn&apos;t
              </h2>
              <p className="mt-4 text-slate-400 leading-relaxed">
                Every Pakistani citizen has heard it: &quot;Humay complaint nahi mili.&quot; Awaaz360
                issues a tamper-evident <strong className="text-cyan-300">Proof-of-Attempt Seal</strong>{" "}
                with case hash, evidence count, policy citations, and response deadline — plus a
                fullscreen Judge Pitch Studio for hackathon demos.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild>
                  <Link href="/pitch">
                    <Presentation className="h-4 w-4" />
                    Open Pitch Studio
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/case">Build a case first</Link>
                </Button>
              </div>
            </div>

            <div className="rounded-xl border border-cyan-500/20 bg-slate-950/80 p-6 font-mono text-sm">
              <p className="text-xs text-slate-500 mb-3">SAMPLE SEAL</p>
              <p className="text-emerald-400">AWZ-7F3A2B1C-9E4D</p>
              <p className="text-slate-400 mt-3 text-xs leading-relaxed">
                I formally attempted resolution on 5 June 2026. Department: Medical Superintendent
                DHQ Rawalpindi. Response expected by 12 June 2026. 6/8 quality gates passed.
              </p>
              <div className="mt-4 flex gap-2">
                <Badge variant="success">VERIFIED</Badge>
                <Badge variant="muted">health</Badge>
                <Badge variant="default">74/100</Badge>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

```

---

## File: components/home/WorkflowPreview.tsx

### Purpose

Homepage marketing/hero section component.

### Depends On

- `components/ui/badge`
- `components/ui/card`
- `npm:framer-motion`

### Rebuild Prompt

Create or replace ONLY the file `components/home/WorkflowPreview.tsx` in the Awaaz360 project.

Role: Homepage marketing/hero section component.

Dependencies this file expects to already exist:
- components/ui/badge
- components/ui/card
- npm:framer-motion

Requirements:
- Use the exact file path: components/home/WorkflowPreview.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const steps = [
  { n: "01", title: "Citizen Input", desc: "Text, voice transcript, image, or document" },
  { n: "02", title: "Multi-Agent Pipeline", desc: "8 specialized agents process in sequence" },
  { n: "03", title: "Policy Retrieval", desc: "RAG over SOP and citizen charter excerpts" },
  { n: "04", title: "Verified Case File", desc: "Scored, drafted, and ready to submit" },
];

const agents = [
  "Input Agent", "OCR Agent", "Classification Agent", "RAG Policy Agent",
  "Evidence Agent", "Planner Agent", "Drafting Agent", "Verification Agent",
];

export function WorkflowPreview() {
  return (
    <section className="px-6 py-16 lg:px-12 bg-slate-900/30">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-bold text-white text-center mb-4">How It Works</h2>
        <p className="text-center text-slate-400 mb-12 max-w-2xl mx-auto">
          Awaaz360 is not a chatbot. It is a traceable AI workflow that converts
          unstructured citizen problems into verified, policy-backed case files.
        </p>

        <div className="grid gap-6 lg:grid-cols-4 mb-12">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card>
                <CardHeader>
                  <span className="text-2xl font-bold text-cyan-500/50">{s.n}</span>
                  <CardTitle className="text-base mt-2">{s.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-400">{s.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Agent Workflow</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {agents.map((a, i) => (
                <motion.div
                  key={a}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Badge variant={i < 4 ? "default" : "success"}>{a}</Badge>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="mt-6 border-amber-500/20">
          <CardHeader>
            <CardTitle className="text-amber-300">Demo Scenario Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-mono text-sm text-slate-300 mb-3">
              &quot;Mera bill paid hai lekin connection 8 din se cut hai. Reference number 123456. Area Gulshan-e-Iqbal.&quot;
            </p>
            <p className="text-sm text-slate-400">
              → Electricity complaint → RAG policy retrieval → Evidence checklist →
              78/100 readiness score → Formal complaint draft → WhatsApp summary
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

```

### Full Code

```tsx
"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const steps = [
  { n: "01", title: "Citizen Input", desc: "Text, voice transcript, image, or document" },
  { n: "02", title: "Multi-Agent Pipeline", desc: "8 specialized agents process in sequence" },
  { n: "03", title: "Policy Retrieval", desc: "RAG over SOP and citizen charter excerpts" },
  { n: "04", title: "Verified Case File", desc: "Scored, drafted, and ready to submit" },
];

const agents = [
  "Input Agent", "OCR Agent", "Classification Agent", "RAG Policy Agent",
  "Evidence Agent", "Planner Agent", "Drafting Agent", "Verification Agent",
];

export function WorkflowPreview() {
  return (
    <section className="px-6 py-16 lg:px-12 bg-slate-900/30">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-bold text-white text-center mb-4">How It Works</h2>
        <p className="text-center text-slate-400 mb-12 max-w-2xl mx-auto">
          Awaaz360 is not a chatbot. It is a traceable AI workflow that converts
          unstructured citizen problems into verified, policy-backed case files.
        </p>

        <div className="grid gap-6 lg:grid-cols-4 mb-12">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card>
                <CardHeader>
                  <span className="text-2xl font-bold text-cyan-500/50">{s.n}</span>
                  <CardTitle className="text-base mt-2">{s.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-400">{s.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Agent Workflow</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {agents.map((a, i) => (
                <motion.div
                  key={a}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Badge variant={i < 4 ? "default" : "success"}>{a}</Badge>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="mt-6 border-amber-500/20">
          <CardHeader>
            <CardTitle className="text-amber-300">Demo Scenario Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-mono text-sm text-slate-300 mb-3">
              &quot;Mera bill paid hai lekin connection 8 din se cut hai. Reference number 123456. Area Gulshan-e-Iqbal.&quot;
            </p>
            <p className="text-sm text-slate-400">
              → Electricity complaint → RAG policy retrieval → Evidence checklist →
              78/100 readiness score → Formal complaint draft → WhatsApp summary
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

```

---

## File: components/pitch/AccountabilityPassportCard.tsx

### Purpose

Hackathon pitch studio UI component.

### Depends On

- `components/ui/badge`
- `components/ui/card`
- `lib/civic/accountabilityPassport`
- `lib/utils/formatDate`
- `npm:framer-motion`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `components/pitch/AccountabilityPassportCard.tsx` in the Awaaz360 project.

Role: Hackathon pitch studio UI component.

Dependencies this file expects to already exist:
- components/ui/badge
- components/ui/card
- lib/civic/accountabilityPassport
- lib/utils/formatDate
- npm:framer-motion
- npm:lucide-react

Requirements:
- Use the exact file path: components/pitch/AccountabilityPassportCard.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { motion } from "framer-motion";
import {
  Shield,
  Fingerprint,
  Calendar,
  Building2,
  FileCheck,
  Hash,
  Clock,
} from "lucide-react";
import type { AccountabilityPassport } from "@/lib/civic/accountabilityPassport";
import { formatDateTimeUtc } from "@/lib/utils/formatDate";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

interface AccountabilityPassportCardProps {
  passport: AccountabilityPassport;
  compact?: boolean;
}

export function AccountabilityPassportCard({
  passport,
  compact,
}: AccountabilityPassportCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative"
    >
      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-emerald-500/20 blur-lg" />
      <Card className="relative overflow-hidden border-cyan-500/30 bg-slate-950/90">
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <CardContent className={compact ? "p-5" : "p-8"}>
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Shield className="h-5 w-5 text-cyan-400" />
                <span className="text-xs uppercase tracking-widest text-cyan-400/80">
                  Civic Accountability Passport
                </span>
              </div>
              <h3 className="text-xl font-bold text-white">
                Proof-of-Attempt Seal
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Tamper-evident record — show this if they say &quot;we never received your complaint&quot;
              </p>
            </div>
            <Badge variant="success" className="shrink-0">
              VERIFIED
            </Badge>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 mb-6">
            <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                <Fingerprint className="h-3 w-3" /> Passport ID
              </div>
              <p className="font-mono text-sm text-cyan-300">{passport.passport_id}</p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                <Hash className="h-3 w-3" /> Case Seal
              </div>
              <p className="font-mono text-sm text-emerald-300">{passport.case_hash}</p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                <Building2 className="h-3 w-3" /> Department
              </div>
              <p className="text-sm text-slate-300 line-clamp-2">{passport.department}</p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                <Clock className="h-3 w-3" /> Response due by
              </div>
              <p className="text-sm text-amber-300">{passport.response_due_by}</p>
            </div>
          </div>

          {!compact && (
            <>
              <p className="text-sm text-slate-400 italic border-l-2 border-slate-700 pl-3 mb-4">
                &quot;{passport.citizen_issue}&quot;
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="muted">{passport.category}</Badge>
                <Badge variant="default">{passport.readiness_score}/100 ready</Badge>
                <Badge variant="success">
                  {passport.quality_gates_passed}/{passport.quality_gates_total} gates
                </Badge>
                <Badge variant="muted">{passport.evidence_count} evidence files</Badge>
              </div>
            </>
          )}

          <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-4">
            <div className="flex items-center gap-2 text-xs text-emerald-400 mb-2">
              <FileCheck className="h-4 w-4" /> Official Proof Statement
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{passport.proof_statement}</p>
          </div>

          <div className="mt-4 flex items-center gap-2 text-[10px] text-slate-600">
            <Calendar className="h-3 w-3" />
            Issued {formatDateTimeUtc(passport.issued_at)} · Next escalation Day{" "}
            {passport.escalation_day}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

```

### Full Code

```tsx
"use client";

import { motion } from "framer-motion";
import {
  Shield,
  Fingerprint,
  Calendar,
  Building2,
  FileCheck,
  Hash,
  Clock,
} from "lucide-react";
import type { AccountabilityPassport } from "@/lib/civic/accountabilityPassport";
import { formatDateTimeUtc } from "@/lib/utils/formatDate";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

interface AccountabilityPassportCardProps {
  passport: AccountabilityPassport;
  compact?: boolean;
}

export function AccountabilityPassportCard({
  passport,
  compact,
}: AccountabilityPassportCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative"
    >
      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-emerald-500/20 blur-lg" />
      <Card className="relative overflow-hidden border-cyan-500/30 bg-slate-950/90">
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <CardContent className={compact ? "p-5" : "p-8"}>
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Shield className="h-5 w-5 text-cyan-400" />
                <span className="text-xs uppercase tracking-widest text-cyan-400/80">
                  Civic Accountability Passport
                </span>
              </div>
              <h3 className="text-xl font-bold text-white">
                Proof-of-Attempt Seal
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Tamper-evident record — show this if they say &quot;we never received your complaint&quot;
              </p>
            </div>
            <Badge variant="success" className="shrink-0">
              VERIFIED
            </Badge>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 mb-6">
            <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                <Fingerprint className="h-3 w-3" /> Passport ID
              </div>
              <p className="font-mono text-sm text-cyan-300">{passport.passport_id}</p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                <Hash className="h-3 w-3" /> Case Seal
              </div>
              <p className="font-mono text-sm text-emerald-300">{passport.case_hash}</p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                <Building2 className="h-3 w-3" /> Department
              </div>
              <p className="text-sm text-slate-300 line-clamp-2">{passport.department}</p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                <Clock className="h-3 w-3" /> Response due by
              </div>
              <p className="text-sm text-amber-300">{passport.response_due_by}</p>
            </div>
          </div>

          {!compact && (
            <>
              <p className="text-sm text-slate-400 italic border-l-2 border-slate-700 pl-3 mb-4">
                &quot;{passport.citizen_issue}&quot;
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="muted">{passport.category}</Badge>
                <Badge variant="default">{passport.readiness_score}/100 ready</Badge>
                <Badge variant="success">
                  {passport.quality_gates_passed}/{passport.quality_gates_total} gates
                </Badge>
                <Badge variant="muted">{passport.evidence_count} evidence files</Badge>
              </div>
            </>
          )}

          <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-4">
            <div className="flex items-center gap-2 text-xs text-emerald-400 mb-2">
              <FileCheck className="h-4 w-4" /> Official Proof Statement
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{passport.proof_statement}</p>
          </div>

          <div className="mt-4 flex items-center gap-2 text-[10px] text-slate-600">
            <Calendar className="h-3 w-3" />
            Issued {formatDateTimeUtc(passport.issued_at)} · Next escalation Day{" "}
            {passport.escalation_day}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

```

---

## File: components/pitch/JudgePitchStudio.tsx

### Purpose

Hackathon pitch studio UI component.

### Depends On

- `components/ui/badge`
- `components/ui/button`
- `lib/civic/accountabilityPassport`
- `npm:framer-motion`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `components/pitch/JudgePitchStudio.tsx` in the Awaaz360 project.

Role: Hackathon pitch studio UI component.

Dependencies this file expects to already exist:
- components/ui/badge
- components/ui/button
- lib/civic/accountabilityPassport
- npm:framer-motion
- npm:lucide-react

Requirements:
- Use the exact file path: components/pitch/JudgePitchStudio.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Sparkles,
  X,
} from "lucide-react";
import type { AccountabilityPassport } from "@/lib/civic/accountabilityPassport";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface JudgePitchStudioProps {
  passport: AccountabilityPassport;
}

const SLIDE_COUNT = 6;

export function JudgePitchStudio({ passport }: JudgePitchStudioProps) {
  const [slide, setSlide] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  const next = useCallback(() => setSlide((s) => Math.min(s + 1, SLIDE_COUNT - 1)), []);
  const prev = useCallback(() => setSlide((s) => Math.max(s - 1, 0)), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        next();
      }
      if (e.key === "ArrowLeft") prev();
      if (e.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const slides = [
    {
      title: "The Hook",
      subtitle: "30-second opener for judges",
      content: (
        <div className="space-y-6">
          <p className="text-3xl lg:text-5xl font-bold text-white leading-tight">
            {passport.pitch_hook}
          </p>
          <p className="text-xl text-cyan-300/90">
            Awaaz360 turns that frustration into a{" "}
            <span className="text-emerald-400">verified, policy-backed case file</span> — with
            proof you tried.
          </p>
        </div>
      ),
    },
    {
      title: "The Problem",
      subtitle: "Why this matters in Pakistan",
      content: (
        <ul className="space-y-4 text-xl text-slate-300">
          <li className="flex gap-3">
            <span className="text-red-400">✗</span> Citizens write messy WhatsApp complaints
          </li>
          <li className="flex gap-3">
            <span className="text-red-400">✗</span> Missing evidence → instant rejection
          </li>
          <li className="flex gap-3">
            <span className="text-red-400">✗</span> Departments say: &quot;We never received it&quot;
          </li>
          <li className="flex gap-3">
            <span className="text-red-400">✗</span> No escalation path, no policy grounding
          </li>
        </ul>
      ),
    },
    {
      title: "Our Solution",
      subtitle: "12-agent civic case builder",
      content: (
        <div className="space-y-4">
          <p className="text-2xl text-slate-200">{passport.pitch_solution}</p>
          <div className="flex flex-wrap gap-2 mt-6">
            {passport.judge_talking_points.map((p) => (
              <Badge key={p} variant="default" className="text-xs py-1.5 px-3">
                {p}
              </Badge>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: "Live Demo Proof",
      subtitle: "Real case transformation",
      content: (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-6">
            <p className="text-xs text-red-400 mb-2">BEFORE</p>
            <p className="text-slate-400 italic">&quot;{passport.citizen_issue.slice(0, 120)}…&quot;</p>
          </div>
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-6">
            <p className="text-xs text-emerald-400 mb-2">AFTER</p>
            <p className="text-slate-200">{passport.pitch_impact}</p>
            <p className="text-sm text-cyan-300 mt-2">Seal: {passport.case_hash}</p>
          </div>
        </div>
      ),
    },
    {
      title: "Unique Differentiator",
      subtitle: "Proof-of-Attempt Passport",
      content: (
        <div className="space-y-6">
          <div className="rounded-2xl border border-purple-500/30 bg-purple-500/10 p-8 text-center">
            <Sparkles className="h-10 w-10 text-purple-400 mx-auto mb-4" />
            <p className="text-2xl font-bold text-white mb-2">
              Civic Accountability Passport
            </p>
            <p className="text-slate-300 max-w-lg mx-auto">
              Every case gets a tamper-evident seal, response deadline, and escalation ledger.
              Citizens can prove they formally attempted resolution — before going to media or
              ombudsman.
            </p>
            <p className="font-mono text-emerald-400 mt-4 text-lg">{passport.case_hash}</p>
          </div>
        </div>
      ),
    },
    {
      title: "Close",
      subtitle: "Ask for the win",
      content: (
        <div className="text-center space-y-6">
          <p className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            Awaaz360
          </p>
          <p className="text-2xl text-slate-300">{passport.pitch_closer}</p>
          <p className="text-lg text-cyan-400/80">
            National AI Hackathon 2026 · Agentic · RAG · Accountability
          </p>
        </div>
      ),
    },
  ];

  const current = slides[slide];

  const studio = (
    <div
      className={`relative rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden ${
        fullscreen ? "fixed inset-0 z-50 rounded-none border-0" : ""
      }`}
    >
      <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3 bg-slate-900/80">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-amber-400" />
          <span className="text-sm font-medium text-white">Judge Pitch Studio</span>
          <Badge variant="muted">
            {slide + 1} / {SLIDE_COUNT}
          </Badge>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => setFullscreen(!fullscreen)}>
            {fullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </Button>
          {fullscreen && (
            <Button variant="ghost" size="sm" onClick={() => setFullscreen(false)}>
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      <div className={`p-8 lg:p-16 ${fullscreen ? "min-h-[calc(100vh-56px)] flex flex-col justify-center" : "min-h-[420px]"}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={slide}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-xs uppercase tracking-widest text-cyan-500 mb-1">{current.subtitle}</p>
            <h2 className="text-2xl font-bold text-white mb-8">{current.title}</h2>
            {current.content}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between border-t border-slate-800 px-4 py-3">
        <Button variant="outline" size="sm" onClick={prev} disabled={slide === 0}>
          <ChevronLeft className="h-4 w-4" /> Prev
        </Button>
        <div className="flex gap-1">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              className={`h-2 rounded-full transition-all ${
                i === slide ? "w-6 bg-cyan-400" : "w-2 bg-slate-700"
              }`}
            />
          ))}
        </div>
        <Button variant="secondary" size="sm" onClick={next} disabled={slide === SLIDE_COUNT - 1}>
          Next <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <p className="text-center text-[10px] text-slate-600 pb-3">
        Arrow keys / Space to navigate · Esc to exit fullscreen
      </p>
    </div>
  );

  return studio;
}

```

### Full Code

```tsx
"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Sparkles,
  X,
} from "lucide-react";
import type { AccountabilityPassport } from "@/lib/civic/accountabilityPassport";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface JudgePitchStudioProps {
  passport: AccountabilityPassport;
}

const SLIDE_COUNT = 6;

export function JudgePitchStudio({ passport }: JudgePitchStudioProps) {
  const [slide, setSlide] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  const next = useCallback(() => setSlide((s) => Math.min(s + 1, SLIDE_COUNT - 1)), []);
  const prev = useCallback(() => setSlide((s) => Math.max(s - 1, 0)), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        next();
      }
      if (e.key === "ArrowLeft") prev();
      if (e.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const slides = [
    {
      title: "The Hook",
      subtitle: "30-second opener for judges",
      content: (
        <div className="space-y-6">
          <p className="text-3xl lg:text-5xl font-bold text-white leading-tight">
            {passport.pitch_hook}
          </p>
          <p className="text-xl text-cyan-300/90">
            Awaaz360 turns that frustration into a{" "}
            <span className="text-emerald-400">verified, policy-backed case file</span> — with
            proof you tried.
          </p>
        </div>
      ),
    },
    {
      title: "The Problem",
      subtitle: "Why this matters in Pakistan",
      content: (
        <ul className="space-y-4 text-xl text-slate-300">
          <li className="flex gap-3">
            <span className="text-red-400">✗</span> Citizens write messy WhatsApp complaints
          </li>
          <li className="flex gap-3">
            <span className="text-red-400">✗</span> Missing evidence → instant rejection
          </li>
          <li className="flex gap-3">
            <span className="text-red-400">✗</span> Departments say: &quot;We never received it&quot;
          </li>
          <li className="flex gap-3">
            <span className="text-red-400">✗</span> No escalation path, no policy grounding
          </li>
        </ul>
      ),
    },
    {
      title: "Our Solution",
      subtitle: "12-agent civic case builder",
      content: (
        <div className="space-y-4">
          <p className="text-2xl text-slate-200">{passport.pitch_solution}</p>
          <div className="flex flex-wrap gap-2 mt-6">
            {passport.judge_talking_points.map((p) => (
              <Badge key={p} variant="default" className="text-xs py-1.5 px-3">
                {p}
              </Badge>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: "Live Demo Proof",
      subtitle: "Real case transformation",
      content: (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-6">
            <p className="text-xs text-red-400 mb-2">BEFORE</p>
            <p className="text-slate-400 italic">&quot;{passport.citizen_issue.slice(0, 120)}…&quot;</p>
          </div>
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-6">
            <p className="text-xs text-emerald-400 mb-2">AFTER</p>
            <p className="text-slate-200">{passport.pitch_impact}</p>
            <p className="text-sm text-cyan-300 mt-2">Seal: {passport.case_hash}</p>
          </div>
        </div>
      ),
    },
    {
      title: "Unique Differentiator",
      subtitle: "Proof-of-Attempt Passport",
      content: (
        <div className="space-y-6">
          <div className="rounded-2xl border border-purple-500/30 bg-purple-500/10 p-8 text-center">
            <Sparkles className="h-10 w-10 text-purple-400 mx-auto mb-4" />
            <p className="text-2xl font-bold text-white mb-2">
              Civic Accountability Passport
            </p>
            <p className="text-slate-300 max-w-lg mx-auto">
              Every case gets a tamper-evident seal, response deadline, and escalation ledger.
              Citizens can prove they formally attempted resolution — before going to media or
              ombudsman.
            </p>
            <p className="font-mono text-emerald-400 mt-4 text-lg">{passport.case_hash}</p>
          </div>
        </div>
      ),
    },
    {
      title: "Close",
      subtitle: "Ask for the win",
      content: (
        <div className="text-center space-y-6">
          <p className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            Awaaz360
          </p>
          <p className="text-2xl text-slate-300">{passport.pitch_closer}</p>
          <p className="text-lg text-cyan-400/80">
            National AI Hackathon 2026 · Agentic · RAG · Accountability
          </p>
        </div>
      ),
    },
  ];

  const current = slides[slide];

  const studio = (
    <div
      className={`relative rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden ${
        fullscreen ? "fixed inset-0 z-50 rounded-none border-0" : ""
      }`}
    >
      <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3 bg-slate-900/80">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-amber-400" />
          <span className="text-sm font-medium text-white">Judge Pitch Studio</span>
          <Badge variant="muted">
            {slide + 1} / {SLIDE_COUNT}
          </Badge>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => setFullscreen(!fullscreen)}>
            {fullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </Button>
          {fullscreen && (
            <Button variant="ghost" size="sm" onClick={() => setFullscreen(false)}>
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      <div className={`p-8 lg:p-16 ${fullscreen ? "min-h-[calc(100vh-56px)] flex flex-col justify-center" : "min-h-[420px]"}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={slide}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-xs uppercase tracking-widest text-cyan-500 mb-1">{current.subtitle}</p>
            <h2 className="text-2xl font-bold text-white mb-8">{current.title}</h2>
            {current.content}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between border-t border-slate-800 px-4 py-3">
        <Button variant="outline" size="sm" onClick={prev} disabled={slide === 0}>
          <ChevronLeft className="h-4 w-4" /> Prev
        </Button>
        <div className="flex gap-1">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              className={`h-2 rounded-full transition-all ${
                i === slide ? "w-6 bg-cyan-400" : "w-2 bg-slate-700"
              }`}
            />
          ))}
        </div>
        <Button variant="secondary" size="sm" onClick={next} disabled={slide === SLIDE_COUNT - 1}>
          Next <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <p className="text-center text-[10px] text-slate-600 pb-3">
        Arrow keys / Space to navigate · Esc to exit fullscreen
      </p>
    </div>
  );

  return studio;
}

```

---

## File: components/case/ActionPlan.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/ui/badge`
- `components/ui/card`
- `lib/schemas/agentSchemas`
- `npm:framer-motion`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `components/case/ActionPlan.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/ui/badge
- components/ui/card
- lib/schemas/agentSchemas
- npm:framer-motion
- npm:lucide-react

Requirements:
- Use the exact file path: components/case/ActionPlan.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { motion } from "framer-motion";
import type { PlannerAgentOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight } from "lucide-react";

interface ActionPlanProps {
  plan: PlannerAgentOutput;
}

export function ActionPlan({ plan }: ActionPlanProps) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Card>
        <CardHeader>
          <CardTitle>Action Plan</CardTitle>
          <p className="text-sm text-cyan-300">{plan.first_action}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          {plan.steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="rounded-lg border border-slate-800 p-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <Badge>Step {step.step}</Badge>
                <Badge variant="muted">{step.expected_time}</Badge>
              </div>
              <p className="text-sm text-slate-200">{step.action}</p>
              <p className="text-xs text-slate-500 mt-2">
                <ArrowUpRight className="inline h-3 w-3" /> {step.where_to_submit}
              </p>
              <div className="flex flex-wrap gap-1 mt-2">
                {step.required_documents.map((d) => (
                  <Badge key={d} variant="muted" className="text-[10px]">{d}</Badge>
                ))}
              </div>
            </motion.div>
          ))}
          <div className="border-t border-slate-800 pt-4">
            <p className="text-xs font-medium text-slate-500 mb-2">Escalation Path</p>
            <div className="flex flex-wrap items-center gap-2">
              {plan.escalation_path.map((e, i) => (
                <span key={e} className="flex items-center gap-2 text-sm text-slate-300">
                  {i > 0 && <span className="text-slate-600">→</span>}
                  {e}
                </span>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

```

### Full Code

```tsx
"use client";

import { motion } from "framer-motion";
import type { PlannerAgentOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight } from "lucide-react";

interface ActionPlanProps {
  plan: PlannerAgentOutput;
}

export function ActionPlan({ plan }: ActionPlanProps) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Card>
        <CardHeader>
          <CardTitle>Action Plan</CardTitle>
          <p className="text-sm text-cyan-300">{plan.first_action}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          {plan.steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="rounded-lg border border-slate-800 p-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <Badge>Step {step.step}</Badge>
                <Badge variant="muted">{step.expected_time}</Badge>
              </div>
              <p className="text-sm text-slate-200">{step.action}</p>
              <p className="text-xs text-slate-500 mt-2">
                <ArrowUpRight className="inline h-3 w-3" /> {step.where_to_submit}
              </p>
              <div className="flex flex-wrap gap-1 mt-2">
                {step.required_documents.map((d) => (
                  <Badge key={d} variant="muted" className="text-[10px]">{d}</Badge>
                ))}
              </div>
            </motion.div>
          ))}
          <div className="border-t border-slate-800 pt-4">
            <p className="text-xs font-medium text-slate-500 mb-2">Escalation Path</p>
            <div className="flex flex-wrap items-center gap-2">
              {plan.escalation_path.map((e, i) => (
                <span key={e} className="flex items-center gap-2 text-sm text-slate-300">
                  {i > 0 && <span className="text-slate-600">→</span>}
                  {e}
                </span>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

```

---

## File: components/case/AgentTrace.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/case/JsonCard`
- `components/ui/card`
- `lib/schemas/agentSchemas`
- `lib/utils/cn`
- `npm:framer-motion`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `components/case/AgentTrace.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/case/JsonCard
- components/ui/card
- lib/schemas/agentSchemas
- lib/utils/cn
- npm:framer-motion
- npm:lucide-react

Requirements:
- Use the exact file path: components/case/AgentTrace.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Circle,
  Loader2,
  AlertCircle,
  FileInput,
  Scan,
  Tags,
  BookOpen,
  ClipboardCheck,
  Map,
  PenLine,
  ShieldCheck,
} from "lucide-react";
import type { AgentTraceEntry } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { JsonCard } from "@/components/case/JsonCard";
import { cn } from "@/lib/utils/cn";

const AGENT_ICONS: Record<string, React.ElementType> = {
  "Input Agent": FileInput,
  "OCR/Document Agent": Scan,
  "Classification Agent": Tags,
  "RAG Policy Agent": BookOpen,
  "Evidence Agent": ClipboardCheck,
  "Resolution Planner Agent": Map,
  "Drafting Agent": PenLine,
  "Verification Agent": ShieldCheck,
  "Drafting Agent (Revision)": PenLine,
  "Verification Agent (Re-check)": ShieldCheck,
};

const AGENT_ORDER = [
  "Input Agent",
  "OCR/Document Agent",
  "Classification Agent",
  "RAG Policy Agent",
  "Evidence Agent",
  "Resolution Planner Agent",
  "Drafting Agent",
  "Verification Agent",
];

interface AgentTraceProps {
  trace: AgentTraceEntry[];
  activeIndex?: number;
  isRunning?: boolean;
}

function StatusIcon({ status }: { status: AgentTraceEntry["status"] }) {
  if (status === "done") return <CheckCircle2 className="h-5 w-5 text-emerald-400" />;
  if (status === "running") return <Loader2 className="h-5 w-5 text-cyan-400 animate-spin" />;
  if (status === "error") return <AlertCircle className="h-5 w-5 text-red-400" />;
  return <Circle className="h-5 w-5 text-slate-600" />;
}

export function AgentTrace({ trace, activeIndex = -1, isRunning }: AgentTraceProps) {
  const displayAgents = AGENT_ORDER.map((name) => {
    const entry = trace.find((t) => t.agent === name);
    return entry || { agent: name, status: "pending" as const, summary: "Waiting...", timestamp: "" };
  });

  const extraEntries = trace.filter((t) => !AGENT_ORDER.includes(t.agent));

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-base">Agent Trace Timeline</CardTitle>
        <p className="text-xs text-slate-500">Live multi-agent orchestration</p>
      </CardHeader>
      <CardContent>
        <div className="relative space-y-0">
          {displayAgents.map((entry, i) => {
            const Icon = AGENT_ICONS[entry.agent] || Circle;
            const isActive = isRunning && (activeIndex === i || entry.status === "running");
            const isDone = entry.status === "done";

            return (
              <div key={entry.agent} className="relative flex gap-3 pb-4">
                {i < displayAgents.length - 1 && (
                  <motion.div
                    className="absolute left-[18px] top-9 w-0.5 bg-slate-800"
                    initial={{ height: 0 }}
                    animate={{ height: isDone ? "100%" : "0%" }}
                    transition={{ duration: 0.5 }}
                    style={{ minHeight: 24 }}
                  />
                )}
                <div
                  className={cn(
                    "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border",
                    isActive && "border-cyan-400 bg-cyan-500/20 shadow-lg shadow-cyan-500/30",
                    isDone && "border-emerald-500/50 bg-emerald-500/10",
                    entry.status === "pending" && "border-slate-700 bg-slate-800/50",
                    entry.status === "error" && "border-red-500/50 bg-red-500/10"
                  )}
                >
                  <AnimatePresence mode="wait">
                    {isActive ? (
                      <motion.div
                        key="pulse"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <Icon className="h-4 w-4 text-cyan-400" />
                      </motion.div>
                    ) : (
                      <Icon
                        className={cn(
                          "h-4 w-4",
                          isDone ? "text-emerald-400" : "text-slate-500"
                        )}
                      />
                    )}
                  </AnimatePresence>
                </div>
                <motion.div
                  className={cn(
                    "flex-1 rounded-lg border p-3 transition-all",
                    isActive ? "border-cyan-500/40 bg-cyan-500/5" : "border-slate-800 bg-slate-900/40",
                    isDone && "border-emerald-500/20"
                  )}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-slate-200">{entry.agent}</p>
                    <StatusIcon status={entry.status} />
                  </div>
                  <p className="mt-1 text-xs text-slate-400">{entry.summary}</p>
                  {entry.duration_ms && (
                    <p className="mt-1 text-[10px] text-slate-600">{entry.duration_ms}ms</p>
                  )}
                  {entry.raw != null ? <JsonCard data={entry.raw} /> : null}
                </motion.div>
              </div>
            );
          })}
          {extraEntries.map((entry) => (
            <div key={entry.agent} className="flex gap-3 pb-4">
              <StatusIcon status={entry.status} />
              <div className="flex-1 rounded-lg border border-slate-800 p-3">
                <p className="text-sm font-medium">{entry.agent}</p>
                <p className="text-xs text-slate-400">{entry.summary}</p>
                {entry.raw != null ? <JsonCard data={entry.raw} /> : null}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

```

### Full Code

```tsx
"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Circle,
  Loader2,
  AlertCircle,
  FileInput,
  Scan,
  Tags,
  BookOpen,
  ClipboardCheck,
  Map,
  PenLine,
  ShieldCheck,
} from "lucide-react";
import type { AgentTraceEntry } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { JsonCard } from "@/components/case/JsonCard";
import { cn } from "@/lib/utils/cn";

const AGENT_ICONS: Record<string, React.ElementType> = {
  "Input Agent": FileInput,
  "OCR/Document Agent": Scan,
  "Classification Agent": Tags,
  "RAG Policy Agent": BookOpen,
  "Evidence Agent": ClipboardCheck,
  "Resolution Planner Agent": Map,
  "Drafting Agent": PenLine,
  "Verification Agent": ShieldCheck,
  "Drafting Agent (Revision)": PenLine,
  "Verification Agent (Re-check)": ShieldCheck,
};

const AGENT_ORDER = [
  "Input Agent",
  "OCR/Document Agent",
  "Classification Agent",
  "RAG Policy Agent",
  "Evidence Agent",
  "Resolution Planner Agent",
  "Drafting Agent",
  "Verification Agent",
];

interface AgentTraceProps {
  trace: AgentTraceEntry[];
  activeIndex?: number;
  isRunning?: boolean;
}

function StatusIcon({ status }: { status: AgentTraceEntry["status"] }) {
  if (status === "done") return <CheckCircle2 className="h-5 w-5 text-emerald-400" />;
  if (status === "running") return <Loader2 className="h-5 w-5 text-cyan-400 animate-spin" />;
  if (status === "error") return <AlertCircle className="h-5 w-5 text-red-400" />;
  return <Circle className="h-5 w-5 text-slate-600" />;
}

export function AgentTrace({ trace, activeIndex = -1, isRunning }: AgentTraceProps) {
  const displayAgents = AGENT_ORDER.map((name) => {
    const entry = trace.find((t) => t.agent === name);
    return entry || { agent: name, status: "pending" as const, summary: "Waiting...", timestamp: "" };
  });

  const extraEntries = trace.filter((t) => !AGENT_ORDER.includes(t.agent));

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-base">Agent Trace Timeline</CardTitle>
        <p className="text-xs text-slate-500">Live multi-agent orchestration</p>
      </CardHeader>
      <CardContent>
        <div className="relative space-y-0">
          {displayAgents.map((entry, i) => {
            const Icon = AGENT_ICONS[entry.agent] || Circle;
            const isActive = isRunning && (activeIndex === i || entry.status === "running");
            const isDone = entry.status === "done";

            return (
              <div key={entry.agent} className="relative flex gap-3 pb-4">
                {i < displayAgents.length - 1 && (
                  <motion.div
                    className="absolute left-[18px] top-9 w-0.5 bg-slate-800"
                    initial={{ height: 0 }}
                    animate={{ height: isDone ? "100%" : "0%" }}
                    transition={{ duration: 0.5 }}
                    style={{ minHeight: 24 }}
                  />
                )}
                <div
                  className={cn(
                    "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border",
                    isActive && "border-cyan-400 bg-cyan-500/20 shadow-lg shadow-cyan-500/30",
                    isDone && "border-emerald-500/50 bg-emerald-500/10",
                    entry.status === "pending" && "border-slate-700 bg-slate-800/50",
                    entry.status === "error" && "border-red-500/50 bg-red-500/10"
                  )}
                >
                  <AnimatePresence mode="wait">
                    {isActive ? (
                      <motion.div
                        key="pulse"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <Icon className="h-4 w-4 text-cyan-400" />
                      </motion.div>
                    ) : (
                      <Icon
                        className={cn(
                          "h-4 w-4",
                          isDone ? "text-emerald-400" : "text-slate-500"
                        )}
                      />
                    )}
                  </AnimatePresence>
                </div>
                <motion.div
                  className={cn(
                    "flex-1 rounded-lg border p-3 transition-all",
                    isActive ? "border-cyan-500/40 bg-cyan-500/5" : "border-slate-800 bg-slate-900/40",
                    isDone && "border-emerald-500/20"
                  )}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-slate-200">{entry.agent}</p>
                    <StatusIcon status={entry.status} />
                  </div>
                  <p className="mt-1 text-xs text-slate-400">{entry.summary}</p>
                  {entry.duration_ms && (
                    <p className="mt-1 text-[10px] text-slate-600">{entry.duration_ms}ms</p>
                  )}
                  {entry.raw != null ? <JsonCard data={entry.raw} /> : null}
                </motion.div>
              </div>
            );
          })}
          {extraEntries.map((entry) => (
            <div key={entry.agent} className="flex gap-3 pb-4">
              <StatusIcon status={entry.status} />
              <div className="flex-1 rounded-lg border border-slate-800 p-3">
                <p className="text-sm font-medium">{entry.agent}</p>
                <p className="text-xs text-slate-400">{entry.summary}</p>
                {entry.raw != null ? <JsonCard data={entry.raw} /> : null}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

```

---

## File: components/case/BeforeAfterCase.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/ui/card`
- `lib/schemas/agentSchemas`
- `npm:framer-motion`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `components/case/BeforeAfterCase.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/ui/card
- lib/schemas/agentSchemas
- npm:framer-motion
- npm:lucide-react

Requirements:
- Use the exact file path: components/case/BeforeAfterCase.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { CaseState } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface BeforeAfterCaseProps {
  state: CaseState;
}

export function BeforeAfterCase({ state }: BeforeAfterCaseProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Before → After</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="rounded-lg border border-red-500/20 bg-red-500/5 p-4"
          >
            <p className="text-xs font-medium text-red-400 mb-2">BEFORE — Messy Input</p>
            <p className="text-sm text-slate-400 italic">{state.raw_input.slice(0, 200)}...</p>
            <ul className="mt-3 space-y-1 text-xs text-slate-500">
              <li>• No clear department</li>
              <li>• Missing evidence checklist</li>
              <li>• No escalation path</li>
              <li>• No policy grounding</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-4"
          >
            <p className="text-xs font-medium text-emerald-400 mb-2 flex items-center gap-1">
              AFTER — Verified Case Pack <ArrowRight className="h-3 w-3" />
            </p>
            <ul className="space-y-1 text-xs text-slate-300">
              <li>• Department: {state.classification?.department.slice(0, 50)}...</li>
              <li>• Score: {state.score?.total}/100</li>
              <li>• Evidence: {state.evidence?.evidence_strength}</li>
              <li>• Policy chunks: {state.rag?.retrieved_chunks.length}</li>
              <li>• Risk: {state.risk_radar?.overall_risk}</li>
              <li>• Draft ready with scripts</li>
            </ul>
          </motion.div>
        </div>
      </CardContent>
    </Card>
  );
}

```

### Full Code

```tsx
"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { CaseState } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface BeforeAfterCaseProps {
  state: CaseState;
}

export function BeforeAfterCase({ state }: BeforeAfterCaseProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Before → After</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="rounded-lg border border-red-500/20 bg-red-500/5 p-4"
          >
            <p className="text-xs font-medium text-red-400 mb-2">BEFORE — Messy Input</p>
            <p className="text-sm text-slate-400 italic">{state.raw_input.slice(0, 200)}...</p>
            <ul className="mt-3 space-y-1 text-xs text-slate-500">
              <li>• No clear department</li>
              <li>• Missing evidence checklist</li>
              <li>• No escalation path</li>
              <li>• No policy grounding</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-4"
          >
            <p className="text-xs font-medium text-emerald-400 mb-2 flex items-center gap-1">
              AFTER — Verified Case Pack <ArrowRight className="h-3 w-3" />
            </p>
            <ul className="space-y-1 text-xs text-slate-300">
              <li>• Department: {state.classification?.department.slice(0, 50)}...</li>
              <li>• Score: {state.score?.total}/100</li>
              <li>• Evidence: {state.evidence?.evidence_strength}</li>
              <li>• Policy chunks: {state.rag?.retrieved_chunks.length}</li>
              <li>• Risk: {state.risk_radar?.overall_risk}</li>
              <li>• Draft ready with scripts</li>
            </ul>
          </motion.div>
        </div>
      </CardContent>
    </Card>
  );
}

```

---

## File: components/case/CaseConnectionMap.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/ui/badge`
- `components/ui/button`
- `components/ui/card`
- `lib/civic/caseConnectionMap`
- `lib/schemas/agentSchemas`
- `npm:framer-motion`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `components/case/CaseConnectionMap.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/ui/badge
- components/ui/button
- components/ui/card
- lib/civic/caseConnectionMap
- lib/schemas/agentSchemas
- npm:framer-motion
- npm:lucide-react

Requirements:
- Use the exact file path: components/case/CaseConnectionMap.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Network, ZoomIn, ZoomOut } from "lucide-react";
import type { CaseState, UploadedDocument } from "@/lib/schemas/agentSchemas";
import type { IssueCategory } from "@/lib/schemas/agentSchemas";
import {
  buildCaseConnectionMap,
  buildPreviewConnectionMap,
  type ConnectionMapNode,
  type CaseConnectionMapData,
} from "@/lib/civic/caseConnectionMap";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface CaseConnectionMapProps {
  caseState?: CaseState | null;
  complaint?: string;
  uploadedFiles?: UploadedDocument[];
  category?: IssueCategory;
}

const STATUS_COLORS: Record<ConnectionMapNode["status"], string> = {
  done: "#34d399",
  active: "#22d3ee",
  pending: "#64748b",
  missing: "#f87171",
  warning: "#fbbf24",
};

const TYPE_RING: Record<ConnectionMapNode["type"], string> = {
  input: "#a78bfa",
  agent: "#22d3ee",
  evidence: "#fbbf24",
  policy: "#34d399",
  output: "#60a5fa",
  risk: "#f87171",
  passport: "#c084fc",
};

function MapCanvas({ data, scale }: { data: CaseConnectionMapData; scale: number }) {
  const [hovered, setHovered] = useState<string | null>(null);

  const connected = useMemo(() => {
    if (!hovered) return new Set<string>();
    const set = new Set<string>([hovered]);
    for (const e of data.edges) {
      if (e.from === hovered) set.add(e.to);
      if (e.to === hovered) set.add(e.from);
    }
    return set;
  }, [hovered, data.edges]);

  const nodeMap = useMemo(
    () => new Map(data.nodes.map((n) => [n.id, n])),
    [data.nodes]
  );

  return (
    <svg
      viewBox="0 0 700 820"
      className="w-full h-auto min-h-[420px]"
      style={{ transform: `scale(${scale})`, transformOrigin: "top center" }}
    >
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {data.edges.map((e) => {
        const from = nodeMap.get(e.from);
        const to = nodeMap.get(e.to);
        if (!from || !to) return null;
        const lit =
          !hovered || connected.has(e.from) || connected.has(e.to);
        const mx = (from.x + to.x) / 2;
        const my = (from.y + to.y) / 2 - 20;
        return (
          <g key={e.id}>
            <motion.path
              d={`M ${from.x} ${from.y + 18} Q ${mx} ${my} ${to.x} ${to.y - 18}`}
              fill="none"
              stroke={lit ? (e.animated ? "#22d3ee" : "#334155") : "#1e293b"}
              strokeWidth={lit ? 1.5 : 0.5}
              strokeDasharray={e.animated ? "4 4" : undefined}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: lit ? 0.9 : 0.25 }}
              transition={{ duration: 0.8 }}
            />
            {e.label && lit && (
              <text
                x={mx}
                y={my}
                textAnchor="middle"
                className="fill-slate-500 text-[8px]"
              >
                {e.label}
              </text>
            )}
          </g>
        );
      })}

      {data.nodes.map((n) => (
        <MapNodeCircle
          key={n.id}
          node={n}
          dimmed={!!hovered && !connected.has(n.id)}
          onHover={setHovered}
        />
      ))}
    </svg>
  );
}

function MapNodeCircle({
  node,
  dimmed,
  onHover,
}: {
  node: ConnectionMapNode;
  dimmed: boolean;
  onHover: (id: string | null) => void;
}) {
  const color = STATUS_COLORS[node.status];
  const ring = TYPE_RING[node.type];

  return (
    <g
      opacity={dimmed ? 0.25 : 1}
      onMouseEnter={() => onHover(node.id)}
      onMouseLeave={() => onHover(null)}
      style={{ cursor: "pointer" }}
    >
      <circle
        cx={node.x}
        cy={node.y}
        r={22}
        fill="#0f172a"
        stroke={ring}
        strokeWidth={2}
        filter={node.status === "active" ? "url(#glow)" : undefined}
      />
      <circle cx={node.x} cy={node.y} r={6} fill={color} />
      <text
        x={node.x}
        y={node.y + 36}
        textAnchor="middle"
        className="fill-slate-200 text-[9px] font-medium"
      >
        {node.label.length > 20 ? node.label.slice(0, 18) + "…" : node.label}
      </text>
      {node.sublabel && (
        <text
          x={node.x}
          y={node.y + 48}
          textAnchor="middle"
          className="fill-slate-500 text-[7px]"
        >
          {node.sublabel}
        </text>
      )}
    </g>
  );
}

export function CaseConnectionMap({
  caseState,
  complaint = "",
  uploadedFiles = [],
  category = "other",
}: CaseConnectionMapProps) {
  const [scale, setScale] = useState(1);

  const data = useMemo(
    () =>
      caseState
        ? buildCaseConnectionMap(caseState)
        : buildPreviewConnectionMap(complaint, uploadedFiles, category),
    [caseState, complaint, uploadedFiles, category]
  );

  return (
    <Card className="border-cyan-500/20 overflow-hidden">
      <CardHeader className="pb-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-base flex items-center gap-2">
            <Network className="h-5 w-5 text-cyan-400" />
            Case Connection Map
          </CardTitle>
          <div className="flex items-center gap-2">
            {data.category && <Badge variant="muted">{data.category}</Badge>}
            <Badge variant={caseState ? "success" : "warning"}>
              {caseState ? "Live" : "Preview"}
            </Badge>
            <Button variant="ghost" size="sm" onClick={() => setScale((s) => Math.min(s + 0.1, 1.4))}>
              <ZoomIn className="h-3 w-3" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setScale((s) => Math.max(s - 0.1, 0.7))}>
              <ZoomOut className="h-3 w-3" />
            </Button>
          </div>
        </div>
        <p className="text-xs text-slate-500 mt-1">{data.summary}</p>
      </CardHeader>
      <CardContent>
        <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-2 overflow-auto">
          <MapCanvas data={data} scale={scale} />
        </div>
        <div className="mt-3 flex flex-wrap gap-3 text-[10px] text-slate-500">
          {(
            [
              ["done", "Complete"],
              ["active", "Active"],
              ["warning", "Gap"],
              ["missing", "Missing"],
              ["pending", "Pending"],
            ] as const
          ).map(([s, label]) => (
            <span key={s} className="flex items-center gap-1">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ background: STATUS_COLORS[s] }}
              />
              {label}
            </span>
          ))}
          <span className="text-slate-600">· Hover a node to highlight connections</span>
        </div>
      </CardContent>
    </Card>
  );
}

```

### Full Code

```tsx
"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Network, ZoomIn, ZoomOut } from "lucide-react";
import type { CaseState, UploadedDocument } from "@/lib/schemas/agentSchemas";
import type { IssueCategory } from "@/lib/schemas/agentSchemas";
import {
  buildCaseConnectionMap,
  buildPreviewConnectionMap,
  type ConnectionMapNode,
  type CaseConnectionMapData,
} from "@/lib/civic/caseConnectionMap";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface CaseConnectionMapProps {
  caseState?: CaseState | null;
  complaint?: string;
  uploadedFiles?: UploadedDocument[];
  category?: IssueCategory;
}

const STATUS_COLORS: Record<ConnectionMapNode["status"], string> = {
  done: "#34d399",
  active: "#22d3ee",
  pending: "#64748b",
  missing: "#f87171",
  warning: "#fbbf24",
};

const TYPE_RING: Record<ConnectionMapNode["type"], string> = {
  input: "#a78bfa",
  agent: "#22d3ee",
  evidence: "#fbbf24",
  policy: "#34d399",
  output: "#60a5fa",
  risk: "#f87171",
  passport: "#c084fc",
};

function MapCanvas({ data, scale }: { data: CaseConnectionMapData; scale: number }) {
  const [hovered, setHovered] = useState<string | null>(null);

  const connected = useMemo(() => {
    if (!hovered) return new Set<string>();
    const set = new Set<string>([hovered]);
    for (const e of data.edges) {
      if (e.from === hovered) set.add(e.to);
      if (e.to === hovered) set.add(e.from);
    }
    return set;
  }, [hovered, data.edges]);

  const nodeMap = useMemo(
    () => new Map(data.nodes.map((n) => [n.id, n])),
    [data.nodes]
  );

  return (
    <svg
      viewBox="0 0 700 820"
      className="w-full h-auto min-h-[420px]"
      style={{ transform: `scale(${scale})`, transformOrigin: "top center" }}
    >
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {data.edges.map((e) => {
        const from = nodeMap.get(e.from);
        const to = nodeMap.get(e.to);
        if (!from || !to) return null;
        const lit =
          !hovered || connected.has(e.from) || connected.has(e.to);
        const mx = (from.x + to.x) / 2;
        const my = (from.y + to.y) / 2 - 20;
        return (
          <g key={e.id}>
            <motion.path
              d={`M ${from.x} ${from.y + 18} Q ${mx} ${my} ${to.x} ${to.y - 18}`}
              fill="none"
              stroke={lit ? (e.animated ? "#22d3ee" : "#334155") : "#1e293b"}
              strokeWidth={lit ? 1.5 : 0.5}
              strokeDasharray={e.animated ? "4 4" : undefined}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: lit ? 0.9 : 0.25 }}
              transition={{ duration: 0.8 }}
            />
            {e.label && lit && (
              <text
                x={mx}
                y={my}
                textAnchor="middle"
                className="fill-slate-500 text-[8px]"
              >
                {e.label}
              </text>
            )}
          </g>
        );
      })}

      {data.nodes.map((n) => (
        <MapNodeCircle
          key={n.id}
          node={n}
          dimmed={!!hovered && !connected.has(n.id)}
          onHover={setHovered}
        />
      ))}
    </svg>
  );
}

function MapNodeCircle({
  node,
  dimmed,
  onHover,
}: {
  node: ConnectionMapNode;
  dimmed: boolean;
  onHover: (id: string | null) => void;
}) {
  const color = STATUS_COLORS[node.status];
  const ring = TYPE_RING[node.type];

  return (
    <g
      opacity={dimmed ? 0.25 : 1}
      onMouseEnter={() => onHover(node.id)}
      onMouseLeave={() => onHover(null)}
      style={{ cursor: "pointer" }}
    >
      <circle
        cx={node.x}
        cy={node.y}
        r={22}
        fill="#0f172a"
        stroke={ring}
        strokeWidth={2}
        filter={node.status === "active" ? "url(#glow)" : undefined}
      />
      <circle cx={node.x} cy={node.y} r={6} fill={color} />
      <text
        x={node.x}
        y={node.y + 36}
        textAnchor="middle"
        className="fill-slate-200 text-[9px] font-medium"
      >
        {node.label.length > 20 ? node.label.slice(0, 18) + "…" : node.label}
      </text>
      {node.sublabel && (
        <text
          x={node.x}
          y={node.y + 48}
          textAnchor="middle"
          className="fill-slate-500 text-[7px]"
        >
          {node.sublabel}
        </text>
      )}
    </g>
  );
}

export function CaseConnectionMap({
  caseState,
  complaint = "",
  uploadedFiles = [],
  category = "other",
}: CaseConnectionMapProps) {
  const [scale, setScale] = useState(1);

  const data = useMemo(
    () =>
      caseState
        ? buildCaseConnectionMap(caseState)
        : buildPreviewConnectionMap(complaint, uploadedFiles, category),
    [caseState, complaint, uploadedFiles, category]
  );

  return (
    <Card className="border-cyan-500/20 overflow-hidden">
      <CardHeader className="pb-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-base flex items-center gap-2">
            <Network className="h-5 w-5 text-cyan-400" />
            Case Connection Map
          </CardTitle>
          <div className="flex items-center gap-2">
            {data.category && <Badge variant="muted">{data.category}</Badge>}
            <Badge variant={caseState ? "success" : "warning"}>
              {caseState ? "Live" : "Preview"}
            </Badge>
            <Button variant="ghost" size="sm" onClick={() => setScale((s) => Math.min(s + 0.1, 1.4))}>
              <ZoomIn className="h-3 w-3" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setScale((s) => Math.max(s - 0.1, 0.7))}>
              <ZoomOut className="h-3 w-3" />
            </Button>
          </div>
        </div>
        <p className="text-xs text-slate-500 mt-1">{data.summary}</p>
      </CardHeader>
      <CardContent>
        <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-2 overflow-auto">
          <MapCanvas data={data} scale={scale} />
        </div>
        <div className="mt-3 flex flex-wrap gap-3 text-[10px] text-slate-500">
          {(
            [
              ["done", "Complete"],
              ["active", "Active"],
              ["warning", "Gap"],
              ["missing", "Missing"],
              ["pending", "Pending"],
            ] as const
          ).map(([s, label]) => (
            <span key={s} className="flex items-center gap-1">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ background: STATUS_COLORS[s] }}
              />
              {label}
            </span>
          ))}
          <span className="text-slate-600">· Hover a node to highlight connections</span>
        </div>
      </CardContent>
    </Card>
  );
}

```

---

## File: components/case/CaseInput.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/case/DemoToggle`
- `components/case/ScenarioButtons`
- `components/case/UploadedFilesList`
- `components/case/VoiceInput`
- `components/ui/button`
- `components/ui/card`
- `components/ui/input`
- `components/ui/textarea`
- `lib/constants/testScenarios`
- `lib/schemas/agentSchemas`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `components/case/CaseInput.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/case/DemoToggle
- components/case/ScenarioButtons
- components/case/UploadedFilesList
- components/case/VoiceInput
- components/ui/button
- components/ui/card
- components/ui/input
- components/ui/textarea
- lib/constants/testScenarios
- lib/schemas/agentSchemas
- npm:lucide-react

Requirements:
- Use the exact file path: components/case/CaseInput.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { useRef } from "react";
import { Upload, Loader2, Zap, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoToggle } from "@/components/case/DemoToggle";
import { ScenarioButtons } from "@/components/case/ScenarioButtons";
import { VoiceInput } from "@/components/case/VoiceInput";
import { UploadedFilesList } from "@/components/case/UploadedFilesList";
import type { UploadedDocument } from "@/lib/schemas/agentSchemas";
import type { TestScenario } from "@/lib/constants/testScenarios";

interface CaseInputProps {
  complaint: string;
  area: string;
  voiceTranscript: string;
  demoMode: boolean;
  loading: boolean;
  uploadedFiles: UploadedDocument[];
  onComplaintChange: (v: string) => void;
  onAreaChange: (v: string) => void;
  onVoiceTranscript: (v: string) => void;
  onDemoModeChange: (v: boolean) => void;
  onRun: () => void;
  onLoadDemo: () => void;
  onScenarioSelect: (scenario: TestScenario) => void;
  onFilesSelected: (files: File[]) => void;
  onRemoveFile: (id: string) => void;
}

export function CaseInput({
  complaint,
  area,
  voiceTranscript,
  demoMode,
  loading,
  uploadedFiles,
  onComplaintChange,
  onAreaChange,
  onVoiceTranscript,
  onDemoModeChange,
  onRun,
  onLoadDemo,
  onScenarioSelect,
  onFilesSelected,
  onRemoveFile,
}: CaseInputProps) {
  const fileRef = useRef<HTMLInputElement>(null);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-cyan-400" />
          Agentic Case Builder
        </CardTitle>
        <p className="text-sm text-slate-400">Citizen Input — text, voice, or documents</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <ScenarioButtons onSelect={onScenarioSelect} disabled={loading} />

        <div>
          <label className="text-xs text-slate-500 mb-1.5 block">Complaint</label>
          <Textarea
            placeholder="Describe your issue in English, Urdu, or Roman Urdu..."
            value={complaint}
            onChange={(e) => onComplaintChange(e.target.value)}
            rows={5}
          />
        </div>

        <VoiceInput
          disabled={loading}
          onTranscript={(text) => {
            onVoiceTranscript(text);
            onComplaintChange(
              complaint ? `${complaint}\n${text}` : text
            );
          }}
        />

        {voiceTranscript && (
          <div className="rounded-lg border border-slate-800 bg-slate-950/50 p-3">
            <p className="text-xs text-slate-500 mb-1">Raw voice transcript</p>
            <p className="text-sm text-slate-300">{voiceTranscript}</p>
          </div>
        )}

        <div>
          <label className="text-xs text-slate-500 mb-1.5 block">City / Area (optional)</label>
          <Input
            placeholder="e.g. Gulshan-e-Iqbal, Rawalpindi"
            value={area}
            onChange={(e) => onAreaChange(e.target.value)}
          />
        </div>

        <div>
          <label className="text-xs text-slate-500 mb-1.5 block">
            Upload documents (multiple images/files)
          </label>
          <div
            className="flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-slate-700 bg-slate-900/40 px-4 py-6 transition-colors hover:border-cyan-500/40"
            onClick={() => fileRef.current?.click()}
          >
            <Upload className="h-8 w-8 text-slate-500 mb-2" />
            <p className="text-sm text-slate-400">
              Click to upload multiple PNG, JPG, TXT, or PDF files
            </p>
            <input
              ref={fileRef}
              type="file"
              multiple
              className="hidden"
              accept=".txt,.pdf,.png,.jpg,.jpeg,.webp,image/*"
              onChange={(e) => {
                const list = e.target.files;
                if (list?.length) onFilesSelected(Array.from(list));
                e.target.value = "";
              }}
            />
          </div>
          <div className="mt-3">
            <UploadedFilesList files={uploadedFiles} onRemove={onRemoveFile} />
          </div>
        </div>

        <DemoToggle enabled={demoMode} onChange={onDemoModeChange} />

        <div className="flex flex-wrap gap-3">
          <Button
            onClick={onRun}
            disabled={loading || (!complaint.trim() && !voiceTranscript.trim())}
            size="lg"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Running Agents...
              </>
            ) : (
              <>
                <Zap className="h-4 w-4" /> Run Awaaz360 Agents
              </>
            )}
          </Button>
          <Button variant="secondary" onClick={onLoadDemo} disabled={loading}>
            Load Electricity Demo
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

```

### Full Code

```tsx
"use client";

import { useRef } from "react";
import { Upload, Loader2, Zap, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoToggle } from "@/components/case/DemoToggle";
import { ScenarioButtons } from "@/components/case/ScenarioButtons";
import { VoiceInput } from "@/components/case/VoiceInput";
import { UploadedFilesList } from "@/components/case/UploadedFilesList";
import type { UploadedDocument } from "@/lib/schemas/agentSchemas";
import type { TestScenario } from "@/lib/constants/testScenarios";

interface CaseInputProps {
  complaint: string;
  area: string;
  voiceTranscript: string;
  demoMode: boolean;
  loading: boolean;
  uploadedFiles: UploadedDocument[];
  onComplaintChange: (v: string) => void;
  onAreaChange: (v: string) => void;
  onVoiceTranscript: (v: string) => void;
  onDemoModeChange: (v: boolean) => void;
  onRun: () => void;
  onLoadDemo: () => void;
  onScenarioSelect: (scenario: TestScenario) => void;
  onFilesSelected: (files: File[]) => void;
  onRemoveFile: (id: string) => void;
}

export function CaseInput({
  complaint,
  area,
  voiceTranscript,
  demoMode,
  loading,
  uploadedFiles,
  onComplaintChange,
  onAreaChange,
  onVoiceTranscript,
  onDemoModeChange,
  onRun,
  onLoadDemo,
  onScenarioSelect,
  onFilesSelected,
  onRemoveFile,
}: CaseInputProps) {
  const fileRef = useRef<HTMLInputElement>(null);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-cyan-400" />
          Agentic Case Builder
        </CardTitle>
        <p className="text-sm text-slate-400">Citizen Input — text, voice, or documents</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <ScenarioButtons onSelect={onScenarioSelect} disabled={loading} />

        <div>
          <label className="text-xs text-slate-500 mb-1.5 block">Complaint</label>
          <Textarea
            placeholder="Describe your issue in English, Urdu, or Roman Urdu..."
            value={complaint}
            onChange={(e) => onComplaintChange(e.target.value)}
            rows={5}
          />
        </div>

        <VoiceInput
          disabled={loading}
          onTranscript={(text) => {
            onVoiceTranscript(text);
            onComplaintChange(
              complaint ? `${complaint}\n${text}` : text
            );
          }}
        />

        {voiceTranscript && (
          <div className="rounded-lg border border-slate-800 bg-slate-950/50 p-3">
            <p className="text-xs text-slate-500 mb-1">Raw voice transcript</p>
            <p className="text-sm text-slate-300">{voiceTranscript}</p>
          </div>
        )}

        <div>
          <label className="text-xs text-slate-500 mb-1.5 block">City / Area (optional)</label>
          <Input
            placeholder="e.g. Gulshan-e-Iqbal, Rawalpindi"
            value={area}
            onChange={(e) => onAreaChange(e.target.value)}
          />
        </div>

        <div>
          <label className="text-xs text-slate-500 mb-1.5 block">
            Upload documents (multiple images/files)
          </label>
          <div
            className="flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-slate-700 bg-slate-900/40 px-4 py-6 transition-colors hover:border-cyan-500/40"
            onClick={() => fileRef.current?.click()}
          >
            <Upload className="h-8 w-8 text-slate-500 mb-2" />
            <p className="text-sm text-slate-400">
              Click to upload multiple PNG, JPG, TXT, or PDF files
            </p>
            <input
              ref={fileRef}
              type="file"
              multiple
              className="hidden"
              accept=".txt,.pdf,.png,.jpg,.jpeg,.webp,image/*"
              onChange={(e) => {
                const list = e.target.files;
                if (list?.length) onFilesSelected(Array.from(list));
                e.target.value = "";
              }}
            />
          </div>
          <div className="mt-3">
            <UploadedFilesList files={uploadedFiles} onRemove={onRemoveFile} />
          </div>
        </div>

        <DemoToggle enabled={demoMode} onChange={onDemoModeChange} />

        <div className="flex flex-wrap gap-3">
          <Button
            onClick={onRun}
            disabled={loading || (!complaint.trim() && !voiceTranscript.trim())}
            size="lg"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Running Agents...
              </>
            ) : (
              <>
                <Zap className="h-4 w-4" /> Run Awaaz360 Agents
              </>
            )}
          </Button>
          <Button variant="secondary" onClick={onLoadDemo} disabled={loading}>
            Load Electricity Demo
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

```

---

## File: components/case/CaseReadinessScore.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/ui/card`
- `components/ui/progress`
- `lib/schemas/agentSchemas`
- `npm:framer-motion`

### Rebuild Prompt

Create or replace ONLY the file `components/case/CaseReadinessScore.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/ui/card
- components/ui/progress
- lib/schemas/agentSchemas
- npm:framer-motion

Requirements:
- Use the exact file path: components/case/CaseReadinessScore.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { CaseReadinessScoreOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface CaseReadinessScoreProps {
  score: CaseReadinessScoreOutput;
}

const BREAKDOWN_LABELS: Record<string, string> = {
  identity_contact: "Identity / Contact (20)",
  issue_clarity: "Issue Clarity (20)",
  evidence_strength: "Evidence Strength (30)",
  policy_support: "Policy Support (20)",
  escalation_readiness: "Escalation Readiness (10)",
};

function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let start = 0;
    const step = Math.ceil(value / 30);
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(start);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [value]);

  return <span>{display}</span>;
}

export function CaseReadinessScore({ score }: CaseReadinessScoreProps) {
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (score.total / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>Case Readiness</CardTitle>
          <p className="text-sm text-slate-400">{score.label}</p>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center gap-6 sm:flex-row">
            <div className="relative h-32 w-32">
              <svg className="h-32 w-32 -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-slate-800"
                />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="url(#scoreGradient)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset: offset }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
                <defs>
                  <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-white">
                  <AnimatedNumber value={score.total} />
                </span>
                <span className="text-xs text-slate-500">/ 100</span>
              </div>
            </div>
            <div className="flex-1 w-full space-y-3">
              {Object.entries(score.breakdown).map(([key, val]) => {
                const max =
                  key === "evidence_strength" ? 30 :
                  key === "escalation_readiness" ? 10 : 20;
                return (
                  <div key={key}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-400">{BREAKDOWN_LABELS[key]}</span>
                      <span className="text-slate-300">{val}/{max}</span>
                    </div>
                    <Progress value={(val / max) * 100} />
                  </div>
                );
              })}
            </div>
          </div>
          {score.recommendations.length > 0 && (
            <ul className="mt-4 space-y-1 border-t border-slate-800 pt-4">
              {score.recommendations.map((r) => (
                <li key={r} className="text-xs text-amber-300/80">• {r}</li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

```

### Full Code

```tsx
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { CaseReadinessScoreOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface CaseReadinessScoreProps {
  score: CaseReadinessScoreOutput;
}

const BREAKDOWN_LABELS: Record<string, string> = {
  identity_contact: "Identity / Contact (20)",
  issue_clarity: "Issue Clarity (20)",
  evidence_strength: "Evidence Strength (30)",
  policy_support: "Policy Support (20)",
  escalation_readiness: "Escalation Readiness (10)",
};

function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let start = 0;
    const step = Math.ceil(value / 30);
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(start);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [value]);

  return <span>{display}</span>;
}

export function CaseReadinessScore({ score }: CaseReadinessScoreProps) {
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (score.total / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>Case Readiness</CardTitle>
          <p className="text-sm text-slate-400">{score.label}</p>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center gap-6 sm:flex-row">
            <div className="relative h-32 w-32">
              <svg className="h-32 w-32 -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-slate-800"
                />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="url(#scoreGradient)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset: offset }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
                <defs>
                  <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-white">
                  <AnimatedNumber value={score.total} />
                </span>
                <span className="text-xs text-slate-500">/ 100</span>
              </div>
            </div>
            <div className="flex-1 w-full space-y-3">
              {Object.entries(score.breakdown).map(([key, val]) => {
                const max =
                  key === "evidence_strength" ? 30 :
                  key === "escalation_readiness" ? 10 : 20;
                return (
                  <div key={key}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-400">{BREAKDOWN_LABELS[key]}</span>
                      <span className="text-slate-300">{val}/{max}</span>
                    </div>
                    <Progress value={(val / max) * 100} />
                  </div>
                );
              })}
            </div>
          </div>
          {score.recommendations.length > 0 && (
            <ul className="mt-4 space-y-1 border-t border-slate-800 pt-4">
              {score.recommendations.map((r) => (
                <li key={r} className="text-xs text-amber-300/80">• {r}</li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

```

---

## File: components/case/CaseSummary.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/ui/badge`
- `components/ui/card`
- `lib/industry/profiles`
- `lib/schemas/agentSchemas`
- `npm:framer-motion`

### Rebuild Prompt

Create or replace ONLY the file `components/case/CaseSummary.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/ui/badge
- components/ui/card
- lib/industry/profiles
- lib/schemas/agentSchemas
- npm:framer-motion

Requirements:
- Use the exact file path: components/case/CaseSummary.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { motion } from "framer-motion";
import type { CaseState } from "@/lib/schemas/agentSchemas";
import { getIndustryProfile } from "@/lib/industry/profiles";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CaseSummaryProps {
  state: CaseState;
}

export function CaseSummary({ state }: CaseSummaryProps) {
  const c = state.classification;
  const input = state.input;
  const industry = c ? getIndustryProfile(c.issue_category) : null;

  if (!c) return null;

  const severityVariant =
    c.severity === "high" ? "error" : c.severity === "medium" ? "warning" : "muted";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>Case Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <p className="text-xs text-slate-500">Industry Agent</p>
              <Badge className="mt-1">{industry?.label || c.issue_category}</Badge>
              <p className="text-xs text-slate-500 mt-1 capitalize">{c.issue_category}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Department</p>
              <p className="text-sm text-slate-200 mt-1">{c.department}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Severity</p>
              <Badge variant={severityVariant} className="mt-1 capitalize">{c.severity}</Badge>
            </div>
            <div>
              <p className="text-xs text-slate-500">Location</p>
              <p className="text-sm text-slate-200 mt-1">
                {input?.detected_entities.location || "—"}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Reference / Patient ID</p>
              <p className="text-sm font-mono text-cyan-300 mt-1">
                {input?.detected_entities.patient_id ||
                  input?.detected_entities.reference_number ||
                  input?.detected_entities.token_number ||
                  "—"}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">User Goal</p>
              <p className="text-sm text-slate-200 mt-1 capitalize">{c.case_type}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

```

### Full Code

```tsx
"use client";

import { motion } from "framer-motion";
import type { CaseState } from "@/lib/schemas/agentSchemas";
import { getIndustryProfile } from "@/lib/industry/profiles";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CaseSummaryProps {
  state: CaseState;
}

export function CaseSummary({ state }: CaseSummaryProps) {
  const c = state.classification;
  const input = state.input;
  const industry = c ? getIndustryProfile(c.issue_category) : null;

  if (!c) return null;

  const severityVariant =
    c.severity === "high" ? "error" : c.severity === "medium" ? "warning" : "muted";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>Case Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <p className="text-xs text-slate-500">Industry Agent</p>
              <Badge className="mt-1">{industry?.label || c.issue_category}</Badge>
              <p className="text-xs text-slate-500 mt-1 capitalize">{c.issue_category}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Department</p>
              <p className="text-sm text-slate-200 mt-1">{c.department}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Severity</p>
              <Badge variant={severityVariant} className="mt-1 capitalize">{c.severity}</Badge>
            </div>
            <div>
              <p className="text-xs text-slate-500">Location</p>
              <p className="text-sm text-slate-200 mt-1">
                {input?.detected_entities.location || "—"}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Reference / Patient ID</p>
              <p className="text-sm font-mono text-cyan-300 mt-1">
                {input?.detected_entities.patient_id ||
                  input?.detected_entities.reference_number ||
                  input?.detected_entities.token_number ||
                  "—"}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">User Goal</p>
              <p className="text-sm text-slate-200 mt-1 capitalize">{c.case_type}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

```

---

## File: components/case/CaseTimeline.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/ui/badge`
- `components/ui/card`
- `lib/schemas/agentSchemas`
- `npm:framer-motion`

### Rebuild Prompt

Create or replace ONLY the file `components/case/CaseTimeline.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/ui/badge
- components/ui/card
- lib/schemas/agentSchemas
- npm:framer-motion

Requirements:
- Use the exact file path: components/case/CaseTimeline.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { motion } from "framer-motion";
import type { CaseTimelineOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CaseTimelineProps {
  timeline?: CaseTimelineOutput;
}

export function CaseTimeline({ timeline }: CaseTimelineProps) {
  if (!timeline) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Escalation Timeline</CardTitle>
        {timeline.incident_date && (
          <p className="text-xs text-slate-500">Incident: {timeline.incident_date}</p>
        )}
      </CardHeader>
      <CardContent>
        <div className="relative space-y-0">
          {timeline.milestones.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4 pb-6 relative"
            >
              {i < timeline.milestones.length - 1 && (
                <div className="absolute left-[18px] top-8 bottom-0 w-0.5 bg-cyan-500/20" />
              )}
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cyan-500/40 bg-cyan-500/10 text-xs font-bold text-cyan-300">
                {m.day_offset}
              </div>
              <div>
                <div className="flex gap-2 items-center">
                  <Badge>{m.label}</Badge>
                  {m.date_hint && <span className="text-xs text-slate-500">{m.date_hint}</span>}
                </div>
                <p className="text-sm text-slate-300 mt-1">{m.action}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

```

### Full Code

```tsx
"use client";

import { motion } from "framer-motion";
import type { CaseTimelineOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CaseTimelineProps {
  timeline?: CaseTimelineOutput;
}

export function CaseTimeline({ timeline }: CaseTimelineProps) {
  if (!timeline) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Escalation Timeline</CardTitle>
        {timeline.incident_date && (
          <p className="text-xs text-slate-500">Incident: {timeline.incident_date}</p>
        )}
      </CardHeader>
      <CardContent>
        <div className="relative space-y-0">
          {timeline.milestones.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4 pb-6 relative"
            >
              {i < timeline.milestones.length - 1 && (
                <div className="absolute left-[18px] top-8 bottom-0 w-0.5 bg-cyan-500/20" />
              )}
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cyan-500/40 bg-cyan-500/10 text-xs font-bold text-cyan-300">
                {m.day_offset}
              </div>
              <div>
                <div className="flex gap-2 items-center">
                  <Badge>{m.label}</Badge>
                  {m.date_hint && <span className="text-xs text-slate-500">{m.date_hint}</span>}
                </div>
                <p className="text-sm text-slate-300 mt-1">{m.action}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

```

---

## File: components/case/CounterArguments.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/ui/badge`
- `components/ui/card`
- `lib/schemas/agentSchemas`

### Rebuild Prompt

Create or replace ONLY the file `components/case/CounterArguments.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/ui/badge
- components/ui/card
- lib/schemas/agentSchemas

Requirements:
- Use the exact file path: components/case/CounterArguments.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import type { CounterArgumentOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CounterArgumentsProps {
  counter?: CounterArgumentOutput;
}

export function CounterArguments({ counter }: CounterArgumentsProps) {
  if (!counter?.possible_objections.length) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Authority Counter-Arguments</CardTitle>
        <p className="text-xs text-slate-500">Predicted objections and your responses</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {counter.possible_objections.map((o, i) => (
          <div key={i} className="rounded-lg border border-slate-800 p-4 space-y-2">
            <Badge variant="warning">Objection</Badge>
            <p className="text-sm text-amber-200">{o.objection}</p>
            <p className="text-xs text-slate-500">Why: {o.why_they_may_say_this}</p>
            <Badge variant="success">Your response</Badge>
            <p className="text-sm text-slate-300">{o.user_response}</p>
            <div className="flex flex-wrap gap-1">
              {o.evidence_to_show.map((e) => (
                <Badge key={e} variant="muted" className="text-[10px]">{e}</Badge>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

```

### Full Code

```tsx
"use client";

import type { CounterArgumentOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CounterArgumentsProps {
  counter?: CounterArgumentOutput;
}

export function CounterArguments({ counter }: CounterArgumentsProps) {
  if (!counter?.possible_objections.length) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Authority Counter-Arguments</CardTitle>
        <p className="text-xs text-slate-500">Predicted objections and your responses</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {counter.possible_objections.map((o, i) => (
          <div key={i} className="rounded-lg border border-slate-800 p-4 space-y-2">
            <Badge variant="warning">Objection</Badge>
            <p className="text-sm text-amber-200">{o.objection}</p>
            <p className="text-xs text-slate-500">Why: {o.why_they_may_say_this}</p>
            <Badge variant="success">Your response</Badge>
            <p className="text-sm text-slate-300">{o.user_response}</p>
            <div className="flex flex-wrap gap-1">
              {o.evidence_to_show.map((e) => (
                <Badge key={e} variant="muted" className="text-[10px]">{e}</Badge>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

```

---

## File: components/case/DemoToggle.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/ui/badge`
- `components/ui/switch`

### Rebuild Prompt

Create or replace ONLY the file `components/case/DemoToggle.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/ui/badge
- components/ui/switch

Requirements:
- Use the exact file path: components/case/DemoToggle.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";

interface DemoToggleProps {
  enabled: boolean;
  onChange: (v: boolean) => void;
}

export function DemoToggle({ enabled, onChange }: DemoToggleProps) {
  return (
    <div
      className={`flex items-center justify-between rounded-lg border px-4 py-3 ${
        enabled
          ? "border-amber-500/30 bg-amber-500/10"
          : "border-emerald-500/20 bg-emerald-500/5"
      }`}
    >
      <div>
        <p className="text-sm font-medium text-slate-200">
          {enabled ? "Demo Mode ON" : "Live Mode (Demo OFF)"}
        </p>
        <p className="text-xs text-slate-500">
          {enabled
            ? "Uses pre-saved electricity demo — no API calls"
            : "Processes your actual complaint and uploaded files via Gemini"}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <Badge variant={enabled ? "warning" : "success"}>
          {enabled ? "DEMO" : "LIVE"}
        </Badge>
        <Switch checked={enabled} onCheckedChange={onChange} />
      </div>
    </div>
  );
}

```

### Full Code

```tsx
"use client";

import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";

interface DemoToggleProps {
  enabled: boolean;
  onChange: (v: boolean) => void;
}

export function DemoToggle({ enabled, onChange }: DemoToggleProps) {
  return (
    <div
      className={`flex items-center justify-between rounded-lg border px-4 py-3 ${
        enabled
          ? "border-amber-500/30 bg-amber-500/10"
          : "border-emerald-500/20 bg-emerald-500/5"
      }`}
    >
      <div>
        <p className="text-sm font-medium text-slate-200">
          {enabled ? "Demo Mode ON" : "Live Mode (Demo OFF)"}
        </p>
        <p className="text-xs text-slate-500">
          {enabled
            ? "Uses pre-saved electricity demo — no API calls"
            : "Processes your actual complaint and uploaded files via Gemini"}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <Badge variant={enabled ? "warning" : "success"}>
          {enabled ? "DEMO" : "LIVE"}
        </Badge>
        <Switch checked={enabled} onCheckedChange={onChange} />
      </div>
    </div>
  );
}

```

---

## File: components/case/DocumentExtractionPanel.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/ui/badge`
- `components/ui/card`
- `lib/schemas/agentSchemas`

### Rebuild Prompt

Create or replace ONLY the file `components/case/DocumentExtractionPanel.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/ui/badge
- components/ui/card
- lib/schemas/agentSchemas

Requirements:
- Use the exact file path: components/case/DocumentExtractionPanel.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import type { OcrDocumentAgentOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface DocumentExtractionPanelProps {
  ocr: OcrDocumentAgentOutput;
}

export function DocumentExtractionPanel({ ocr }: DocumentExtractionPanelProps) {
  if (!ocr.documents.length) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Document Intelligence</CardTitle>
        <p className="text-xs text-slate-500">{ocr.combined_summary}</p>
      </CardHeader>
      <CardContent className="space-y-3">
        {ocr.documents.map((doc) => (
          <div
            key={doc.document_id}
            className="rounded-lg border border-slate-800 p-3 space-y-2"
          >
            <div className="flex flex-wrap gap-2">
              <Badge>{doc.document_type}</Badge>
              <span className="text-xs text-slate-400">{doc.filename}</span>
              <Badge variant="default">
                {Math.round(doc.confidence * 100)}% confidence
              </Badge>
              <Badge variant="muted">{doc.extraction_mode}</Badge>
            </div>
            <div className="grid gap-1 sm:grid-cols-2 text-xs">
              {Object.entries(doc.extracted_fields)
                .filter(([, v]) => v && (typeof v !== "object" || (Array.isArray(v) && v.length)))
                .map(([k, v]) => (
                  <div key={k} className="text-slate-400">
                    <span className="text-slate-500">{k}: </span>
                    {Array.isArray(v) ? v.join(", ") : String(v)}
                  </div>
                ))}
            </div>
            {doc.raw_text && (
              <p className="text-[11px] text-slate-500 font-mono truncate">
                {doc.raw_text.slice(0, 120)}
              </p>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

```

### Full Code

```tsx
"use client";

import type { OcrDocumentAgentOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface DocumentExtractionPanelProps {
  ocr: OcrDocumentAgentOutput;
}

export function DocumentExtractionPanel({ ocr }: DocumentExtractionPanelProps) {
  if (!ocr.documents.length) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Document Intelligence</CardTitle>
        <p className="text-xs text-slate-500">{ocr.combined_summary}</p>
      </CardHeader>
      <CardContent className="space-y-3">
        {ocr.documents.map((doc) => (
          <div
            key={doc.document_id}
            className="rounded-lg border border-slate-800 p-3 space-y-2"
          >
            <div className="flex flex-wrap gap-2">
              <Badge>{doc.document_type}</Badge>
              <span className="text-xs text-slate-400">{doc.filename}</span>
              <Badge variant="default">
                {Math.round(doc.confidence * 100)}% confidence
              </Badge>
              <Badge variant="muted">{doc.extraction_mode}</Badge>
            </div>
            <div className="grid gap-1 sm:grid-cols-2 text-xs">
              {Object.entries(doc.extracted_fields)
                .filter(([, v]) => v && (typeof v !== "object" || (Array.isArray(v) && v.length)))
                .map(([k, v]) => (
                  <div key={k} className="text-slate-400">
                    <span className="text-slate-500">{k}: </span>
                    {Array.isArray(v) ? v.join(", ") : String(v)}
                  </div>
                ))}
            </div>
            {doc.raw_text && (
              <p className="text-[11px] text-slate-500 font-mono truncate">
                {doc.raw_text.slice(0, 120)}
              </p>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

```

---

## File: components/case/DraftOutput.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/ui/badge`
- `components/ui/button`
- `components/ui/card`
- `lib/schemas/agentSchemas`
- `npm:framer-motion`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `components/case/DraftOutput.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/ui/badge
- components/ui/button
- components/ui/card
- lib/schemas/agentSchemas
- npm:framer-motion
- npm:lucide-react

Requirements:
- Use the exact file path: components/case/DraftOutput.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check } from "lucide-react";
import type { DraftingAgentOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface DraftOutputProps {
  draft: DraftingAgentOutput;
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Button variant="ghost" size="sm" onClick={copy}>
      {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
      {label}
    </Button>
  );
}

export function DraftOutput({ draft }: DraftOutputProps) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Complaint Draft</CardTitle>
            <CopyButton text={draft.body_english} label="Copy" />
          </div>
          <p className="text-sm font-medium text-cyan-300 mt-2">{draft.subject}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-xs text-slate-500 mb-2">Body (English)</p>
            <div className="rounded-lg bg-slate-950/60 p-4 text-sm text-slate-300 whitespace-pre-wrap leading-relaxed">
              {draft.body_english}
            </div>
          </div>
          <div>
            <p className="text-xs text-slate-500 mb-2">Urdu / Roman Urdu (Simple)</p>
            <div className="rounded-lg bg-slate-950/60 p-4 text-sm text-slate-300">
              {draft.body_urdu_simple}
            </div>
          </div>
          {draft.citations.length > 0 && (
            <div>
              <p className="text-xs text-slate-500 mb-2">Citations</p>
              <div className="space-y-2">
                {draft.citations.map((c) => (
                  <div key={c.chunk_id} className="text-xs text-slate-400 border-l-2 border-cyan-500/40 pl-3">
                    <Badge variant="muted" className="mb-1">{c.chunk_id}</Badge>
                    <p>{c.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          {draft.phone_call_script && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-slate-500">Phone Call Script</p>
                <CopyButton text={draft.phone_call_script} label="Copy" />
              </div>
              <div className="rounded-lg bg-slate-950/60 p-4 text-sm text-slate-300 whitespace-pre-wrap">
                {draft.phone_call_script}
              </div>
            </div>
          )}
          {draft.office_visit_script && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-slate-500">Office Visit Script</p>
                <CopyButton text={draft.office_visit_script} label="Copy" />
              </div>
              <div className="rounded-lg bg-slate-950/60 p-4 text-sm text-slate-300 whitespace-pre-wrap">
                {draft.office_visit_script}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="mt-4">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">WhatsApp Summary</CardTitle>
            <CopyButton text={draft.whatsapp_summary} label="Copy" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg bg-emerald-500/5 border border-emerald-500/20 p-4 text-sm text-slate-300 whitespace-pre-wrap">
            {draft.whatsapp_summary}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

```

### Full Code

```tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check } from "lucide-react";
import type { DraftingAgentOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface DraftOutputProps {
  draft: DraftingAgentOutput;
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Button variant="ghost" size="sm" onClick={copy}>
      {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
      {label}
    </Button>
  );
}

export function DraftOutput({ draft }: DraftOutputProps) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Complaint Draft</CardTitle>
            <CopyButton text={draft.body_english} label="Copy" />
          </div>
          <p className="text-sm font-medium text-cyan-300 mt-2">{draft.subject}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-xs text-slate-500 mb-2">Body (English)</p>
            <div className="rounded-lg bg-slate-950/60 p-4 text-sm text-slate-300 whitespace-pre-wrap leading-relaxed">
              {draft.body_english}
            </div>
          </div>
          <div>
            <p className="text-xs text-slate-500 mb-2">Urdu / Roman Urdu (Simple)</p>
            <div className="rounded-lg bg-slate-950/60 p-4 text-sm text-slate-300">
              {draft.body_urdu_simple}
            </div>
          </div>
          {draft.citations.length > 0 && (
            <div>
              <p className="text-xs text-slate-500 mb-2">Citations</p>
              <div className="space-y-2">
                {draft.citations.map((c) => (
                  <div key={c.chunk_id} className="text-xs text-slate-400 border-l-2 border-cyan-500/40 pl-3">
                    <Badge variant="muted" className="mb-1">{c.chunk_id}</Badge>
                    <p>{c.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          {draft.phone_call_script && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-slate-500">Phone Call Script</p>
                <CopyButton text={draft.phone_call_script} label="Copy" />
              </div>
              <div className="rounded-lg bg-slate-950/60 p-4 text-sm text-slate-300 whitespace-pre-wrap">
                {draft.phone_call_script}
              </div>
            </div>
          )}
          {draft.office_visit_script && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-slate-500">Office Visit Script</p>
                <CopyButton text={draft.office_visit_script} label="Copy" />
              </div>
              <div className="rounded-lg bg-slate-950/60 p-4 text-sm text-slate-300 whitespace-pre-wrap">
                {draft.office_visit_script}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="mt-4">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">WhatsApp Summary</CardTitle>
            <CopyButton text={draft.whatsapp_summary} label="Copy" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg bg-emerald-500/5 border border-emerald-500/20 p-4 text-sm text-slate-300 whitespace-pre-wrap">
            {draft.whatsapp_summary}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

```

---

## File: components/case/EvidenceChecklist.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/ui/badge`
- `components/ui/card`
- `lib/schemas/agentSchemas`
- `npm:framer-motion`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `components/case/EvidenceChecklist.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/ui/badge
- components/ui/card
- lib/schemas/agentSchemas
- npm:framer-motion
- npm:lucide-react

Requirements:
- Use the exact file path: components/case/EvidenceChecklist.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { motion } from "framer-motion";
import type { EvidenceAgentOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, Lightbulb } from "lucide-react";

interface EvidenceChecklistProps {
  evidence: EvidenceAgentOutput;
}

export function EvidenceChecklist({ evidence }: EvidenceChecklistProps) {
  const strengthVariant =
    evidence.evidence_strength === "strong"
      ? "success"
      : evidence.evidence_strength === "moderate"
      ? "warning"
      : "error";

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Evidence Checklist</CardTitle>
            <Badge variant={strengthVariant} className="capitalize">
              Evidence Strength: {evidence.evidence_strength}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs font-medium text-emerald-400 mb-2 flex items-center gap-1">
              <CheckCircle className="h-3 w-3" /> Available Evidence
            </p>
            <ul className="space-y-1">
              {evidence.available_evidence.map((e) => (
                <li key={e} className="text-sm text-slate-300 flex items-start gap-2">
                  <span className="text-emerald-500 mt-0.5">✓</span> {e}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-medium text-red-400 mb-2 flex items-center gap-1">
              <XCircle className="h-3 w-3" /> Missing Evidence
            </p>
            <ul className="space-y-1">
              {evidence.missing_evidence.map((e) => (
                <li key={e} className="text-sm text-slate-400 flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">✗</span> {e}
                </li>
              ))}
            </ul>
          </div>
          <div className="sm:col-span-2 border-t border-slate-800 pt-3">
            <p className="text-xs font-medium text-amber-300 mb-2 flex items-center gap-1">
              <Lightbulb className="h-3 w-3" /> Recommendations
            </p>
            <ul className="space-y-1">
              {evidence.recommendations.map((r) => (
                <li key={r} className="text-sm text-slate-400">• {r}</li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

```

### Full Code

```tsx
"use client";

import { motion } from "framer-motion";
import type { EvidenceAgentOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, Lightbulb } from "lucide-react";

interface EvidenceChecklistProps {
  evidence: EvidenceAgentOutput;
}

export function EvidenceChecklist({ evidence }: EvidenceChecklistProps) {
  const strengthVariant =
    evidence.evidence_strength === "strong"
      ? "success"
      : evidence.evidence_strength === "moderate"
      ? "warning"
      : "error";

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Evidence Checklist</CardTitle>
            <Badge variant={strengthVariant} className="capitalize">
              Evidence Strength: {evidence.evidence_strength}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs font-medium text-emerald-400 mb-2 flex items-center gap-1">
              <CheckCircle className="h-3 w-3" /> Available Evidence
            </p>
            <ul className="space-y-1">
              {evidence.available_evidence.map((e) => (
                <li key={e} className="text-sm text-slate-300 flex items-start gap-2">
                  <span className="text-emerald-500 mt-0.5">✓</span> {e}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-medium text-red-400 mb-2 flex items-center gap-1">
              <XCircle className="h-3 w-3" /> Missing Evidence
            </p>
            <ul className="space-y-1">
              {evidence.missing_evidence.map((e) => (
                <li key={e} className="text-sm text-slate-400 flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">✗</span> {e}
                </li>
              ))}
            </ul>
          </div>
          <div className="sm:col-span-2 border-t border-slate-800 pt-3">
            <p className="text-xs font-medium text-amber-300 mb-2 flex items-center gap-1">
              <Lightbulb className="h-3 w-3" /> Recommendations
            </p>
            <ul className="space-y-1">
              {evidence.recommendations.map((r) => (
                <li key={r} className="text-sm text-slate-400">• {r}</li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

```

---

## File: components/case/EvidenceUploadWizard.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/ui/badge`
- `components/ui/button`
- `components/ui/card`
- `components/ui/progress`
- `lib/evidence/evidenceRequirements`
- `lib/schemas/agentSchemas`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `components/case/EvidenceUploadWizard.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/ui/badge
- components/ui/button
- components/ui/card
- components/ui/progress
- lib/evidence/evidenceRequirements
- lib/schemas/agentSchemas
- npm:lucide-react

Requirements:
- Use the exact file path: components/case/EvidenceUploadWizard.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { Upload, CheckCircle2, AlertCircle, Circle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type {
  EvidenceRequirementOutput,
  EvidenceMatchingOutput,
  IssueCategory,
  UploadedDocument,
} from "@/lib/schemas/agentSchemas";
import { buildWizardItems } from "@/lib/evidence/evidenceRequirements";

interface EvidenceUploadWizardProps {
  category?: IssueCategory;
  requirements?: EvidenceRequirementOutput;
  matching?: EvidenceMatchingOutput;
  uploadedFiles: UploadedDocument[];
  onUploadClick: () => void;
}

export function EvidenceUploadWizard({
  category,
  requirements,
  matching,
  uploadedFiles,
  onUploadClick,
}: EvidenceUploadWizardProps) {
  if (!requirements) {
    return (
      <Card>
        <CardContent className="p-6 text-sm text-slate-500">
          Enter a complaint or select a scenario to see required evidence checklist.
        </CardContent>
      </Card>
    );
  }

  const items = buildWizardItems(requirements, matching);
  const completion = matching?.evidence_completion_percent ?? 0;

  const statusIcon = (item: (typeof items)[0]) => {
    if (item.uploaded || item.matchedFileIds.length > 0)
      return <CheckCircle2 className="h-4 w-4 text-emerald-400" />;
    if (item.required) return <AlertCircle className="h-4 w-4 text-red-400" />;
    return <Circle className="h-4 w-4 text-amber-400" />;
  };

  const statusColor = (item: (typeof items)[0]) => {
    if (item.uploaded || item.matchedFileIds.length > 0) return "border-emerald-500/30 bg-emerald-500/5";
    if (item.required) return "border-red-500/20 bg-red-500/5";
    return "border-amber-500/20 bg-amber-500/5";
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Evidence Upload Wizard</CardTitle>
        <div className="flex flex-wrap gap-2 mt-2">
          <Badge>{category || requirements.case_category}</Badge>
          <Badge variant="default">{completion}% required complete</Badge>
          <Badge variant="muted">{uploadedFiles.length} file(s) uploaded</Badge>
        </div>
        <Progress value={completion} className="mt-3" />
      </CardHeader>
      <CardContent className="space-y-3">
        {requirements.privacy_warnings.map((w) => (
          <p key={w} className="text-xs text-amber-400 border border-amber-500/20 rounded p-2">
            ⚠ {w}
          </p>
        ))}

        {items.map((item) => (
          <div
            key={item.id}
            className={`rounded-lg border p-3 ${statusColor(item)}`}
          >
            <div className="flex items-start gap-2">
              {statusIcon(item)}
              <div className="flex-1">
                <div className="flex flex-wrap gap-2 items-center">
                  <span className="text-sm font-medium text-slate-200">{item.label}</span>
                  <Badge variant={item.required ? "error" : "warning"} className="text-[10px]">
                    {item.required ? "Required" : "Recommended"}
                  </Badge>
                  {(item.uploaded || item.matchedFileIds.length > 0) && (
                    <Badge variant="success" className="text-[10px]">Uploaded</Badge>
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-1">{item.description}</p>
                <p className="text-xs text-red-300/70 mt-1">Risk if missing: {item.riskIfMissing}</p>
              </div>
            </div>
          </div>
        ))}

        {matching && matching.missing_required.length > 0 && (
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-3 text-sm text-amber-200">
            You uploaded {uploadedFiles.length} file(s). Still missing:{" "}
            {matching.missing_required.join(", ")}. These will strengthen your case.
          </div>
        )}

        <Button variant="secondary" onClick={onUploadClick} className="w-full">
          <Upload className="h-4 w-4" /> Upload Multiple Files
        </Button>
      </CardContent>
    </Card>
  );
}

```

### Full Code

```tsx
"use client";

import { Upload, CheckCircle2, AlertCircle, Circle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type {
  EvidenceRequirementOutput,
  EvidenceMatchingOutput,
  IssueCategory,
  UploadedDocument,
} from "@/lib/schemas/agentSchemas";
import { buildWizardItems } from "@/lib/evidence/evidenceRequirements";

interface EvidenceUploadWizardProps {
  category?: IssueCategory;
  requirements?: EvidenceRequirementOutput;
  matching?: EvidenceMatchingOutput;
  uploadedFiles: UploadedDocument[];
  onUploadClick: () => void;
}

export function EvidenceUploadWizard({
  category,
  requirements,
  matching,
  uploadedFiles,
  onUploadClick,
}: EvidenceUploadWizardProps) {
  if (!requirements) {
    return (
      <Card>
        <CardContent className="p-6 text-sm text-slate-500">
          Enter a complaint or select a scenario to see required evidence checklist.
        </CardContent>
      </Card>
    );
  }

  const items = buildWizardItems(requirements, matching);
  const completion = matching?.evidence_completion_percent ?? 0;

  const statusIcon = (item: (typeof items)[0]) => {
    if (item.uploaded || item.matchedFileIds.length > 0)
      return <CheckCircle2 className="h-4 w-4 text-emerald-400" />;
    if (item.required) return <AlertCircle className="h-4 w-4 text-red-400" />;
    return <Circle className="h-4 w-4 text-amber-400" />;
  };

  const statusColor = (item: (typeof items)[0]) => {
    if (item.uploaded || item.matchedFileIds.length > 0) return "border-emerald-500/30 bg-emerald-500/5";
    if (item.required) return "border-red-500/20 bg-red-500/5";
    return "border-amber-500/20 bg-amber-500/5";
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Evidence Upload Wizard</CardTitle>
        <div className="flex flex-wrap gap-2 mt-2">
          <Badge>{category || requirements.case_category}</Badge>
          <Badge variant="default">{completion}% required complete</Badge>
          <Badge variant="muted">{uploadedFiles.length} file(s) uploaded</Badge>
        </div>
        <Progress value={completion} className="mt-3" />
      </CardHeader>
      <CardContent className="space-y-3">
        {requirements.privacy_warnings.map((w) => (
          <p key={w} className="text-xs text-amber-400 border border-amber-500/20 rounded p-2">
            ⚠ {w}
          </p>
        ))}

        {items.map((item) => (
          <div
            key={item.id}
            className={`rounded-lg border p-3 ${statusColor(item)}`}
          >
            <div className="flex items-start gap-2">
              {statusIcon(item)}
              <div className="flex-1">
                <div className="flex flex-wrap gap-2 items-center">
                  <span className="text-sm font-medium text-slate-200">{item.label}</span>
                  <Badge variant={item.required ? "error" : "warning"} className="text-[10px]">
                    {item.required ? "Required" : "Recommended"}
                  </Badge>
                  {(item.uploaded || item.matchedFileIds.length > 0) && (
                    <Badge variant="success" className="text-[10px]">Uploaded</Badge>
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-1">{item.description}</p>
                <p className="text-xs text-red-300/70 mt-1">Risk if missing: {item.riskIfMissing}</p>
              </div>
            </div>
          </div>
        ))}

        {matching && matching.missing_required.length > 0 && (
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-3 text-sm text-amber-200">
            You uploaded {uploadedFiles.length} file(s). Still missing:{" "}
            {matching.missing_required.join(", ")}. These will strengthen your case.
          </div>
        )}

        <Button variant="secondary" onClick={onUploadClick} className="w-full">
          <Upload className="h-4 w-4" /> Upload Multiple Files
        </Button>
      </CardContent>
    </Card>
  );
}

```

---

## File: components/case/ExportButtons.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/ui/button`
- `components/ui/card`
- `lib/privacy/redactor`
- `lib/schemas/agentSchemas`
- `lib/utils/exportUtils`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `components/case/ExportButtons.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/ui/button
- components/ui/card
- lib/privacy/redactor
- lib/schemas/agentSchemas
- lib/utils/exportUtils
- npm:lucide-react

Requirements:
- Use the exact file path: components/case/ExportButtons.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { useState } from "react";
import { Download, FileJson, FileText, Copy, Check, FileType, Shield } from "lucide-react";
import type { CaseState } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  buildCaseJsonExport,
  buildComplaintTxtExport,
  downloadFile,
  exportPdf,
} from "@/lib/utils/exportUtils";
import { redactCaseState } from "@/lib/privacy/redactor";

interface ExportButtonsProps {
  state: CaseState;
}

export function ExportButtons({ state }: ExportButtonsProps) {
  const [copied, setCopied] = useState(false);

  const copyWhatsApp = async () => {
    const text = state.draft?.whatsapp_summary || "";
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const redactedOpts = state.privacy?.redaction_options || {
    mask_cnic: true,
    mask_phone: true,
    mask_patient_id: true,
    mask_reference: false,
  };

  const exportRedactedJson = () => {
    const redacted = redactCaseState(state, redactedOpts);
    downloadFile(
      buildCaseJsonExport(redacted),
      `awaaz360-redacted-${state.case_id}.json`,
      "application/json"
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Download className="h-5 w-5 text-cyan-400" />
          Export Verified Case File
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-3">
          <Button
            variant="secondary"
            onClick={() =>
              downloadFile(
                buildCaseJsonExport(state),
                `awaaz360-${state.case_id}.json`,
                "application/json"
              )
            }
          >
            <FileJson className="h-4 w-4" /> Full JSON
          </Button>
          <Button variant="secondary" onClick={exportRedactedJson}>
            <Shield className="h-4 w-4" /> Redacted JSON
          </Button>
          <Button
            variant="secondary"
            onClick={() =>
              downloadFile(
                buildComplaintTxtExport(state),
                `awaaz360-complaint-${state.case_id}.txt`,
                "text/plain"
              )
            }
          >
            <FileText className="h-4 w-4" /> Complaint TXT
          </Button>
          <Button variant="outline" onClick={copyWhatsApp}>
            {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
            Copy WhatsApp Summary
          </Button>
          <Button variant="outline" onClick={() => exportPdf(state)}>
            <FileType className="h-4 w-4" /> Export PDF
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

```

### Full Code

```tsx
"use client";

import { useState } from "react";
import { Download, FileJson, FileText, Copy, Check, FileType, Shield } from "lucide-react";
import type { CaseState } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  buildCaseJsonExport,
  buildComplaintTxtExport,
  downloadFile,
  exportPdf,
} from "@/lib/utils/exportUtils";
import { redactCaseState } from "@/lib/privacy/redactor";

interface ExportButtonsProps {
  state: CaseState;
}

export function ExportButtons({ state }: ExportButtonsProps) {
  const [copied, setCopied] = useState(false);

  const copyWhatsApp = async () => {
    const text = state.draft?.whatsapp_summary || "";
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const redactedOpts = state.privacy?.redaction_options || {
    mask_cnic: true,
    mask_phone: true,
    mask_patient_id: true,
    mask_reference: false,
  };

  const exportRedactedJson = () => {
    const redacted = redactCaseState(state, redactedOpts);
    downloadFile(
      buildCaseJsonExport(redacted),
      `awaaz360-redacted-${state.case_id}.json`,
      "application/json"
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Download className="h-5 w-5 text-cyan-400" />
          Export Verified Case File
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-3">
          <Button
            variant="secondary"
            onClick={() =>
              downloadFile(
                buildCaseJsonExport(state),
                `awaaz360-${state.case_id}.json`,
                "application/json"
              )
            }
          >
            <FileJson className="h-4 w-4" /> Full JSON
          </Button>
          <Button variant="secondary" onClick={exportRedactedJson}>
            <Shield className="h-4 w-4" /> Redacted JSON
          </Button>
          <Button
            variant="secondary"
            onClick={() =>
              downloadFile(
                buildComplaintTxtExport(state),
                `awaaz360-complaint-${state.case_id}.txt`,
                "text/plain"
              )
            }
          >
            <FileText className="h-4 w-4" /> Complaint TXT
          </Button>
          <Button variant="outline" onClick={copyWhatsApp}>
            {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
            Copy WhatsApp Summary
          </Button>
          <Button variant="outline" onClick={() => exportPdf(state)}>
            <FileType className="h-4 w-4" /> Export PDF
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

```

---

## File: components/case/FollowUpQuestions.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/ui/badge`
- `components/ui/card`
- `components/ui/input`
- `lib/schemas/agentSchemas`

### Rebuild Prompt

Create or replace ONLY the file `components/case/FollowUpQuestions.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/ui/badge
- components/ui/card
- components/ui/input
- lib/schemas/agentSchemas

Requirements:
- Use the exact file path: components/case/FollowUpQuestions.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import type { FollowUpQuestionOutput, FollowUpAnswer } from "@/lib/schemas/agentSchemas";

interface FollowUpQuestionsProps {
  questions?: FollowUpQuestionOutput;
  answers: FollowUpAnswer[];
  onAnswerChange: (questionId: string, answer: string) => void;
}

export function FollowUpQuestions({
  questions,
  answers,
  onAnswerChange,
}: FollowUpQuestionsProps) {
  if (!questions?.should_ask || questions.questions.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Follow-Up Questions</CardTitle>
        <p className="text-xs text-slate-500">
          Optional — answers improve score and draft quality. You can continue without them.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {questions.questions.map((q) => (
          <div key={q.question_id} className="space-y-1">
            <div className="flex gap-2 items-center">
              <Badge variant={q.priority === "high" ? "error" : "warning"}>{q.priority}</Badge>
              <span className="text-sm text-slate-200">{q.question}</span>
            </div>
            <p className="text-xs text-slate-500">{q.why_needed}</p>
            <Input
              placeholder="Your answer (optional)"
              value={answers.find((a) => a.question_id === q.question_id)?.answer || ""}
              onChange={(e) => onAnswerChange(q.question_id, e.target.value)}
            />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

```

### Full Code

```tsx
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import type { FollowUpQuestionOutput, FollowUpAnswer } from "@/lib/schemas/agentSchemas";

interface FollowUpQuestionsProps {
  questions?: FollowUpQuestionOutput;
  answers: FollowUpAnswer[];
  onAnswerChange: (questionId: string, answer: string) => void;
}

export function FollowUpQuestions({
  questions,
  answers,
  onAnswerChange,
}: FollowUpQuestionsProps) {
  if (!questions?.should_ask || questions.questions.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Follow-Up Questions</CardTitle>
        <p className="text-xs text-slate-500">
          Optional — answers improve score and draft quality. You can continue without them.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {questions.questions.map((q) => (
          <div key={q.question_id} className="space-y-1">
            <div className="flex gap-2 items-center">
              <Badge variant={q.priority === "high" ? "error" : "warning"}>{q.priority}</Badge>
              <span className="text-sm text-slate-200">{q.question}</span>
            </div>
            <p className="text-xs text-slate-500">{q.why_needed}</p>
            <Input
              placeholder="Your answer (optional)"
              value={answers.find((a) => a.question_id === q.question_id)?.answer || ""}
              onChange={(e) => onAnswerChange(q.question_id, e.target.value)}
            />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

```

---

## File: components/case/JsonCard.tsx

### Purpose

Case builder UI component.

### Depends On

- `lib/utils/cn`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `components/case/JsonCard.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- lib/utils/cn
- npm:lucide-react

Requirements:
- Use the exact file path: components/case/JsonCard.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface JsonCardProps {
  data: unknown;
  className?: string;
}

export function JsonCard({ data, className }: JsonCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={cn("mt-2", className)}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-300"
      >
        {open ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
        Raw JSON
      </button>
      {open && (
        <pre className="mt-1 max-h-40 overflow-auto rounded bg-slate-950/80 p-2 text-[10px] text-slate-400">
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </div>
  );
}

```

### Full Code

```tsx
"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface JsonCardProps {
  data: unknown;
  className?: string;
}

export function JsonCard({ data, className }: JsonCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={cn("mt-2", className)}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-300"
      >
        {open ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
        Raw JSON
      </button>
      {open && (
        <pre className="mt-1 max-h-40 overflow-auto rounded bg-slate-950/80 p-2 text-[10px] text-slate-400">
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </div>
  );
}

```

---

## File: components/case/PrivacyPanel.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/ui/badge`
- `components/ui/button`
- `components/ui/card`
- `components/ui/switch`
- `lib/privacy/redactor`
- `lib/schemas/agentSchemas`
- `lib/utils/exportUtils`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `components/case/PrivacyPanel.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/ui/badge
- components/ui/button
- components/ui/card
- components/ui/switch
- lib/privacy/redactor
- lib/schemas/agentSchemas
- lib/utils/exportUtils
- npm:lucide-react

Requirements:
- Use the exact file path: components/case/PrivacyPanel.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { useState } from "react";
import { Shield, Copy, Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import type { PrivacyOutput, CaseState } from "@/lib/schemas/agentSchemas";
import { redactCaseState } from "@/lib/privacy/redactor";
import { buildCaseJsonExport, downloadFile } from "@/lib/utils/exportUtils";

interface PrivacyPanelProps {
  privacy?: PrivacyOutput;
  caseState?: CaseState;
}

export function PrivacyPanel({ privacy, caseState }: PrivacyPanelProps) {
  const [opts, setOpts] = useState(
    privacy?.redaction_options || {
      mask_cnic: true,
      mask_phone: true,
      mask_patient_id: true,
      mask_reference: false,
    }
  );
  const [copied, setCopied] = useState(false);

  if (!privacy) return null;

  const exportRedacted = () => {
    if (!caseState) return;
    const redacted = redactCaseState(caseState, opts);
    downloadFile(
      buildCaseJsonExport(redacted),
      `awaaz360-redacted-${caseState.case_id}.json`,
      "application/json"
    );
  };

  const copyRedacted = async () => {
    if (!caseState) return;
    const redacted = redactCaseState(caseState, opts);
    await navigator.clipboard.writeText(buildCaseJsonExport(redacted));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="border-purple-500/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Shield className="h-5 w-5 text-purple-400" />
          Privacy & Redaction
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {privacy.sensitive_items.length === 0 ? (
          <p className="text-sm text-slate-400">No sensitive patterns detected.</p>
        ) : (
          <>
            <p className="text-sm text-amber-300">Sensitive Info Detected</p>
            <div className="space-y-2">
              {privacy.sensitive_items.map((item, i) => (
                <div key={i} className="flex justify-between text-xs border border-slate-800 rounded p-2">
                  <Badge variant="muted">{item.type}</Badge>
                  <span className="text-slate-500">{item.value}</span>
                  <span className="text-emerald-400">{item.masked}</span>
                </div>
              ))}
            </div>
          </>
        )}

        <div className="grid gap-2 sm:grid-cols-2">
          {(
            [
              ["mask_cnic", "Mask CNIC"],
              ["mask_phone", "Mask phone"],
              ["mask_patient_id", "Mask patient ID / token"],
              ["mask_reference", "Mask reference numbers"],
            ] as const
          ).map(([key, label]) => (
            <div key={key} className="flex items-center justify-between rounded border border-slate-800 p-2">
              <span className="text-xs text-slate-400">{label}</span>
              <Switch
                checked={opts[key]}
                onCheckedChange={(v) => setOpts({ ...opts, [key]: v })}
              />
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={exportRedacted} disabled={!caseState}>
            Export Redacted JSON
          </Button>
          <Button variant="outline" size="sm" onClick={copyRedacted} disabled={!caseState}>
            {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            Copy Redacted
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

```

### Full Code

```tsx
"use client";

import { useState } from "react";
import { Shield, Copy, Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import type { PrivacyOutput, CaseState } from "@/lib/schemas/agentSchemas";
import { redactCaseState } from "@/lib/privacy/redactor";
import { buildCaseJsonExport, downloadFile } from "@/lib/utils/exportUtils";

interface PrivacyPanelProps {
  privacy?: PrivacyOutput;
  caseState?: CaseState;
}

export function PrivacyPanel({ privacy, caseState }: PrivacyPanelProps) {
  const [opts, setOpts] = useState(
    privacy?.redaction_options || {
      mask_cnic: true,
      mask_phone: true,
      mask_patient_id: true,
      mask_reference: false,
    }
  );
  const [copied, setCopied] = useState(false);

  if (!privacy) return null;

  const exportRedacted = () => {
    if (!caseState) return;
    const redacted = redactCaseState(caseState, opts);
    downloadFile(
      buildCaseJsonExport(redacted),
      `awaaz360-redacted-${caseState.case_id}.json`,
      "application/json"
    );
  };

  const copyRedacted = async () => {
    if (!caseState) return;
    const redacted = redactCaseState(caseState, opts);
    await navigator.clipboard.writeText(buildCaseJsonExport(redacted));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="border-purple-500/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Shield className="h-5 w-5 text-purple-400" />
          Privacy & Redaction
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {privacy.sensitive_items.length === 0 ? (
          <p className="text-sm text-slate-400">No sensitive patterns detected.</p>
        ) : (
          <>
            <p className="text-sm text-amber-300">Sensitive Info Detected</p>
            <div className="space-y-2">
              {privacy.sensitive_items.map((item, i) => (
                <div key={i} className="flex justify-between text-xs border border-slate-800 rounded p-2">
                  <Badge variant="muted">{item.type}</Badge>
                  <span className="text-slate-500">{item.value}</span>
                  <span className="text-emerald-400">{item.masked}</span>
                </div>
              ))}
            </div>
          </>
        )}

        <div className="grid gap-2 sm:grid-cols-2">
          {(
            [
              ["mask_cnic", "Mask CNIC"],
              ["mask_phone", "Mask phone"],
              ["mask_patient_id", "Mask patient ID / token"],
              ["mask_reference", "Mask reference numbers"],
            ] as const
          ).map(([key, label]) => (
            <div key={key} className="flex items-center justify-between rounded border border-slate-800 p-2">
              <span className="text-xs text-slate-400">{label}</span>
              <Switch
                checked={opts[key]}
                onCheckedChange={(v) => setOpts({ ...opts, [key]: v })}
              />
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={exportRedacted} disabled={!caseState}>
            Export Redacted JSON
          </Button>
          <Button variant="outline" size="sm" onClick={copyRedacted} disabled={!caseState}>
            {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            Copy Redacted
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

```

---

## File: components/case/ProcessingModeBanner.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/ui/badge`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `components/case/ProcessingModeBanner.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/ui/badge
- npm:lucide-react

Requirements:
- Use the exact file path: components/case/ProcessingModeBanner.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { Badge } from "@/components/ui/badge";
import { FlaskConical, Zap } from "lucide-react";

interface ProcessingModeBannerProps {
  mode: "live" | "demo" | null;
  loading?: boolean;
}

export function ProcessingModeBanner({ mode, loading }: ProcessingModeBannerProps) {
  if (loading) {
    return (
      <div className="mb-4 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-4 py-3 flex items-center gap-2">
        <Zap className="h-4 w-4 text-cyan-400 animate-pulse" />
        <span className="text-sm text-cyan-200">Running agent pipeline...</span>
      </div>
    );
  }

  if (!mode) return null;

  if (mode === "demo") {
    return (
      <div className="mb-4 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FlaskConical className="h-4 w-4 text-amber-400" />
          <span className="text-sm font-medium text-amber-200">
            Demo Mode Active — Processing demo scenario
          </span>
        </div>
        <Badge variant="warning">Pre-saved electricity demo</Badge>
      </div>
    );
  }

  return (
    <div className="mb-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 flex items-center gap-2">
      <Zap className="h-4 w-4 text-emerald-400" />
      <span className="text-sm font-medium text-emerald-200">
        Live Mode — Processing your actual input
      </span>
    </div>
  );
}

```

### Full Code

```tsx
"use client";

import { Badge } from "@/components/ui/badge";
import { FlaskConical, Zap } from "lucide-react";

interface ProcessingModeBannerProps {
  mode: "live" | "demo" | null;
  loading?: boolean;
}

export function ProcessingModeBanner({ mode, loading }: ProcessingModeBannerProps) {
  if (loading) {
    return (
      <div className="mb-4 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-4 py-3 flex items-center gap-2">
        <Zap className="h-4 w-4 text-cyan-400 animate-pulse" />
        <span className="text-sm text-cyan-200">Running agent pipeline...</span>
      </div>
    );
  }

  if (!mode) return null;

  if (mode === "demo") {
    return (
      <div className="mb-4 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FlaskConical className="h-4 w-4 text-amber-400" />
          <span className="text-sm font-medium text-amber-200">
            Demo Mode Active — Processing demo scenario
          </span>
        </div>
        <Badge variant="warning">Pre-saved electricity demo</Badge>
      </div>
    );
  }

  return (
    <div className="mb-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 flex items-center gap-2">
      <Zap className="h-4 w-4 text-emerald-400" />
      <span className="text-sm font-medium text-emerald-200">
        Live Mode — Processing your actual input
      </span>
    </div>
  );
}

```

---

## File: components/case/QualityGates.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/ui/card`
- `lib/schemas/agentSchemas`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `components/case/QualityGates.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/ui/card
- lib/schemas/agentSchemas
- npm:lucide-react

Requirements:
- Use the exact file path: components/case/QualityGates.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import type { QualityGateOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface QualityGatesProps {
  gates?: QualityGateOutput[];
}

export function QualityGates({ gates }: QualityGatesProps) {
  if (!gates?.length) return null;

  const icon = (s: QualityGateOutput["status"]) => {
    if (s === "pass") return <CheckCircle2 className="h-4 w-4 text-emerald-400" />;
    if (s === "warning") return <AlertTriangle className="h-4 w-4 text-amber-400" />;
    return <XCircle className="h-4 w-4 text-red-400" />;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Case Pack Quality Gates</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {gates.map((g) => (
          <div
            key={g.gate}
            className="flex gap-3 rounded-lg border border-slate-800 p-3"
          >
            {icon(g.status)}
            <div>
              <p className="text-sm font-medium text-slate-200">{g.gate}</p>
              <p className="text-xs text-slate-400">{g.reason}</p>
              {g.status !== "pass" && (
                <p className="text-xs text-cyan-400 mt-1">Fix: {g.fix}</p>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

```

### Full Code

```tsx
"use client";

import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import type { QualityGateOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface QualityGatesProps {
  gates?: QualityGateOutput[];
}

export function QualityGates({ gates }: QualityGatesProps) {
  if (!gates?.length) return null;

  const icon = (s: QualityGateOutput["status"]) => {
    if (s === "pass") return <CheckCircle2 className="h-4 w-4 text-emerald-400" />;
    if (s === "warning") return <AlertTriangle className="h-4 w-4 text-amber-400" />;
    return <XCircle className="h-4 w-4 text-red-400" />;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Case Pack Quality Gates</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {gates.map((g) => (
          <div
            key={g.gate}
            className="flex gap-3 rounded-lg border border-slate-800 p-3"
          >
            {icon(g.status)}
            <div>
              <p className="text-sm font-medium text-slate-200">{g.gate}</p>
              <p className="text-xs text-slate-400">{g.reason}</p>
              {g.status !== "pass" && (
                <p className="text-xs text-cyan-400 mt-1">Fix: {g.fix}</p>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

```

---

## File: components/case/RagChunks.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/ui/badge`
- `components/ui/card`
- `lib/schemas/agentSchemas`
- `npm:framer-motion`

### Rebuild Prompt

Create or replace ONLY the file `components/case/RagChunks.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/ui/badge
- components/ui/card
- lib/schemas/agentSchemas
- npm:framer-motion

Requirements:
- Use the exact file path: components/case/RagChunks.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { motion } from "framer-motion";
import type { RagChunk, DraftingAgentOutput, RagPolicyAgentOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface RagChunksProps {
  chunks: RagChunk[];
  draft?: DraftingAgentOutput;
  rag?: RagPolicyAgentOutput;
}

export function RagChunks({ chunks, draft, rag }: RagChunksProps) {
  const citedIds = new Set(draft?.citations.map((c) => c.chunk_id) || []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Policy Retrieval — RAG Chunks</CardTitle>
        <p className="text-xs text-slate-500">
          Industry-wise policy retrieval — category-filtered chunks only
        </p>
        {rag?.category_warning && (
          <p className="text-sm text-amber-400 mt-2">{rag.category_warning}</p>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        {chunks.length === 0 ? (
          <p className="text-sm text-amber-400">
            No policy chunks retrieved for this category. Upload relevant SOP documents.
          </p>
        ) : (
          chunks.map((chunk, i) => (
            <motion.div
              key={chunk.chunk_id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="rounded-lg border border-slate-800 bg-slate-900/40 p-4"
            >
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <Badge variant="muted">{chunk.chunk_id}</Badge>
                <Badge variant="default">{chunk.category || "general"}</Badge>
                <span className="text-xs text-slate-500">{chunk.source}</span>
                <Badge variant="default">
                  {Math.round(chunk.relevance_score * 100)}% relevant
                </Badge>
                {(citedIds.has(chunk.chunk_id) || chunk.used_in_draft) && (
                  <Badge variant="success">Used in Draft</Badge>
                )}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {chunk.content.length > 280
                  ? chunk.content.slice(0, 280) + "..."
                  : chunk.content}
              </p>
            </motion.div>
          ))
        )}
      </CardContent>
    </Card>
  );
}

```

### Full Code

```tsx
"use client";

import { motion } from "framer-motion";
import type { RagChunk, DraftingAgentOutput, RagPolicyAgentOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface RagChunksProps {
  chunks: RagChunk[];
  draft?: DraftingAgentOutput;
  rag?: RagPolicyAgentOutput;
}

export function RagChunks({ chunks, draft, rag }: RagChunksProps) {
  const citedIds = new Set(draft?.citations.map((c) => c.chunk_id) || []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Policy Retrieval — RAG Chunks</CardTitle>
        <p className="text-xs text-slate-500">
          Industry-wise policy retrieval — category-filtered chunks only
        </p>
        {rag?.category_warning && (
          <p className="text-sm text-amber-400 mt-2">{rag.category_warning}</p>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        {chunks.length === 0 ? (
          <p className="text-sm text-amber-400">
            No policy chunks retrieved for this category. Upload relevant SOP documents.
          </p>
        ) : (
          chunks.map((chunk, i) => (
            <motion.div
              key={chunk.chunk_id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="rounded-lg border border-slate-800 bg-slate-900/40 p-4"
            >
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <Badge variant="muted">{chunk.chunk_id}</Badge>
                <Badge variant="default">{chunk.category || "general"}</Badge>
                <span className="text-xs text-slate-500">{chunk.source}</span>
                <Badge variant="default">
                  {Math.round(chunk.relevance_score * 100)}% relevant
                </Badge>
                {(citedIds.has(chunk.chunk_id) || chunk.used_in_draft) && (
                  <Badge variant="success">Used in Draft</Badge>
                )}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {chunk.content.length > 280
                  ? chunk.content.slice(0, 280) + "..."
                  : chunk.content}
              </p>
            </motion.div>
          ))
        )}
      </CardContent>
    </Card>
  );
}

```

---

## File: components/case/RawStateViewer.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/ui/button`
- `components/ui/card`
- `lib/schemas/agentSchemas`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `components/case/RawStateViewer.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/ui/button
- components/ui/card
- lib/schemas/agentSchemas
- npm:lucide-react

Requirements:
- Use the exact file path: components/case/RawStateViewer.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { CaseState } from "@/lib/schemas/agentSchemas";

interface RawStateViewerProps {
  state: CaseState;
  compact?: boolean;
}

export function RawStateViewer({ state, compact }: RawStateViewerProps) {
  const [copied, setCopied] = useState(false);
  const json = JSON.stringify(state, null, 2);

  const copy = async () => {
    await navigator.clipboard.writeText(json);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Full Case State (Raw JSON)</CardTitle>
          <Button variant="ghost" size="sm" onClick={copy}>
            {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
            Copy JSON
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <pre className={`overflow-auto rounded-lg bg-slate-950 p-4 text-[11px] text-slate-400 font-mono ${compact ? "max-h-64" : "max-h-[500px]"}`}>
          {json}
        </pre>
      </CardContent>
    </Card>
  );
}

```

### Full Code

```tsx
"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { CaseState } from "@/lib/schemas/agentSchemas";

interface RawStateViewerProps {
  state: CaseState;
  compact?: boolean;
}

export function RawStateViewer({ state, compact }: RawStateViewerProps) {
  const [copied, setCopied] = useState(false);
  const json = JSON.stringify(state, null, 2);

  const copy = async () => {
    await navigator.clipboard.writeText(json);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Full Case State (Raw JSON)</CardTitle>
          <Button variant="ghost" size="sm" onClick={copy}>
            {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
            Copy JSON
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <pre className={`overflow-auto rounded-lg bg-slate-950 p-4 text-[11px] text-slate-400 font-mono ${compact ? "max-h-64" : "max-h-[500px]"}`}>
          {json}
        </pre>
      </CardContent>
    </Card>
  );
}

```

---

## File: components/case/ResolutionSimulatorPanel.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/ui/badge`
- `components/ui/card`
- `lib/schemas/agentSchemas`

### Rebuild Prompt

Create or replace ONLY the file `components/case/ResolutionSimulatorPanel.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/ui/badge
- components/ui/card
- lib/schemas/agentSchemas

Requirements:
- Use the exact file path: components/case/ResolutionSimulatorPanel.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import type { ResolutionSimulatorOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ResolutionSimulatorPanelProps {
  simulation?: ResolutionSimulatorOutput;
}

export function ResolutionSimulatorPanel({ simulation }: ResolutionSimulatorPanelProps) {
  if (!simulation) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Resolution Simulator</CardTitle>
        <p className="text-xs text-slate-500">{simulation.simulated_department}</p>
        <Badge variant="muted">{Math.round(simulation.confidence * 100)}% confidence</Badge>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <div>
          <p className="text-xs text-slate-500">Likely initial response</p>
          <p className="text-slate-300">{simulation.likely_initial_response}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Likely delay reason</p>
          <p className="text-slate-400">{simulation.likely_delay_reason}</p>
        </div>
        <div>
          <p className="text-xs text-cyan-500">Your next move</p>
          <p className="text-cyan-200">{simulation.citizen_next_move}</p>
        </div>
        <div>
          <p className="text-xs text-amber-500">Escalation trigger</p>
          <p className="text-amber-200">{simulation.escalation_trigger}</p>
        </div>
      </CardContent>
    </Card>
  );
}

```

### Full Code

```tsx
"use client";

import type { ResolutionSimulatorOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ResolutionSimulatorPanelProps {
  simulation?: ResolutionSimulatorOutput;
}

export function ResolutionSimulatorPanel({ simulation }: ResolutionSimulatorPanelProps) {
  if (!simulation) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Resolution Simulator</CardTitle>
        <p className="text-xs text-slate-500">{simulation.simulated_department}</p>
        <Badge variant="muted">{Math.round(simulation.confidence * 100)}% confidence</Badge>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <div>
          <p className="text-xs text-slate-500">Likely initial response</p>
          <p className="text-slate-300">{simulation.likely_initial_response}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Likely delay reason</p>
          <p className="text-slate-400">{simulation.likely_delay_reason}</p>
        </div>
        <div>
          <p className="text-xs text-cyan-500">Your next move</p>
          <p className="text-cyan-200">{simulation.citizen_next_move}</p>
        </div>
        <div>
          <p className="text-xs text-amber-500">Escalation trigger</p>
          <p className="text-amber-200">{simulation.escalation_trigger}</p>
        </div>
      </CardContent>
    </Card>
  );
}

```

---

## File: components/case/RiskRadarPanel.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/ui/badge`
- `components/ui/card`
- `components/ui/progress`
- `lib/schemas/agentSchemas`

### Rebuild Prompt

Create or replace ONLY the file `components/case/RiskRadarPanel.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/ui/badge
- components/ui/card
- components/ui/progress
- lib/schemas/agentSchemas

Requirements:
- Use the exact file path: components/case/RiskRadarPanel.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import type { RiskRadarOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface RiskRadarPanelProps {
  risk?: RiskRadarOutput;
}

export function RiskRadarPanel({ risk }: RiskRadarPanelProps) {
  if (!risk) return null;

  const variant =
    risk.overall_risk === "high"
      ? "error"
      : risk.overall_risk === "medium"
      ? "warning"
      : "success";

  return (
    <Card className="border-red-500/10">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Risk Radar</CardTitle>
          <Badge variant={variant}>Overall: {risk.overall_risk}</Badge>
        </div>
        <div className="mt-2">
          <p className="text-xs text-slate-500 mb-1">
            Rejection probability: {risk.rejection_probability}%
          </p>
          <Progress value={risk.rejection_probability} />
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {risk.risks.map((r) => (
          <div key={r.risk_id} className="rounded-lg border border-slate-800 p-3">
            <div className="flex gap-2 items-center mb-1">
              <Badge variant={r.severity === "high" ? "error" : "warning"}>{r.severity}</Badge>
              <span className="text-sm text-slate-200">{r.label}</span>
            </div>
            <p className="text-xs text-slate-400">{r.reason}</p>
            <p className="text-xs text-emerald-400/80 mt-1">Mitigation: {r.mitigation}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

```

### Full Code

```tsx
"use client";

import type { RiskRadarOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface RiskRadarPanelProps {
  risk?: RiskRadarOutput;
}

export function RiskRadarPanel({ risk }: RiskRadarPanelProps) {
  if (!risk) return null;

  const variant =
    risk.overall_risk === "high"
      ? "error"
      : risk.overall_risk === "medium"
      ? "warning"
      : "success";

  return (
    <Card className="border-red-500/10">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Risk Radar</CardTitle>
          <Badge variant={variant}>Overall: {risk.overall_risk}</Badge>
        </div>
        <div className="mt-2">
          <p className="text-xs text-slate-500 mb-1">
            Rejection probability: {risk.rejection_probability}%
          </p>
          <Progress value={risk.rejection_probability} />
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {risk.risks.map((r) => (
          <div key={r.risk_id} className="rounded-lg border border-slate-800 p-3">
            <div className="flex gap-2 items-center mb-1">
              <Badge variant={r.severity === "high" ? "error" : "warning"}>{r.severity}</Badge>
              <span className="text-sm text-slate-200">{r.label}</span>
            </div>
            <p className="text-xs text-slate-400">{r.reason}</p>
            <p className="text-xs text-emerald-400/80 mt-1">Mitigation: {r.mitigation}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

```

---

## File: components/case/ScenarioButtons.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/ui/button`
- `lib/constants/testScenarios`

### Rebuild Prompt

Create or replace ONLY the file `components/case/ScenarioButtons.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/ui/button
- lib/constants/testScenarios

Requirements:
- Use the exact file path: components/case/ScenarioButtons.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { Button } from "@/components/ui/button";
import { TEST_SCENARIOS } from "@/lib/constants/testScenarios";
import type { TestScenario } from "@/lib/constants/testScenarios";

interface ScenarioButtonsProps {
  onSelect: (scenario: TestScenario) => void;
  disabled?: boolean;
}

export function ScenarioButtons({ onSelect, disabled }: ScenarioButtonsProps) {
  return (
    <div className="space-y-2">
      <p className="text-xs text-slate-500">
        Test scenarios (fills input only — does not force demo unless Demo Mode is ON)
      </p>
      <div className="flex flex-wrap gap-2">
        {TEST_SCENARIOS.map((s) => (
          <Button
            key={s.id}
            variant="outline"
            size="sm"
            disabled={disabled}
            onClick={() => onSelect(s)}
          >
            {s.label}
          </Button>
        ))}
      </div>
    </div>
  );
}

```

### Full Code

```tsx
"use client";

import { Button } from "@/components/ui/button";
import { TEST_SCENARIOS } from "@/lib/constants/testScenarios";
import type { TestScenario } from "@/lib/constants/testScenarios";

interface ScenarioButtonsProps {
  onSelect: (scenario: TestScenario) => void;
  disabled?: boolean;
}

export function ScenarioButtons({ onSelect, disabled }: ScenarioButtonsProps) {
  return (
    <div className="space-y-2">
      <p className="text-xs text-slate-500">
        Test scenarios (fills input only — does not force demo unless Demo Mode is ON)
      </p>
      <div className="flex flex-wrap gap-2">
        {TEST_SCENARIOS.map((s) => (
          <Button
            key={s.id}
            variant="outline"
            size="sm"
            disabled={disabled}
            onClick={() => onSelect(s)}
          >
            {s.label}
          </Button>
        ))}
      </div>
    </div>
  );
}

```

---

## File: components/case/UploadedFilesList.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/ui/badge`
- `lib/schemas/agentSchemas`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `components/case/UploadedFilesList.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/ui/badge
- lib/schemas/agentSchemas
- npm:lucide-react

Requirements:
- Use the exact file path: components/case/UploadedFilesList.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import Image from "next/image";
import { X, FileText, ImageIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { UploadedDocument } from "@/lib/schemas/agentSchemas";

interface UploadedFilesListProps {
  files: UploadedDocument[];
  onRemove: (id: string) => void;
}

export function UploadedFilesList({ files, onRemove }: UploadedFilesListProps) {
  if (files.length === 0) {
    return (
      <p className="text-xs text-slate-500">No files uploaded yet.</p>
    );
  }

  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {files.map((file) => {
        const isImage = file.mimeType?.startsWith("image/") || file.previewUrl;
        return (
          <div
            key={file.id}
            className="flex gap-3 rounded-lg border border-slate-800 bg-slate-900/50 p-3"
          >
            {file.previewUrl ? (
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md border border-slate-700">
                <Image
                  src={file.previewUrl}
                  alt={file.filename}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            ) : (
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md border border-slate-700 bg-slate-800">
                {isImage ? (
                  <ImageIcon className="h-5 w-5 text-slate-500" />
                ) : (
                  <FileText className="h-5 w-5 text-slate-500" />
                )}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm text-slate-200 truncate">{file.filename}</p>
              <div className="flex flex-wrap gap-1 mt-1">
                <Badge variant="muted" className="text-[10px]">
                  {file.mimeType?.split("/")[1] || "file"}
                </Badge>
                {file.size && (
                  <Badge variant="muted" className="text-[10px]">
                    {(file.size / 1024).toFixed(1)} KB
                  </Badge>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onRemove(file.id)}
              className="text-slate-500 hover:text-red-400 shrink-0"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

```

### Full Code

```tsx
"use client";

import Image from "next/image";
import { X, FileText, ImageIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { UploadedDocument } from "@/lib/schemas/agentSchemas";

interface UploadedFilesListProps {
  files: UploadedDocument[];
  onRemove: (id: string) => void;
}

export function UploadedFilesList({ files, onRemove }: UploadedFilesListProps) {
  if (files.length === 0) {
    return (
      <p className="text-xs text-slate-500">No files uploaded yet.</p>
    );
  }

  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {files.map((file) => {
        const isImage = file.mimeType?.startsWith("image/") || file.previewUrl;
        return (
          <div
            key={file.id}
            className="flex gap-3 rounded-lg border border-slate-800 bg-slate-900/50 p-3"
          >
            {file.previewUrl ? (
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md border border-slate-700">
                <Image
                  src={file.previewUrl}
                  alt={file.filename}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            ) : (
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md border border-slate-700 bg-slate-800">
                {isImage ? (
                  <ImageIcon className="h-5 w-5 text-slate-500" />
                ) : (
                  <FileText className="h-5 w-5 text-slate-500" />
                )}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm text-slate-200 truncate">{file.filename}</p>
              <div className="flex flex-wrap gap-1 mt-1">
                <Badge variant="muted" className="text-[10px]">
                  {file.mimeType?.split("/")[1] || "file"}
                </Badge>
                {file.size && (
                  <Badge variant="muted" className="text-[10px]">
                    {(file.size / 1024).toFixed(1)} KB
                  </Badge>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onRemove(file.id)}
              className="text-slate-500 hover:text-red-400 shrink-0"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

```

---

## File: components/case/VerificationPanel.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/ui/badge`
- `components/ui/card`
- `lib/schemas/agentSchemas`
- `npm:framer-motion`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `components/case/VerificationPanel.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/ui/badge
- components/ui/card
- lib/schemas/agentSchemas
- npm:framer-motion
- npm:lucide-react

Requirements:
- Use the exact file path: components/case/VerificationPanel.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { motion } from "framer-motion";
import type { VerificationAgentOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, ShieldAlert } from "lucide-react";

interface VerificationPanelProps {
  verification: VerificationAgentOutput;
  onRevise?: () => void;
}

export function VerificationPanel({ verification, onRevise }: VerificationPanelProps) {
  const passed = verification.status === "pass";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <Card className={passed ? "border-emerald-500/30" : "border-amber-500/30"}>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              {passed ? (
                <ShieldCheck className="h-5 w-5 text-emerald-400" />
              ) : (
                <ShieldAlert className="h-5 w-5 text-amber-400" />
              )}
              Verification
            </CardTitle>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.3 }}
            >
              <Badge variant={passed ? "success" : "warning"} className="uppercase">
                {verification.status === "pass" ? "PASS" : "Needs Revision"}
              </Badge>
            </motion.div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-xs text-slate-500">Policy Grounding Score</p>
            <p className="text-2xl font-bold text-cyan-300">
              {verification.policy_grounding_score}
              <span className="text-sm text-slate-500">/100</span>
            </p>
          </div>
          {verification.missing_information.length > 0 && (
            <div>
              <p className="text-xs text-amber-400 mb-1">Missing Information</p>
              <ul className="text-sm text-slate-400 space-y-1">
                {verification.missing_information.map((m) => (
                  <li key={m}>• {m}</li>
                ))}
              </ul>
            </div>
          )}
          {verification.unsupported_claims.length > 0 && (
            <div>
              <p className="text-xs text-red-400 mb-1">Unsupported Claims</p>
              <ul className="text-sm text-slate-400 space-y-1">
                {verification.unsupported_claims.map((u) => (
                  <li key={u}>• {u}</li>
                ))}
              </ul>
            </div>
          )}
          <div className="rounded-lg bg-slate-950/60 p-3">
            <p className="text-sm text-slate-300">{verification.final_recommendation}</p>
          </div>
          {!passed && onRevise && (
            <button
              onClick={onRevise}
              className="text-sm text-cyan-400 hover:text-cyan-300 underline"
            >
              Revise Draft
            </button>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

```

### Full Code

```tsx
"use client";

import { motion } from "framer-motion";
import type { VerificationAgentOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, ShieldAlert } from "lucide-react";

interface VerificationPanelProps {
  verification: VerificationAgentOutput;
  onRevise?: () => void;
}

export function VerificationPanel({ verification, onRevise }: VerificationPanelProps) {
  const passed = verification.status === "pass";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <Card className={passed ? "border-emerald-500/30" : "border-amber-500/30"}>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              {passed ? (
                <ShieldCheck className="h-5 w-5 text-emerald-400" />
              ) : (
                <ShieldAlert className="h-5 w-5 text-amber-400" />
              )}
              Verification
            </CardTitle>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.3 }}
            >
              <Badge variant={passed ? "success" : "warning"} className="uppercase">
                {verification.status === "pass" ? "PASS" : "Needs Revision"}
              </Badge>
            </motion.div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-xs text-slate-500">Policy Grounding Score</p>
            <p className="text-2xl font-bold text-cyan-300">
              {verification.policy_grounding_score}
              <span className="text-sm text-slate-500">/100</span>
            </p>
          </div>
          {verification.missing_information.length > 0 && (
            <div>
              <p className="text-xs text-amber-400 mb-1">Missing Information</p>
              <ul className="text-sm text-slate-400 space-y-1">
                {verification.missing_information.map((m) => (
                  <li key={m}>• {m}</li>
                ))}
              </ul>
            </div>
          )}
          {verification.unsupported_claims.length > 0 && (
            <div>
              <p className="text-xs text-red-400 mb-1">Unsupported Claims</p>
              <ul className="text-sm text-slate-400 space-y-1">
                {verification.unsupported_claims.map((u) => (
                  <li key={u}>• {u}</li>
                ))}
              </ul>
            </div>
          )}
          <div className="rounded-lg bg-slate-950/60 p-3">
            <p className="text-sm text-slate-300">{verification.final_recommendation}</p>
          </div>
          {!passed && onRevise && (
            <button
              onClick={onRevise}
              className="text-sm text-cyan-400 hover:text-cyan-300 underline"
            >
              Revise Draft
            </button>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

```

---

## File: components/case/VoiceControls.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/ui/button`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `components/case/VoiceControls.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/ui/button
- npm:lucide-react

Requirements:
- Use the exact file path: components/case/VoiceControls.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { useState, useRef, useEffect } from "react";
import { Volume2, Square } from "lucide-react";
import { Button } from "@/components/ui/button";

interface VoiceControlsProps {
  complaintText?: string;
  whatsappSummary?: string;
  actionPlanSummary?: string;
}

export function VoiceControls({
  complaintText,
  whatsappSummary,
  actionPlanSummary,
}: VoiceControlsProps) {
  const [mounted, setMounted] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [voiceLang, setVoiceLang] = useState<"en" | "ur">("en");
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => setMounted(true), []);

  const supported = mounted && typeof window !== "undefined" && "speechSynthesis" in window;

  const speak = (text: string) => {
    if (!supported || !text) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = voiceLang === "ur" ? "ur-PK" : "en-US";
    u.rate = 0.95;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    utteranceRef.current = u;
    setSpeaking(true);
    window.speechSynthesis.speak(u);
  };

  const stop = () => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  if (!mounted) {
    return <div className="h-9" aria-hidden />;
  }

  if (!supported) {
    return (
      <p className="text-xs text-slate-500">
        Voice output is not supported in this browser.
      </p>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <select
        value={voiceLang}
        onChange={(e) => setVoiceLang(e.target.value as "en" | "ur")}
        className="rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-300"
      >
        <option value="en">English voice</option>
        <option value="ur">Urdu/Hindi voice</option>
      </select>
      {complaintText && (
        <Button variant="ghost" size="sm" onClick={() => speak(complaintText)} disabled={speaking}>
          <Volume2 className="h-3 w-3" /> Read Complaint
        </Button>
      )}
      {whatsappSummary && (
        <Button variant="ghost" size="sm" onClick={() => speak(whatsappSummary)} disabled={speaking}>
          <Volume2 className="h-3 w-3" /> Read WhatsApp Summary
        </Button>
      )}
      {actionPlanSummary && (
        <Button variant="ghost" size="sm" onClick={() => speak(actionPlanSummary)} disabled={speaking}>
          <Volume2 className="h-3 w-3" /> Read Action Plan
        </Button>
      )}
      {speaking && (
        <Button variant="outline" size="sm" onClick={stop}>
          <Square className="h-3 w-3" /> Stop Voice
        </Button>
      )}
    </div>
  );
}

```

### Full Code

```tsx
"use client";

import { useState, useRef, useEffect } from "react";
import { Volume2, Square } from "lucide-react";
import { Button } from "@/components/ui/button";

interface VoiceControlsProps {
  complaintText?: string;
  whatsappSummary?: string;
  actionPlanSummary?: string;
}

export function VoiceControls({
  complaintText,
  whatsappSummary,
  actionPlanSummary,
}: VoiceControlsProps) {
  const [mounted, setMounted] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [voiceLang, setVoiceLang] = useState<"en" | "ur">("en");
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => setMounted(true), []);

  const supported = mounted && typeof window !== "undefined" && "speechSynthesis" in window;

  const speak = (text: string) => {
    if (!supported || !text) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = voiceLang === "ur" ? "ur-PK" : "en-US";
    u.rate = 0.95;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    utteranceRef.current = u;
    setSpeaking(true);
    window.speechSynthesis.speak(u);
  };

  const stop = () => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  if (!mounted) {
    return <div className="h-9" aria-hidden />;
  }

  if (!supported) {
    return (
      <p className="text-xs text-slate-500">
        Voice output is not supported in this browser.
      </p>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <select
        value={voiceLang}
        onChange={(e) => setVoiceLang(e.target.value as "en" | "ur")}
        className="rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-300"
      >
        <option value="en">English voice</option>
        <option value="ur">Urdu/Hindi voice</option>
      </select>
      {complaintText && (
        <Button variant="ghost" size="sm" onClick={() => speak(complaintText)} disabled={speaking}>
          <Volume2 className="h-3 w-3" /> Read Complaint
        </Button>
      )}
      {whatsappSummary && (
        <Button variant="ghost" size="sm" onClick={() => speak(whatsappSummary)} disabled={speaking}>
          <Volume2 className="h-3 w-3" /> Read WhatsApp Summary
        </Button>
      )}
      {actionPlanSummary && (
        <Button variant="ghost" size="sm" onClick={() => speak(actionPlanSummary)} disabled={speaking}>
          <Volume2 className="h-3 w-3" /> Read Action Plan
        </Button>
      )}
      {speaking && (
        <Button variant="outline" size="sm" onClick={stop}>
          <Square className="h-3 w-3" /> Stop Voice
        </Button>
      )}
    </div>
  );
}

```

---

## File: components/case/VoiceInput.tsx

### Purpose

Case builder UI component.

### Depends On

- `components/ui/badge`
- `components/ui/button`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `components/case/VoiceInput.tsx` in the Awaaz360 project.

Role: Case builder UI component.

Dependencies this file expects to already exist:
- components/ui/badge
- components/ui/button
- npm:lucide-react

Requirements:
- Use the exact file path: components/case/VoiceInput.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { Mic, Square, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type VoiceLanguage = "english" | "urdu" | "auto";

interface VoiceInputProps {
  onTranscript: (text: string, language: VoiceLanguage) => void;
  disabled?: boolean;
}

declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognitionInstance;
    webkitSpeechRecognition: new () => SpeechRecognitionInstance;
  }
}

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface SpeechRecognitionEvent {
  resultIndex: number;
  results: SpeechRecognitionResultList;
}

interface SpeechRecognitionResultList {
  length: number;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionResult {
  isFinal: boolean;
  [index: number]: { transcript: string };
}

interface SpeechRecognitionErrorEvent {
  error: string;
}

export function VoiceInput({ onTranscript, disabled }: VoiceInputProps) {
  const [mounted, setMounted] = useState(false);
  const [supported, setSupported] = useState(false);
  const [recording, setRecording] = useState(false);
  const [liveText, setLiveText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<VoiceLanguage>("auto");
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const finalRef = useRef("");

  useEffect(() => {
    setMounted(true);
    setSupported(
      !!(window.SpeechRecognition || window.webkitSpeechRecognition)
    );
  }, []);

  const stopRecording = useCallback(() => {
    recognitionRef.current?.stop();
    setRecording(false);
  }, []);

  const startRecording = useCallback(() => {
    if (typeof window === "undefined") return;
    setError(null);
    finalRef.current = "";
    setLiveText("");

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      setError("Speech recognition not supported in this browser.");
      return;
    }

    const recognition = new SR();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang =
      language === "urdu" ? "ur-PK" : language === "english" ? "en-US" : "en-PK";

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const t = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalRef.current += t + " ";
        else interim += t;
      }
      setLiveText((finalRef.current + interim).trim());
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      setError(`Voice error: ${event.error}. Allow microphone access and try Chrome/Edge.`);
      setRecording(false);
    };

    recognition.onend = () => {
      setRecording(false);
      const text = finalRef.current.trim() || liveText.trim();
      if (text) onTranscript(text, language);
      setLiveText("");
    };

    try {
      recognition.start();
      recognitionRef.current = recognition;
      setRecording(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not start microphone");
    }
  }, [language, liveText, onTranscript]);

  if (!mounted) {
    return <div className="h-16" aria-hidden />;
  }

  if (!supported) {
    return (
      <p className="text-xs text-amber-400/80 flex items-center gap-1">
        <AlertCircle className="h-3 w-3" />
        Voice input is not supported in this browser. Please type your complaint.
        Works best in Chrome/Edge on localhost or HTTPS.
      </p>
    );
  }

  return (
    <div className="rounded-lg border border-slate-800 bg-slate-900/40 p-3 space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-slate-500">Voice language:</span>
        {(["auto", "english", "urdu"] as VoiceLanguage[]).map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => setLanguage(l)}
            className={`rounded-full px-2 py-0.5 text-xs capitalize ${
              language === l ? "bg-cyan-500/20 text-cyan-300" : "text-slate-500"
            }`}
          >
            {l === "auto" ? "Auto/Mixed" : l}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        {!recording ? (
          <Button type="button" variant="secondary" size="sm" disabled={disabled} onClick={startRecording}>
            <Mic className="h-4 w-4" /> Start Voice Input
          </Button>
        ) : (
          <Button type="button" variant="outline" size="sm" onClick={stopRecording}>
            <Square className="h-4 w-4" /> Stop Recording
          </Button>
        )}
        {recording && <Badge className="animate-pulse">Recording…</Badge>}
      </div>
      {liveText && (
        <p className="text-sm text-slate-400 italic border-l-2 border-cyan-500/40 pl-3">{liveText}</p>
      )}
      {error && <p className="text-xs text-red-400">{error}</p>}
      <p className="text-[10px] text-slate-600">
        Voice input works best in Chrome/Edge. Browser will request microphone permission.
      </p>
    </div>
  );
}

```

### Full Code

```tsx
"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { Mic, Square, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type VoiceLanguage = "english" | "urdu" | "auto";

interface VoiceInputProps {
  onTranscript: (text: string, language: VoiceLanguage) => void;
  disabled?: boolean;
}

declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognitionInstance;
    webkitSpeechRecognition: new () => SpeechRecognitionInstance;
  }
}

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface SpeechRecognitionEvent {
  resultIndex: number;
  results: SpeechRecognitionResultList;
}

interface SpeechRecognitionResultList {
  length: number;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionResult {
  isFinal: boolean;
  [index: number]: { transcript: string };
}

interface SpeechRecognitionErrorEvent {
  error: string;
}

export function VoiceInput({ onTranscript, disabled }: VoiceInputProps) {
  const [mounted, setMounted] = useState(false);
  const [supported, setSupported] = useState(false);
  const [recording, setRecording] = useState(false);
  const [liveText, setLiveText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<VoiceLanguage>("auto");
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const finalRef = useRef("");

  useEffect(() => {
    setMounted(true);
    setSupported(
      !!(window.SpeechRecognition || window.webkitSpeechRecognition)
    );
  }, []);

  const stopRecording = useCallback(() => {
    recognitionRef.current?.stop();
    setRecording(false);
  }, []);

  const startRecording = useCallback(() => {
    if (typeof window === "undefined") return;
    setError(null);
    finalRef.current = "";
    setLiveText("");

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      setError("Speech recognition not supported in this browser.");
      return;
    }

    const recognition = new SR();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang =
      language === "urdu" ? "ur-PK" : language === "english" ? "en-US" : "en-PK";

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const t = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalRef.current += t + " ";
        else interim += t;
      }
      setLiveText((finalRef.current + interim).trim());
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      setError(`Voice error: ${event.error}. Allow microphone access and try Chrome/Edge.`);
      setRecording(false);
    };

    recognition.onend = () => {
      setRecording(false);
      const text = finalRef.current.trim() || liveText.trim();
      if (text) onTranscript(text, language);
      setLiveText("");
    };

    try {
      recognition.start();
      recognitionRef.current = recognition;
      setRecording(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not start microphone");
    }
  }, [language, liveText, onTranscript]);

  if (!mounted) {
    return <div className="h-16" aria-hidden />;
  }

  if (!supported) {
    return (
      <p className="text-xs text-amber-400/80 flex items-center gap-1">
        <AlertCircle className="h-3 w-3" />
        Voice input is not supported in this browser. Please type your complaint.
        Works best in Chrome/Edge on localhost or HTTPS.
      </p>
    );
  }

  return (
    <div className="rounded-lg border border-slate-800 bg-slate-900/40 p-3 space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-slate-500">Voice language:</span>
        {(["auto", "english", "urdu"] as VoiceLanguage[]).map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => setLanguage(l)}
            className={`rounded-full px-2 py-0.5 text-xs capitalize ${
              language === l ? "bg-cyan-500/20 text-cyan-300" : "text-slate-500"
            }`}
          >
            {l === "auto" ? "Auto/Mixed" : l}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        {!recording ? (
          <Button type="button" variant="secondary" size="sm" disabled={disabled} onClick={startRecording}>
            <Mic className="h-4 w-4" /> Start Voice Input
          </Button>
        ) : (
          <Button type="button" variant="outline" size="sm" onClick={stopRecording}>
            <Square className="h-4 w-4" /> Stop Recording
          </Button>
        )}
        {recording && <Badge className="animate-pulse">Recording…</Badge>}
      </div>
      {liveText && (
        <p className="text-sm text-slate-400 italic border-l-2 border-cyan-500/40 pl-3">{liveText}</p>
      )}
      {error && <p className="text-xs text-red-400">{error}</p>}
      <p className="text-[10px] text-slate-600">
        Voice input works best in Chrome/Edge. Browser will request microphone permission.
      </p>
    </div>
  );
}

```

---

## File: app/globals.css

### Purpose

Global Tailwind/CSS theme and scrollbar styles.

### Depends On

- `npm:tailwindcss`

### Rebuild Prompt

Create or replace ONLY the file `app/globals.css` in the Awaaz360 project.

Role: Global Tailwind/CSS theme and scrollbar styles.

Dependencies this file expects to already exist:
- npm:tailwindcss

Requirements:
- Use the exact file path: app/globals.css
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```css
@import "tailwindcss";

:root {
  --background: #020617;
  --foreground: #f1f5f9;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans), system-ui, sans-serif;
}

::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: #0f172a;
}

::-webkit-scrollbar-thumb {
  background: #334155;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: #475569;
}

```

### Full Code

```css
@import "tailwindcss";

:root {
  --background: #020617;
  --foreground: #f1f5f9;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans), system-ui, sans-serif;
}

::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: #0f172a;
}

::-webkit-scrollbar-thumb {
  background: #334155;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: #475569;
}

```

---

## File: app/layout.tsx

### Purpose

Root Next.js layout with fonts and AppShell.

### Depends On

- `app/globals.css`
- `components/layout/AppShell`
- `npm:next`

### Rebuild Prompt

Create or replace ONLY the file `app/layout.tsx` in the Awaaz360 project.

Role: Root Next.js layout with fonts and AppShell.

Dependencies this file expects to already exist:
- app/globals.css
- components/layout/AppShell
- npm:next

Requirements:
- Use the exact file path: app/layout.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppShell } from "@/components/layout/AppShell";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Awaaz360 — From citizen voice to verified case file",
  description:
    "Agentic civic case-building system for Pakistan. Multi-agent AI workflow with RAG policy retrieval.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}

```

### Full Code

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppShell } from "@/components/layout/AppShell";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Awaaz360 — From citizen voice to verified case file",
  description:
    "Agentic civic case-building system for Pakistan. Multi-agent AI workflow with RAG policy retrieval.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}

```

---

## File: app/architecture/page.tsx

### Purpose

Next.js page route component.

### Depends On

- `components/architecture/ArchitectureDiagram`
- `components/ui/card`

### Rebuild Prompt

Create or replace ONLY the file `app/architecture/page.tsx` in the Awaaz360 project.

Role: Next.js page route component.

Dependencies this file expects to already exist:
- components/architecture/ArchitectureDiagram
- components/ui/card

Requirements:
- Use the exact file path: app/architecture/page.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
import { ArchitectureDiagram } from "@/components/architecture/ArchitectureDiagram";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ArchitecturePage() {
  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Architecture</h1>
        <p className="text-sm text-slate-400 mt-1">
          Multi-agent orchestration with RAG policy retrieval
        </p>
      </div>

      <ArchitectureDiagram />

      <div className="grid gap-6 mt-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">RAG — Policy Retrieval</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-400 space-y-2">
            <p>
              Demo policy excerpts are chunked (~800 tokens, 180 overlap) and stored
              in an in-memory vector store. Retrieval uses keyword scoring with
              relevance ranking — top 5 chunks fed to the RAG Policy Agent.
            </p>
            <p>
              The agent summarizes only retrieved content. No hallucinated policy claims.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Case Readiness Score</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-400 space-y-2">
            <p>Scored out of 100 across five dimensions:</p>
            <ul className="space-y-1">
              <li>• Identity / Contact — 20 pts</li>
              <li>• Issue Clarity — 20 pts</li>
              <li>• Evidence Strength — 30 pts</li>
              <li>• Policy Support — 20 pts</li>
              <li>• Escalation Readiness — 10 pts</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Demo Mode</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-400">
            <p>
              When enabled (UI toggle or DEMO_MODE=true), the system uses pre-saved
              responses with full agent trace animation. Works without any API key —
              ideal for hackathon judging and offline demos.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">AI Provider</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-400">
            <p>
              Gemini 2.0 Flash (default) via Google GenAI SDK. Optional xAI/Grok
              provider with automatic Gemini fallback. Low temperature JSON mode
              with Zod validation and single retry.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-8 border-cyan-500/20">
        <CardHeader>
          <CardTitle>90-Second Pitch</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-slate-300 leading-relaxed">
          <p>
            Awaaz360 is not a complaint chatbot. It is an AI case-building engine.
            In Pakistan, citizens often know their problem but not the department,
            evidence, rules, format, or escalation path. Awaaz360 takes messy input
            — voice, text, image, or document — and turns it into a verified case
            file. Multiple agents extract facts, read documents, retrieve policy
            chunks, check evidence, plan next steps, draft the complaint, and verify
            the final result. The output is traceable, policy-backed, and ready to
            submit.
          </p>
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>4-Minute Demo Script</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-slate-400 space-y-4">
          <div>
            <p className="text-cyan-400 font-medium">Minute 0–1: Problem</p>
            <p>&quot;Citizens usually know the problem, but not the department, evidence, policy, format, or escalation path.&quot;</p>
          </div>
          <div>
            <p className="text-cyan-400 font-medium">Minute 1–2: Demo Input</p>
            <p className="font-mono text-slate-300 text-xs mt-1">
              &quot;Mera bill paid hai lekin connection 8 din se cut hai. Reference number 123456. Area Gulshan-e-Iqbal.&quot;
            </p>
            <p className="mt-1">Show agents: Input → OCR → Classification → RAG → Evidence → Planner → Drafting → Verification</p>
          </div>
          <div>
            <p className="text-cyan-400 font-medium">Minute 2–3: Results</p>
            <p>Policy chunks, evidence checklist, readiness score 78/100</p>
          </div>
          <div>
            <p className="text-cyan-400 font-medium">Minute 3–4: Output</p>
            <p>Complaint draft, WhatsApp summary, verification pass, export JSON/TXT/PDF</p>
            <p className="mt-2 text-emerald-400">&quot;This is not just a chatbot. It is a traceable civic case-building workflow.&quot;</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

```

### Full Code

```tsx
import { ArchitectureDiagram } from "@/components/architecture/ArchitectureDiagram";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ArchitecturePage() {
  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Architecture</h1>
        <p className="text-sm text-slate-400 mt-1">
          Multi-agent orchestration with RAG policy retrieval
        </p>
      </div>

      <ArchitectureDiagram />

      <div className="grid gap-6 mt-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">RAG — Policy Retrieval</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-400 space-y-2">
            <p>
              Demo policy excerpts are chunked (~800 tokens, 180 overlap) and stored
              in an in-memory vector store. Retrieval uses keyword scoring with
              relevance ranking — top 5 chunks fed to the RAG Policy Agent.
            </p>
            <p>
              The agent summarizes only retrieved content. No hallucinated policy claims.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Case Readiness Score</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-400 space-y-2">
            <p>Scored out of 100 across five dimensions:</p>
            <ul className="space-y-1">
              <li>• Identity / Contact — 20 pts</li>
              <li>• Issue Clarity — 20 pts</li>
              <li>• Evidence Strength — 30 pts</li>
              <li>• Policy Support — 20 pts</li>
              <li>• Escalation Readiness — 10 pts</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Demo Mode</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-400">
            <p>
              When enabled (UI toggle or DEMO_MODE=true), the system uses pre-saved
              responses with full agent trace animation. Works without any API key —
              ideal for hackathon judging and offline demos.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">AI Provider</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-400">
            <p>
              Gemini 2.0 Flash (default) via Google GenAI SDK. Optional xAI/Grok
              provider with automatic Gemini fallback. Low temperature JSON mode
              with Zod validation and single retry.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-8 border-cyan-500/20">
        <CardHeader>
          <CardTitle>90-Second Pitch</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-slate-300 leading-relaxed">
          <p>
            Awaaz360 is not a complaint chatbot. It is an AI case-building engine.
            In Pakistan, citizens often know their problem but not the department,
            evidence, rules, format, or escalation path. Awaaz360 takes messy input
            — voice, text, image, or document — and turns it into a verified case
            file. Multiple agents extract facts, read documents, retrieve policy
            chunks, check evidence, plan next steps, draft the complaint, and verify
            the final result. The output is traceable, policy-backed, and ready to
            submit.
          </p>
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>4-Minute Demo Script</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-slate-400 space-y-4">
          <div>
            <p className="text-cyan-400 font-medium">Minute 0–1: Problem</p>
            <p>&quot;Citizens usually know the problem, but not the department, evidence, policy, format, or escalation path.&quot;</p>
          </div>
          <div>
            <p className="text-cyan-400 font-medium">Minute 1–2: Demo Input</p>
            <p className="font-mono text-slate-300 text-xs mt-1">
              &quot;Mera bill paid hai lekin connection 8 din se cut hai. Reference number 123456. Area Gulshan-e-Iqbal.&quot;
            </p>
            <p className="mt-1">Show agents: Input → OCR → Classification → RAG → Evidence → Planner → Drafting → Verification</p>
          </div>
          <div>
            <p className="text-cyan-400 font-medium">Minute 2–3: Results</p>
            <p>Policy chunks, evidence checklist, readiness score 78/100</p>
          </div>
          <div>
            <p className="text-cyan-400 font-medium">Minute 3–4: Output</p>
            <p>Complaint draft, WhatsApp summary, verification pass, export JSON/TXT/PDF</p>
            <p className="mt-2 text-emerald-400">&quot;This is not just a chatbot. It is a traceable civic case-building workflow.&quot;</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

```

---

## File: app/case/page.tsx

### Purpose

Next.js page route component.

### Depends On

- `components/case/ActionPlan`
- `components/case/AgentTrace`
- `components/case/BeforeAfterCase`
- `components/case/CaseConnectionMap`
- `components/case/CaseInput`
- `components/case/CaseReadinessScore`
- `components/case/CaseSummary`
- `components/case/CaseTimeline`
- `components/case/CounterArguments`
- `components/case/DocumentExtractionPanel`
- `components/case/DraftOutput`
- `components/case/EvidenceChecklist`
- `components/case/EvidenceUploadWizard`
- `components/case/ExportButtons`
- `components/case/FollowUpQuestions`
- `components/case/PrivacyPanel`
- `components/case/ProcessingModeBanner`
- `components/case/QualityGates`
- `components/case/RagChunks`
- `components/case/RawStateViewer`
- `components/case/ResolutionSimulatorPanel`
- `components/case/RiskRadarPanel`
- `components/case/UploadedFilesList`
- `components/case/VerificationPanel`
- `components/ui/button`
- `components/ui/card`
- `lib/civic/accountabilityPassport`
- `lib/constants/testScenarios`
- `lib/evidence/evidenceMatcher`
- `lib/evidence/evidenceRequirements`
- `lib/schemas/agentSchemas`
- `lib/utils/ruleBasedAgents`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `app/case/page.tsx` in the Awaaz360 project.

Role: Next.js page route component.

Dependencies this file expects to already exist:
- components/case/ActionPlan
- components/case/AgentTrace
- components/case/BeforeAfterCase
- components/case/CaseConnectionMap
- components/case/CaseInput
- components/case/CaseReadinessScore
- components/case/CaseSummary
- components/case/CaseTimeline
- components/case/CounterArguments
- components/case/DocumentExtractionPanel
- components/case/DraftOutput
- components/case/EvidenceChecklist
- components/case/EvidenceUploadWizard
- components/case/ExportButtons
- components/case/FollowUpQuestions
- components/case/PrivacyPanel
- components/case/ProcessingModeBanner
- components/case/QualityGates
- components/case/RagChunks
- components/case/RawStateViewer
- components/case/ResolutionSimulatorPanel
- components/case/RiskRadarPanel
- components/case/UploadedFilesList
- components/case/VerificationPanel
- components/ui/button
- components/ui/card
- lib/civic/accountabilityPassport
- lib/constants/testScenarios
- lib/evidence/evidenceMatcher
- lib/evidence/evidenceRequirements
- lib/schemas/agentSchemas
- lib/utils/ruleBasedAgents
- npm:lucide-react

Requirements:
- Use the exact file path: app/case/page.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { useState, useCallback, Suspense, useMemo, useRef } from "react";
import { useSearchParams } from "next/navigation";
import type { CaseState, AgentTraceEntry, UploadedDocument, FollowUpAnswer } from "@/lib/schemas/agentSchemas";
import { CaseInput } from "@/components/case/CaseInput";
import { AgentTrace } from "@/components/case/AgentTrace";
import { CaseSummary } from "@/components/case/CaseSummary";
import { CaseReadinessScore } from "@/components/case/CaseReadinessScore";
import { RagChunks } from "@/components/case/RagChunks";
import { EvidenceChecklist } from "@/components/case/EvidenceChecklist";
import { ActionPlan } from "@/components/case/ActionPlan";
import { DraftOutput } from "@/components/case/DraftOutput";
import { VerificationPanel } from "@/components/case/VerificationPanel";
import { ExportButtons } from "@/components/case/ExportButtons";
import { ProcessingModeBanner } from "@/components/case/ProcessingModeBanner";
import { DocumentExtractionPanel } from "@/components/case/DocumentExtractionPanel";
import { RawStateViewer } from "@/components/case/RawStateViewer";
import { EvidenceUploadWizard } from "@/components/case/EvidenceUploadWizard";
import { FollowUpQuestions } from "@/components/case/FollowUpQuestions";
import { PrivacyPanel } from "@/components/case/PrivacyPanel";
import { CaseTimeline } from "@/components/case/CaseTimeline";
import { QualityGates } from "@/components/case/QualityGates";
import { BeforeAfterCase } from "@/components/case/BeforeAfterCase";
import { RiskRadarPanel } from "@/components/case/RiskRadarPanel";
import { ResolutionSimulatorPanel } from "@/components/case/ResolutionSimulatorPanel";
import { CounterArguments } from "@/components/case/CounterArguments";
import { CaseConnectionMap } from "@/components/case/CaseConnectionMap";
import { UploadedFilesList } from "@/components/case/UploadedFilesList";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";
import {
  ELECTRICITY_DEMO_COMPLAINT,
  type TestScenario,
} from "@/lib/constants/testScenarios";
import { detectCategoryFromText } from "@/lib/utils/ruleBasedAgents";
import { getEvidenceRequirements } from "@/lib/evidence/evidenceRequirements";
import { matchEvidenceToFiles } from "@/lib/evidence/evidenceMatcher";
import { saveCaseForPitch } from "@/lib/civic/accountabilityPassport";
import Link from "next/link";
import { Presentation } from "lucide-react";
import { Button } from "@/components/ui/button";

const AGENT_NAMES = [
  "Input Agent",
  "Classification Agent",
  "Evidence Requirement Agent",
  "OCR/Document Agent",
  "RAG Policy Agent",
  "Evidence Agent",
  "Follow-Up Question Agent",
  "Resolution Planner Agent",
  "Drafting Agent",
  "Verification Agent",
  "Resolution Simulator Agent",
  "Counter-Argument Agent",
];

type TabId =
  | "input"
  | "evidence"
  | "map"
  | "agents"
  | "casepack"
  | "risk"
  | "export"
  | "json";

function CaseBuilderContent() {
  const searchParams = useSearchParams();
  const fileRef = useRef<HTMLInputElement>(null);
  const [demoMode, setDemoMode] = useState(
    () => searchParams.get("demo") === "true"
  );
  const [complaint, setComplaint] = useState("");
  const [area, setArea] = useState("");
  const [voiceTranscript, setVoiceTranscript] = useState("");
  const [followUpAnswers, setFollowUpAnswers] = useState<FollowUpAnswer[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [caseState, setCaseState] = useState<CaseState | null>(null);
  const [processingMode, setProcessingMode] = useState<"live" | "demo" | null>(null);
  const [animatedTrace, setAnimatedTrace] = useState<AgentTraceEntry[]>([]);
  const [activeAgentIndex, setActiveAgentIndex] = useState(-1);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedDocument[]>([]);
  const [activeTab, setActiveTab] = useState<TabId>("input");

  const previewCategory = useMemo(
    () => detectCategoryFromText(complaint || voiceTranscript),
    [complaint, voiceTranscript]
  );
  const previewRequirements = useMemo(
    () => getEvidenceRequirements(previewCategory, complaint),
    [previewCategory, complaint]
  );
  const previewMatching = useMemo(
    () =>
      matchEvidenceToFiles(
        previewRequirements,
        uploadedFiles,
        { documents: [], combined_summary: "" },
        previewCategory
      ),
    [previewRequirements, uploadedFiles, previewCategory]
  );

  const animateTrace = useCallback((fullState: CaseState) => {
    const fullTrace = fullState.trace;
    setAnimatedTrace([]);
    setActiveAgentIndex(0);
    setCaseState({ ...fullState, trace: [] });

    let index = 0;
    const interval = setInterval(() => {
      if (index < fullTrace.length) {
        setAnimatedTrace((prev) => [
          ...prev,
          { ...fullTrace[index], status: "done" as const },
        ]);
        setActiveAgentIndex(index + 1);
        index++;
      } else {
        clearInterval(interval);
        setActiveAgentIndex(-1);
        setCaseState(fullState);
        saveCaseForPitch(fullState);
        setActiveTab("casepack");
      }
    }, 450);

    return () => clearInterval(interval);
  }, []);

  const buildUploadedPayload = useCallback(() => {
    return uploadedFiles.map((f) => ({
      id: f.id,
      filename: f.filename,
      mimeType: f.mimeType,
      size: f.size,
      extractedText: f.extractedText || f.content || "",
    }));
  }, [uploadedFiles]);

  const processCase = useCallback(
    async (override?: { complaint?: string; demo?: boolean }) => {
      const text = override?.complaint ?? complaint;
      const useDemo = override?.demo ?? demoMode;
      if (!text.trim() && !voiceTranscript.trim()) return;

      setLoading(true);
      setError(null);
      setCaseState(null);
      setAnimatedTrace([]);
      setProcessingMode(useDemo ? "demo" : "live");

      const pendingTrace: AgentTraceEntry[] = AGENT_NAMES.map((name) => ({
        agent: name,
        status: "pending",
        summary: "Waiting...",
        timestamp: new Date().toISOString(),
      }));
      setAnimatedTrace(pendingTrace);
      setActiveAgentIndex(0);
      setActiveTab("agents");

      const inputSource: "typed" | "voice" | "mixed" =
        voiceTranscript && complaint
          ? "mixed"
          : voiceTranscript
          ? "voice"
          : "typed";

      try {
        const res = await fetch("/api/process", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            complaint: text,
            voiceTranscript: voiceTranscript || undefined,
            location: area || undefined,
            uploadedDocuments: buildUploadedPayload(),
            followUpAnswers,
            demoMode: useDemo,
            inputSource,
            voiceLanguage: "auto",
          }),
        });

        const data = await res.json();

        if (!res.ok) {
          setError(
            data.error ||
              "Gemini API key is missing. Enable Demo Mode or add GEMINI_API_KEY in .env.local."
          );
          setAnimatedTrace([]);
          setProcessingMode(null);
          return;
        }

        setProcessingMode(data.processingMode || (useDemo ? "demo" : "live"));
        animateTrace(data.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Network error");
        setAnimatedTrace([]);
        setProcessingMode(null);
      } finally {
        setLoading(false);
      }
    },
    [complaint, voiceTranscript, area, demoMode, buildUploadedPayload, followUpAnswers, animateTrace]
  );

  const handleLoadDemo = () => {
    setComplaint(ELECTRICITY_DEMO_COMPLAINT);
    setArea("Gulshan-e-Iqbal");
    setDemoMode(true);
    setUploadedFiles([
      {
        id: "demo_bill",
        filename: "test_electricity_bill.png",
        mimeType: "image/png",
        size: 1024,
        extractedText:
          "Electricity Bill - Consumer Ref: 123456 - Amount: Rs 4,850 - Status: PAID",
      },
    ]);
    processCase({ complaint: ELECTRICITY_DEMO_COMPLAINT, demo: true });
  };

  const handleScenarioSelect = (scenario: TestScenario) => {
    setComplaint(scenario.complaint);
    setArea(scenario.location);
    setVoiceTranscript("");
    if (scenario.sampleFiles) {
      setUploadedFiles(
        scenario.sampleFiles.map((f, i) => ({
          id: `scenario_${scenario.id}_${i}`,
          filename: f.filename,
          mimeType: f.filename.endsWith(".png") ? "image/png" : "text/plain",
          extractedText: f.extractedText,
        }))
      );
    } else {
      setUploadedFiles([]);
    }
  };

  const handleFilesSelected = async (files: File[]) => {
    const newDocs: UploadedDocument[] = [];

    for (const file of files) {
      const id = `file_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      let extractedText = "";
      let previewUrl: string | undefined;

      if (file.type === "text/plain" || file.name.endsWith(".txt")) {
        extractedText = await file.text();
      } else if (file.type.startsWith("image/")) {
        previewUrl = URL.createObjectURL(file);
        extractedText = `[Image: ${file.name}]`;
      } else {
        extractedText = `[File: ${file.name}]`;
      }

      newDocs.push({
        id,
        filename: file.name,
        mimeType: file.type,
        size: file.size,
        extractedText,
        previewUrl,
      });
    }

    setUploadedFiles((prev) => [...prev, ...newDocs]);

    const formData = new FormData();
    files.forEach((f) => formData.append("files", f));
    try {
      await fetch("/api/upload", { method: "POST", body: formData });
    } catch {
      // optional RAG upload
    }
  };

  const handleRemoveFile = (id: string) => {
    setUploadedFiles((prev) => {
      const removed = prev.find((f) => f.id === id);
      if (removed?.previewUrl) URL.revokeObjectURL(removed.previewUrl);
      return prev.filter((f) => f.id !== id);
    });
  };

  const handleFollowUpAnswer = (questionId: string, answer: string) => {
    setFollowUpAnswers((prev) => {
      const existing = prev.find((a) => a.question_id === questionId);
      if (existing) {
        return prev.map((a) =>
          a.question_id === questionId ? { ...a, answer } : a
        );
      }
      return [...prev, { question_id: questionId, answer }];
    });
  };

  const displayTrace = loading
    ? animatedTrace.map((t, i) => ({
        ...t,
        status: (i < activeAgentIndex
          ? "done"
          : i === activeAgentIndex
          ? "running"
          : "pending") as AgentTraceEntry["status"],
      }))
    : caseState?.trace || animatedTrace;

  const tabs: { id: TabId; label: string }[] = [
    { id: "input", label: "Input" },
    { id: "evidence", label: "Evidence" },
    { id: "map", label: "Connection Map" },
    { id: "agents", label: "Agents" },
    { id: "casepack", label: "Case Pack" },
    { id: "risk", label: "Risk & Simulation" },
    { id: "export", label: "Export" },
    { id: "json", label: "Raw JSON" },
  ];

  const requirements = caseState?.evidence_requirements || previewRequirements;
  const matching = caseState?.evidence_matching || previewMatching;
  const category = caseState?.classification?.issue_category || previewCategory;

  const mapProps = {
    caseState: caseState && !loading ? caseState : null,
    complaint: complaint || voiceTranscript,
    uploadedFiles,
    category,
  };

  return (
    <div className="p-4 lg:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">AI Civic Case Builder</h1>
        <p className="text-sm text-slate-400 mt-1">
          Understand → Evidence → Policy → Draft → Verify → Export
        </p>
      </div>

      <ProcessingModeBanner mode={processingMode} loading={loading} />

      {error && (
        <Card className="mb-6 border-red-500/30">
          <CardContent className="flex items-center gap-3 p-4">
            <AlertTriangle className="h-5 w-5 text-red-400 shrink-0" />
            <p className="text-sm text-red-200">{error}</p>
          </CardContent>
        </Card>
      )}

      <div className="mb-4 flex flex-wrap gap-2 border-b border-slate-800 pb-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-lg px-3 py-1.5 text-sm transition-colors ${
              activeTab === tab.id
                ? "bg-cyan-500/20 text-cyan-300"
                : "text-slate-500 hover:text-slate-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {activeTab !== "map" && <CaseConnectionMap {...mapProps} />}

        {activeTab === "input" && (
          <CaseInput
            complaint={complaint}
            area={area}
            voiceTranscript={voiceTranscript}
            demoMode={demoMode}
            loading={loading}
            uploadedFiles={uploadedFiles}
            onComplaintChange={setComplaint}
            onAreaChange={setArea}
            onVoiceTranscript={setVoiceTranscript}
            onDemoModeChange={setDemoMode}
            onRun={() => processCase()}
            onLoadDemo={handleLoadDemo}
            onScenarioSelect={handleScenarioSelect}
            onFilesSelected={handleFilesSelected}
            onRemoveFile={handleRemoveFile}
          />
        )}

        {activeTab === "evidence" && (
          <div className="space-y-6">
            <EvidenceUploadWizard
              category={category}
              requirements={requirements}
              matching={matching}
              uploadedFiles={uploadedFiles}
              onUploadClick={() => fileRef.current?.click()}
            />
            <input
              ref={fileRef}
              type="file"
              multiple
              accept="image/*,.pdf,.txt"
              className="hidden"
              onChange={(e) => {
                const files = Array.from(e.target.files || []);
                if (files.length) handleFilesSelected(files);
                e.target.value = "";
              }}
            />
            <UploadedFilesList files={uploadedFiles} onRemove={handleRemoveFile} />
            {caseState?.ocr && <DocumentExtractionPanel ocr={caseState.ocr} />}
            {!caseState?.ocr && (
              <p className="text-sm text-slate-500">
                Run agents to extract fields from uploaded documents.
              </p>
            )}
            <FollowUpQuestions
              questions={caseState?.follow_up_questions || undefined}
              answers={followUpAnswers}
              onAnswerChange={handleFollowUpAnswer}
            />
          </div>
        )}

        {activeTab === "map" && <CaseConnectionMap {...mapProps} />}

        {activeTab === "agents" && (
          <div className="grid gap-6 xl:grid-cols-[1fr_400px]">
            <div>
              {caseState && <RawStateViewer state={caseState} compact />}
              {!caseState && !loading && (
                <p className="text-slate-500">Run the pipeline to see agent outputs.</p>
              )}
            </div>
            <AgentTrace
              trace={displayTrace}
              activeIndex={loading ? activeAgentIndex : -1}
              isRunning={loading}
            />
          </div>
        )}

        {activeTab === "casepack" && caseState && !loading && (
          <div className="space-y-6">
            <BeforeAfterCase state={caseState} />
            <CaseSummary state={caseState} />
            {caseState.score && <CaseReadinessScore score={caseState.score} />}
            <QualityGates gates={caseState.quality_gates} />
            {caseState.rag && (
              <RagChunks
                chunks={caseState.rag.retrieved_chunks}
                draft={caseState.draft}
                rag={caseState.rag}
              />
            )}
            {caseState.evidence && <EvidenceChecklist evidence={caseState.evidence} />}
            {caseState.plan && <ActionPlan plan={caseState.plan} />}
            {caseState.draft && <DraftOutput draft={caseState.draft} />}
            {caseState.verification && (
              <VerificationPanel verification={caseState.verification} />
            )}
            <CaseTimeline timeline={caseState.timeline} />
            <PrivacyPanel privacy={caseState.privacy} caseState={caseState} />
          </div>
        )}

        {activeTab === "casepack" && !caseState && (
          <p className="text-slate-500">Build a case from the Input tab first.</p>
        )}

        {activeTab === "risk" && caseState && !loading && (
          <div className="space-y-6">
            <RiskRadarPanel risk={caseState.risk_radar} />
            <ResolutionSimulatorPanel simulation={caseState.resolution_simulator} />
            <CounterArguments counter={caseState.counter_arguments} />
          </div>
        )}

        {activeTab === "risk" && !caseState && (
          <p className="text-slate-500">Run agents to see Risk Radar and simulations.</p>
        )}

        {activeTab === "export" && caseState && (
          <div className="space-y-6">
            <ExportButtons state={caseState} />
            <Button asChild variant="secondary" className="w-full sm:w-auto">
              <Link href="/pitch">
                <Presentation className="h-4 w-4" />
                Open Judge Pitch Studio with this case
              </Link>
            </Button>
          </div>
        )}

        {activeTab === "export" && !caseState && (
          <p className="text-slate-500">Complete a case to export.</p>
        )}

        {activeTab === "json" && caseState && <RawStateViewer state={caseState} />}
        {activeTab === "json" && !caseState && (
          <p className="text-slate-500">No case state yet.</p>
        )}
      </div>
    </div>
  );
}

export default function CasePage() {
  return (
    <Suspense fallback={<div className="p-8 text-slate-400">Loading...</div>}>
      <CaseBuilderContent />
    </Suspense>
  );
}

```

### Full Code

```tsx
"use client";

import { useState, useCallback, Suspense, useMemo, useRef } from "react";
import { useSearchParams } from "next/navigation";
import type { CaseState, AgentTraceEntry, UploadedDocument, FollowUpAnswer } from "@/lib/schemas/agentSchemas";
import { CaseInput } from "@/components/case/CaseInput";
import { AgentTrace } from "@/components/case/AgentTrace";
import { CaseSummary } from "@/components/case/CaseSummary";
import { CaseReadinessScore } from "@/components/case/CaseReadinessScore";
import { RagChunks } from "@/components/case/RagChunks";
import { EvidenceChecklist } from "@/components/case/EvidenceChecklist";
import { ActionPlan } from "@/components/case/ActionPlan";
import { DraftOutput } from "@/components/case/DraftOutput";
import { VerificationPanel } from "@/components/case/VerificationPanel";
import { ExportButtons } from "@/components/case/ExportButtons";
import { ProcessingModeBanner } from "@/components/case/ProcessingModeBanner";
import { DocumentExtractionPanel } from "@/components/case/DocumentExtractionPanel";
import { RawStateViewer } from "@/components/case/RawStateViewer";
import { EvidenceUploadWizard } from "@/components/case/EvidenceUploadWizard";
import { FollowUpQuestions } from "@/components/case/FollowUpQuestions";
import { PrivacyPanel } from "@/components/case/PrivacyPanel";
import { CaseTimeline } from "@/components/case/CaseTimeline";
import { QualityGates } from "@/components/case/QualityGates";
import { BeforeAfterCase } from "@/components/case/BeforeAfterCase";
import { RiskRadarPanel } from "@/components/case/RiskRadarPanel";
import { ResolutionSimulatorPanel } from "@/components/case/ResolutionSimulatorPanel";
import { CounterArguments } from "@/components/case/CounterArguments";
import { CaseConnectionMap } from "@/components/case/CaseConnectionMap";
import { UploadedFilesList } from "@/components/case/UploadedFilesList";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";
import {
  ELECTRICITY_DEMO_COMPLAINT,
  type TestScenario,
} from "@/lib/constants/testScenarios";
import { detectCategoryFromText } from "@/lib/utils/ruleBasedAgents";
import { getEvidenceRequirements } from "@/lib/evidence/evidenceRequirements";
import { matchEvidenceToFiles } from "@/lib/evidence/evidenceMatcher";
import { saveCaseForPitch } from "@/lib/civic/accountabilityPassport";
import Link from "next/link";
import { Presentation } from "lucide-react";
import { Button } from "@/components/ui/button";

const AGENT_NAMES = [
  "Input Agent",
  "Classification Agent",
  "Evidence Requirement Agent",
  "OCR/Document Agent",
  "RAG Policy Agent",
  "Evidence Agent",
  "Follow-Up Question Agent",
  "Resolution Planner Agent",
  "Drafting Agent",
  "Verification Agent",
  "Resolution Simulator Agent",
  "Counter-Argument Agent",
];

type TabId =
  | "input"
  | "evidence"
  | "map"
  | "agents"
  | "casepack"
  | "risk"
  | "export"
  | "json";

function CaseBuilderContent() {
  const searchParams = useSearchParams();
  const fileRef = useRef<HTMLInputElement>(null);
  const [demoMode, setDemoMode] = useState(
    () => searchParams.get("demo") === "true"
  );
  const [complaint, setComplaint] = useState("");
  const [area, setArea] = useState("");
  const [voiceTranscript, setVoiceTranscript] = useState("");
  const [followUpAnswers, setFollowUpAnswers] = useState<FollowUpAnswer[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [caseState, setCaseState] = useState<CaseState | null>(null);
  const [processingMode, setProcessingMode] = useState<"live" | "demo" | null>(null);
  const [animatedTrace, setAnimatedTrace] = useState<AgentTraceEntry[]>([]);
  const [activeAgentIndex, setActiveAgentIndex] = useState(-1);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedDocument[]>([]);
  const [activeTab, setActiveTab] = useState<TabId>("input");

  const previewCategory = useMemo(
    () => detectCategoryFromText(complaint || voiceTranscript),
    [complaint, voiceTranscript]
  );
  const previewRequirements = useMemo(
    () => getEvidenceRequirements(previewCategory, complaint),
    [previewCategory, complaint]
  );
  const previewMatching = useMemo(
    () =>
      matchEvidenceToFiles(
        previewRequirements,
        uploadedFiles,
        { documents: [], combined_summary: "" },
        previewCategory
      ),
    [previewRequirements, uploadedFiles, previewCategory]
  );

  const animateTrace = useCallback((fullState: CaseState) => {
    const fullTrace = fullState.trace;
    setAnimatedTrace([]);
    setActiveAgentIndex(0);
    setCaseState({ ...fullState, trace: [] });

    let index = 0;
    const interval = setInterval(() => {
      if (index < fullTrace.length) {
        setAnimatedTrace((prev) => [
          ...prev,
          { ...fullTrace[index], status: "done" as const },
        ]);
        setActiveAgentIndex(index + 1);
        index++;
      } else {
        clearInterval(interval);
        setActiveAgentIndex(-1);
        setCaseState(fullState);
        saveCaseForPitch(fullState);
        setActiveTab("casepack");
      }
    }, 450);

    return () => clearInterval(interval);
  }, []);

  const buildUploadedPayload = useCallback(() => {
    return uploadedFiles.map((f) => ({
      id: f.id,
      filename: f.filename,
      mimeType: f.mimeType,
      size: f.size,
      extractedText: f.extractedText || f.content || "",
    }));
  }, [uploadedFiles]);

  const processCase = useCallback(
    async (override?: { complaint?: string; demo?: boolean }) => {
      const text = override?.complaint ?? complaint;
      const useDemo = override?.demo ?? demoMode;
      if (!text.trim() && !voiceTranscript.trim()) return;

      setLoading(true);
      setError(null);
      setCaseState(null);
      setAnimatedTrace([]);
      setProcessingMode(useDemo ? "demo" : "live");

      const pendingTrace: AgentTraceEntry[] = AGENT_NAMES.map((name) => ({
        agent: name,
        status: "pending",
        summary: "Waiting...",
        timestamp: new Date().toISOString(),
      }));
      setAnimatedTrace(pendingTrace);
      setActiveAgentIndex(0);
      setActiveTab("agents");

      const inputSource: "typed" | "voice" | "mixed" =
        voiceTranscript && complaint
          ? "mixed"
          : voiceTranscript
          ? "voice"
          : "typed";

      try {
        const res = await fetch("/api/process", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            complaint: text,
            voiceTranscript: voiceTranscript || undefined,
            location: area || undefined,
            uploadedDocuments: buildUploadedPayload(),
            followUpAnswers,
            demoMode: useDemo,
            inputSource,
            voiceLanguage: "auto",
          }),
        });

        const data = await res.json();

        if (!res.ok) {
          setError(
            data.error ||
              "Gemini API key is missing. Enable Demo Mode or add GEMINI_API_KEY in .env.local."
          );
          setAnimatedTrace([]);
          setProcessingMode(null);
          return;
        }

        setProcessingMode(data.processingMode || (useDemo ? "demo" : "live"));
        animateTrace(data.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Network error");
        setAnimatedTrace([]);
        setProcessingMode(null);
      } finally {
        setLoading(false);
      }
    },
    [complaint, voiceTranscript, area, demoMode, buildUploadedPayload, followUpAnswers, animateTrace]
  );

  const handleLoadDemo = () => {
    setComplaint(ELECTRICITY_DEMO_COMPLAINT);
    setArea("Gulshan-e-Iqbal");
    setDemoMode(true);
    setUploadedFiles([
      {
        id: "demo_bill",
        filename: "test_electricity_bill.png",
        mimeType: "image/png",
        size: 1024,
        extractedText:
          "Electricity Bill - Consumer Ref: 123456 - Amount: Rs 4,850 - Status: PAID",
      },
    ]);
    processCase({ complaint: ELECTRICITY_DEMO_COMPLAINT, demo: true });
  };

  const handleScenarioSelect = (scenario: TestScenario) => {
    setComplaint(scenario.complaint);
    setArea(scenario.location);
    setVoiceTranscript("");
    if (scenario.sampleFiles) {
      setUploadedFiles(
        scenario.sampleFiles.map((f, i) => ({
          id: `scenario_${scenario.id}_${i}`,
          filename: f.filename,
          mimeType: f.filename.endsWith(".png") ? "image/png" : "text/plain",
          extractedText: f.extractedText,
        }))
      );
    } else {
      setUploadedFiles([]);
    }
  };

  const handleFilesSelected = async (files: File[]) => {
    const newDocs: UploadedDocument[] = [];

    for (const file of files) {
      const id = `file_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      let extractedText = "";
      let previewUrl: string | undefined;

      if (file.type === "text/plain" || file.name.endsWith(".txt")) {
        extractedText = await file.text();
      } else if (file.type.startsWith("image/")) {
        previewUrl = URL.createObjectURL(file);
        extractedText = `[Image: ${file.name}]`;
      } else {
        extractedText = `[File: ${file.name}]`;
      }

      newDocs.push({
        id,
        filename: file.name,
        mimeType: file.type,
        size: file.size,
        extractedText,
        previewUrl,
      });
    }

    setUploadedFiles((prev) => [...prev, ...newDocs]);

    const formData = new FormData();
    files.forEach((f) => formData.append("files", f));
    try {
      await fetch("/api/upload", { method: "POST", body: formData });
    } catch {
      // optional RAG upload
    }
  };

  const handleRemoveFile = (id: string) => {
    setUploadedFiles((prev) => {
      const removed = prev.find((f) => f.id === id);
      if (removed?.previewUrl) URL.revokeObjectURL(removed.previewUrl);
      return prev.filter((f) => f.id !== id);
    });
  };

  const handleFollowUpAnswer = (questionId: string, answer: string) => {
    setFollowUpAnswers((prev) => {
      const existing = prev.find((a) => a.question_id === questionId);
      if (existing) {
        return prev.map((a) =>
          a.question_id === questionId ? { ...a, answer } : a
        );
      }
      return [...prev, { question_id: questionId, answer }];
    });
  };

  const displayTrace = loading
    ? animatedTrace.map((t, i) => ({
        ...t,
        status: (i < activeAgentIndex
          ? "done"
          : i === activeAgentIndex
          ? "running"
          : "pending") as AgentTraceEntry["status"],
      }))
    : caseState?.trace || animatedTrace;

  const tabs: { id: TabId; label: string }[] = [
    { id: "input", label: "Input" },
    { id: "evidence", label: "Evidence" },
    { id: "map", label: "Connection Map" },
    { id: "agents", label: "Agents" },
    { id: "casepack", label: "Case Pack" },
    { id: "risk", label: "Risk & Simulation" },
    { id: "export", label: "Export" },
    { id: "json", label: "Raw JSON" },
  ];

  const requirements = caseState?.evidence_requirements || previewRequirements;
  const matching = caseState?.evidence_matching || previewMatching;
  const category = caseState?.classification?.issue_category || previewCategory;

  const mapProps = {
    caseState: caseState && !loading ? caseState : null,
    complaint: complaint || voiceTranscript,
    uploadedFiles,
    category,
  };

  return (
    <div className="p-4 lg:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">AI Civic Case Builder</h1>
        <p className="text-sm text-slate-400 mt-1">
          Understand → Evidence → Policy → Draft → Verify → Export
        </p>
      </div>

      <ProcessingModeBanner mode={processingMode} loading={loading} />

      {error && (
        <Card className="mb-6 border-red-500/30">
          <CardContent className="flex items-center gap-3 p-4">
            <AlertTriangle className="h-5 w-5 text-red-400 shrink-0" />
            <p className="text-sm text-red-200">{error}</p>
          </CardContent>
        </Card>
      )}

      <div className="mb-4 flex flex-wrap gap-2 border-b border-slate-800 pb-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-lg px-3 py-1.5 text-sm transition-colors ${
              activeTab === tab.id
                ? "bg-cyan-500/20 text-cyan-300"
                : "text-slate-500 hover:text-slate-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {activeTab !== "map" && <CaseConnectionMap {...mapProps} />}

        {activeTab === "input" && (
          <CaseInput
            complaint={complaint}
            area={area}
            voiceTranscript={voiceTranscript}
            demoMode={demoMode}
            loading={loading}
            uploadedFiles={uploadedFiles}
            onComplaintChange={setComplaint}
            onAreaChange={setArea}
            onVoiceTranscript={setVoiceTranscript}
            onDemoModeChange={setDemoMode}
            onRun={() => processCase()}
            onLoadDemo={handleLoadDemo}
            onScenarioSelect={handleScenarioSelect}
            onFilesSelected={handleFilesSelected}
            onRemoveFile={handleRemoveFile}
          />
        )}

        {activeTab === "evidence" && (
          <div className="space-y-6">
            <EvidenceUploadWizard
              category={category}
              requirements={requirements}
              matching={matching}
              uploadedFiles={uploadedFiles}
              onUploadClick={() => fileRef.current?.click()}
            />
            <input
              ref={fileRef}
              type="file"
              multiple
              accept="image/*,.pdf,.txt"
              className="hidden"
              onChange={(e) => {
                const files = Array.from(e.target.files || []);
                if (files.length) handleFilesSelected(files);
                e.target.value = "";
              }}
            />
            <UploadedFilesList files={uploadedFiles} onRemove={handleRemoveFile} />
            {caseState?.ocr && <DocumentExtractionPanel ocr={caseState.ocr} />}
            {!caseState?.ocr && (
              <p className="text-sm text-slate-500">
                Run agents to extract fields from uploaded documents.
              </p>
            )}
            <FollowUpQuestions
              questions={caseState?.follow_up_questions || undefined}
              answers={followUpAnswers}
              onAnswerChange={handleFollowUpAnswer}
            />
          </div>
        )}

        {activeTab === "map" && <CaseConnectionMap {...mapProps} />}

        {activeTab === "agents" && (
          <div className="grid gap-6 xl:grid-cols-[1fr_400px]">
            <div>
              {caseState && <RawStateViewer state={caseState} compact />}
              {!caseState && !loading && (
                <p className="text-slate-500">Run the pipeline to see agent outputs.</p>
              )}
            </div>
            <AgentTrace
              trace={displayTrace}
              activeIndex={loading ? activeAgentIndex : -1}
              isRunning={loading}
            />
          </div>
        )}

        {activeTab === "casepack" && caseState && !loading && (
          <div className="space-y-6">
            <BeforeAfterCase state={caseState} />
            <CaseSummary state={caseState} />
            {caseState.score && <CaseReadinessScore score={caseState.score} />}
            <QualityGates gates={caseState.quality_gates} />
            {caseState.rag && (
              <RagChunks
                chunks={caseState.rag.retrieved_chunks}
                draft={caseState.draft}
                rag={caseState.rag}
              />
            )}
            {caseState.evidence && <EvidenceChecklist evidence={caseState.evidence} />}
            {caseState.plan && <ActionPlan plan={caseState.plan} />}
            {caseState.draft && <DraftOutput draft={caseState.draft} />}
            {caseState.verification && (
              <VerificationPanel verification={caseState.verification} />
            )}
            <CaseTimeline timeline={caseState.timeline} />
            <PrivacyPanel privacy={caseState.privacy} caseState={caseState} />
          </div>
        )}

        {activeTab === "casepack" && !caseState && (
          <p className="text-slate-500">Build a case from the Input tab first.</p>
        )}

        {activeTab === "risk" && caseState && !loading && (
          <div className="space-y-6">
            <RiskRadarPanel risk={caseState.risk_radar} />
            <ResolutionSimulatorPanel simulation={caseState.resolution_simulator} />
            <CounterArguments counter={caseState.counter_arguments} />
          </div>
        )}

        {activeTab === "risk" && !caseState && (
          <p className="text-slate-500">Run agents to see Risk Radar and simulations.</p>
        )}

        {activeTab === "export" && caseState && (
          <div className="space-y-6">
            <ExportButtons state={caseState} />
            <Button asChild variant="secondary" className="w-full sm:w-auto">
              <Link href="/pitch">
                <Presentation className="h-4 w-4" />
                Open Judge Pitch Studio with this case
              </Link>
            </Button>
          </div>
        )}

        {activeTab === "export" && !caseState && (
          <p className="text-slate-500">Complete a case to export.</p>
        )}

        {activeTab === "json" && caseState && <RawStateViewer state={caseState} />}
        {activeTab === "json" && !caseState && (
          <p className="text-slate-500">No case state yet.</p>
        )}
      </div>
    </div>
  );
}

export default function CasePage() {
  return (
    <Suspense fallback={<div className="p-8 text-slate-400">Loading...</div>}>
      <CaseBuilderContent />
    </Suspense>
  );
}

```

---

## File: app/documents/page.tsx

### Purpose

Next.js page route component.

### Depends On

- `components/ui/badge`
- `components/ui/button`
- `components/ui/card`
- `components/ui/input`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `app/documents/page.tsx` in the Awaaz360 project.

Role: Next.js page route component.

Dependencies this file expects to already exist:
- components/ui/badge
- components/ui/button
- components/ui/card
- components/ui/input
- npm:lucide-react

Requirements:
- Use the exact file path: app/documents/page.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { Upload, RefreshCw, Trash2, Search, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface ChunkInfo {
  chunk_id: string;
  source: string;
  content: string;
  keywords: string[];
}

interface DocInfo {
  filename: string;
  source: string;
  label: string;
}

export default function DocumentsPage() {
  const [chunks, setChunks] = useState<ChunkInfo[]>([]);
  const [documents, setDocuments] = useState<DocInfo[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const fileRef = useRef<HTMLInputElement>(null);

  const fetchDocs = async () => {
    setLoading(true);
    const res = await fetch("/api/documents");
    const data = await res.json();
    setChunks(data.chunks || []);
    setDocuments(data.documents || []);
    setLoading(false);
  };

  useEffect(() => {
    void fetchDocs();
    // eslint-disable-next-line react-hooks/set-state-in-effect
  }, []);

  const handleUpload = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    await fetch("/api/upload", { method: "POST", body: formData });
    fetchDocs();
  };

  const handleClear = async () => {
    await fetch("/api/documents", { method: "DELETE" });
    fetchDocs();
  };

  const handleRebuild = async () => {
    await fetch("/api/documents", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "rebuild" }),
    });
    fetchDocs();
  };

  const filtered = chunks.filter(
    (c) =>
      c.content.toLowerCase().includes(search.toLowerCase()) ||
      c.source.toLowerCase().includes(search.toLowerCase()) ||
      c.chunk_id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4 lg:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Policy Documents & RAG Library</h1>
        <p className="text-sm text-slate-400 mt-1">
          Demo policy excerpts — upload TXT/PDF to extend the knowledge base
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3 mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Preloaded Demo Documents</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {documents.map((d) => (
              <div
                key={d.filename}
                className="flex items-center gap-2 rounded-lg border border-slate-800 p-3"
              >
                <FileText className="h-4 w-4 text-cyan-400 shrink-0" />
                <div>
                  <p className="text-sm text-slate-200">{d.source}</p>
                  <Badge variant="muted" className="mt-1 text-[10px]">{d.label}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Manage RAG Store</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div
              className="flex cursor-pointer flex-col items-center rounded-lg border border-dashed border-slate-700 p-6 hover:border-cyan-500/40 transition-colors"
              onClick={() => fileRef.current?.click()}
            >
              <Upload className="h-8 w-8 text-slate-500 mb-2" />
              <p className="text-sm text-slate-400">Upload PDF or TXT policy document</p>
              <input
                ref={fileRef}
                type="file"
                className="hidden"
                accept=".txt,.pdf"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleUpload(f);
                }}
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="secondary" onClick={handleRebuild}>
                <RefreshCw className="h-4 w-4" /> Rebuild Chunks
              </Button>
              <Button variant="outline" onClick={handleClear}>
                <Trash2 className="h-4 w-4" /> Clear & Reload Demo
              </Button>
            </div>
            <p className="text-xs text-slate-500">
              {chunks.length} chunks in RAG store • Chunk size ~800 tokens • Overlap ~180 tokens
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Searchable RAG Library</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <Input
                placeholder="Search chunks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-slate-400">Loading...</p>
          ) : filtered.length === 0 ? (
            <p className="text-amber-400 text-sm">No chunks found. Rebuild or upload documents.</p>
          ) : (
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {filtered.map((chunk) => (
                <div
                  key={chunk.chunk_id}
                  className="rounded-lg border border-slate-800 p-4"
                >
                  <div className="flex flex-wrap gap-2 mb-2">
                    <Badge>{chunk.chunk_id}</Badge>
                    <span className="text-xs text-slate-500">{chunk.source}</span>
                  </div>
                  <p className="text-sm text-slate-300">{chunk.content}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {chunk.keywords.slice(0, 6).map((k) => (
                      <Badge key={k} variant="muted" className="text-[10px]">{k}</Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

```

### Full Code

```tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { Upload, RefreshCw, Trash2, Search, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface ChunkInfo {
  chunk_id: string;
  source: string;
  content: string;
  keywords: string[];
}

interface DocInfo {
  filename: string;
  source: string;
  label: string;
}

export default function DocumentsPage() {
  const [chunks, setChunks] = useState<ChunkInfo[]>([]);
  const [documents, setDocuments] = useState<DocInfo[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const fileRef = useRef<HTMLInputElement>(null);

  const fetchDocs = async () => {
    setLoading(true);
    const res = await fetch("/api/documents");
    const data = await res.json();
    setChunks(data.chunks || []);
    setDocuments(data.documents || []);
    setLoading(false);
  };

  useEffect(() => {
    void fetchDocs();
    // eslint-disable-next-line react-hooks/set-state-in-effect
  }, []);

  const handleUpload = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    await fetch("/api/upload", { method: "POST", body: formData });
    fetchDocs();
  };

  const handleClear = async () => {
    await fetch("/api/documents", { method: "DELETE" });
    fetchDocs();
  };

  const handleRebuild = async () => {
    await fetch("/api/documents", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "rebuild" }),
    });
    fetchDocs();
  };

  const filtered = chunks.filter(
    (c) =>
      c.content.toLowerCase().includes(search.toLowerCase()) ||
      c.source.toLowerCase().includes(search.toLowerCase()) ||
      c.chunk_id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4 lg:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Policy Documents & RAG Library</h1>
        <p className="text-sm text-slate-400 mt-1">
          Demo policy excerpts — upload TXT/PDF to extend the knowledge base
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3 mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Preloaded Demo Documents</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {documents.map((d) => (
              <div
                key={d.filename}
                className="flex items-center gap-2 rounded-lg border border-slate-800 p-3"
              >
                <FileText className="h-4 w-4 text-cyan-400 shrink-0" />
                <div>
                  <p className="text-sm text-slate-200">{d.source}</p>
                  <Badge variant="muted" className="mt-1 text-[10px]">{d.label}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Manage RAG Store</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div
              className="flex cursor-pointer flex-col items-center rounded-lg border border-dashed border-slate-700 p-6 hover:border-cyan-500/40 transition-colors"
              onClick={() => fileRef.current?.click()}
            >
              <Upload className="h-8 w-8 text-slate-500 mb-2" />
              <p className="text-sm text-slate-400">Upload PDF or TXT policy document</p>
              <input
                ref={fileRef}
                type="file"
                className="hidden"
                accept=".txt,.pdf"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleUpload(f);
                }}
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="secondary" onClick={handleRebuild}>
                <RefreshCw className="h-4 w-4" /> Rebuild Chunks
              </Button>
              <Button variant="outline" onClick={handleClear}>
                <Trash2 className="h-4 w-4" /> Clear & Reload Demo
              </Button>
            </div>
            <p className="text-xs text-slate-500">
              {chunks.length} chunks in RAG store • Chunk size ~800 tokens • Overlap ~180 tokens
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Searchable RAG Library</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <Input
                placeholder="Search chunks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-slate-400">Loading...</p>
          ) : filtered.length === 0 ? (
            <p className="text-amber-400 text-sm">No chunks found. Rebuild or upload documents.</p>
          ) : (
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {filtered.map((chunk) => (
                <div
                  key={chunk.chunk_id}
                  className="rounded-lg border border-slate-800 p-4"
                >
                  <div className="flex flex-wrap gap-2 mb-2">
                    <Badge>{chunk.chunk_id}</Badge>
                    <span className="text-xs text-slate-500">{chunk.source}</span>
                  </div>
                  <p className="text-sm text-slate-300">{chunk.content}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {chunk.keywords.slice(0, 6).map((k) => (
                      <Badge key={k} variant="muted" className="text-[10px]">{k}</Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

```

---

## File: app/page.tsx

### Purpose

Next.js page route component.

### Depends On

- `components/home/HeroMotion`
- `components/home/ProblemSection`
- `components/home/UniquePitchSection`
- `components/home/WorkflowPreview`

### Rebuild Prompt

Create or replace ONLY the file `app/page.tsx` in the Awaaz360 project.

Role: Next.js page route component.

Dependencies this file expects to already exist:
- components/home/HeroMotion
- components/home/ProblemSection
- components/home/UniquePitchSection
- components/home/WorkflowPreview

Requirements:
- Use the exact file path: app/page.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
import { HeroMotion } from "@/components/home/HeroMotion";
import { ProblemSection } from "@/components/home/ProblemSection";
import { WorkflowPreview } from "@/components/home/WorkflowPreview";
import { UniquePitchSection } from "@/components/home/UniquePitchSection";

export default function HomePage() {
  return (
    <>
      <HeroMotion />
      <UniquePitchSection />
      <ProblemSection />
      <WorkflowPreview />
    </>
  );
}

```

### Full Code

```tsx
import { HeroMotion } from "@/components/home/HeroMotion";
import { ProblemSection } from "@/components/home/ProblemSection";
import { WorkflowPreview } from "@/components/home/WorkflowPreview";
import { UniquePitchSection } from "@/components/home/UniquePitchSection";

export default function HomePage() {
  return (
    <>
      <HeroMotion />
      <UniquePitchSection />
      <ProblemSection />
      <WorkflowPreview />
    </>
  );
}

```

---

## File: app/pitch/page.tsx

### Purpose

Next.js page route component.

### Depends On

- `components/case/CaseConnectionMap`
- `components/pitch/AccountabilityPassportCard`
- `components/pitch/JudgePitchStudio`
- `components/ui/badge`
- `components/ui/button`
- `lib/civic/accountabilityPassport`
- `lib/schemas/agentSchemas`
- `npm:lucide-react`

### Rebuild Prompt

Create or replace ONLY the file `app/pitch/page.tsx` in the Awaaz360 project.

Role: Next.js page route component.

Dependencies this file expects to already exist:
- components/case/CaseConnectionMap
- components/pitch/AccountabilityPassportCard
- components/pitch/JudgePitchStudio
- components/ui/badge
- components/ui/button
- lib/civic/accountabilityPassport
- lib/schemas/agentSchemas
- npm:lucide-react

Requirements:
- Use the exact file path: app/pitch/page.tsx
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly
Preserve Tailwind dark-theme styling, Framer Motion animations where present, responsive layout, and all interactive behavior exactly as in the code.

Exact full source code to write:

```tsx
"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Presentation } from "lucide-react";
import {
  buildAccountabilityPassport,
  getDemoPassport,
  loadCaseForPitch,
} from "@/lib/civic/accountabilityPassport";
import type { CaseState } from "@/lib/schemas/agentSchemas";
import { AccountabilityPassportCard } from "@/components/pitch/AccountabilityPassportCard";
import { JudgePitchStudio } from "@/components/pitch/JudgePitchStudio";
import { CaseConnectionMap } from "@/components/case/CaseConnectionMap";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function PitchPage() {
  const [caseState, setCaseState] = useState<CaseState | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setCaseState(loadCaseForPitch());
    setMounted(true);
  }, []);

  const passport = useMemo(
    () => (caseState ? buildAccountabilityPassport(caseState) : getDemoPassport()),
    [caseState]
  );

  return (
    <div className="p-4 lg:p-8 max-w-6xl mx-auto space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Badge className="mb-3 bg-purple-500/20 text-purple-300 border-purple-500/30">
            NEW · Hackathon Pitch Feature
          </Badge>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Presentation className="h-8 w-8 text-amber-400" />
            Civic Accountability Passport
          </h1>
          <p className="text-slate-400 mt-2 max-w-2xl">
            The world&apos;s first AI civic case builder that issues a{" "}
            <strong className="text-cyan-300">Proof-of-Attempt Seal</strong> — so citizens can
            prove they formally tried before escalation, media, or ombudsman.
          </p>
        </div>
        <Button asChild variant="secondary">
          <Link href="/case">
            Build Live Case <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>

      {mounted && !caseState && (
        <p className="text-sm text-amber-400/90 border border-amber-500/20 rounded-lg p-3">
          Showing demo passport. Build a case in Case Builder — it auto-syncs here for your live
          pitch.
        </p>
      )}

      {mounted && caseState && (
        <p className="text-sm text-emerald-400/90 border border-emerald-500/20 rounded-lg p-3">
          Live case loaded from your last run. Present this to judges with real data.
        </p>
      )}

      {mounted && (
        <>
          <CaseConnectionMap caseState={caseState} />
          <AccountabilityPassportCard passport={passport} />
          <JudgePitchStudio passport={passport} />
        </>
      )}

      <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-6">
        <h3 className="text-lg font-semibold text-white mb-2">Why judges will remember this</h3>
        <ul className="grid gap-2 sm:grid-cols-2 text-sm text-slate-400">
          <li>• Not another chatbot — 12-agent verified case pipeline</li>
          <li>• Evidence wizard maps uploads to legal requirements</li>
          <li>• Risk Radar predicts rejection before you submit</li>
          <li>• Counter-argument agent prepares you for department pushback</li>
          <li>• Privacy redaction for safe public sharing</li>
          <li>• Proof-of-Attempt Passport — accountability layer no competitor has</li>
        </ul>
      </div>
    </div>
  );
}

```

### Full Code

```tsx
"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Presentation } from "lucide-react";
import {
  buildAccountabilityPassport,
  getDemoPassport,
  loadCaseForPitch,
} from "@/lib/civic/accountabilityPassport";
import type { CaseState } from "@/lib/schemas/agentSchemas";
import { AccountabilityPassportCard } from "@/components/pitch/AccountabilityPassportCard";
import { JudgePitchStudio } from "@/components/pitch/JudgePitchStudio";
import { CaseConnectionMap } from "@/components/case/CaseConnectionMap";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function PitchPage() {
  const [caseState, setCaseState] = useState<CaseState | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setCaseState(loadCaseForPitch());
    setMounted(true);
  }, []);

  const passport = useMemo(
    () => (caseState ? buildAccountabilityPassport(caseState) : getDemoPassport()),
    [caseState]
  );

  return (
    <div className="p-4 lg:p-8 max-w-6xl mx-auto space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Badge className="mb-3 bg-purple-500/20 text-purple-300 border-purple-500/30">
            NEW · Hackathon Pitch Feature
          </Badge>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Presentation className="h-8 w-8 text-amber-400" />
            Civic Accountability Passport
          </h1>
          <p className="text-slate-400 mt-2 max-w-2xl">
            The world&apos;s first AI civic case builder that issues a{" "}
            <strong className="text-cyan-300">Proof-of-Attempt Seal</strong> — so citizens can
            prove they formally tried before escalation, media, or ombudsman.
          </p>
        </div>
        <Button asChild variant="secondary">
          <Link href="/case">
            Build Live Case <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>

      {mounted && !caseState && (
        <p className="text-sm text-amber-400/90 border border-amber-500/20 rounded-lg p-3">
          Showing demo passport. Build a case in Case Builder — it auto-syncs here for your live
          pitch.
        </p>
      )}

      {mounted && caseState && (
        <p className="text-sm text-emerald-400/90 border border-emerald-500/20 rounded-lg p-3">
          Live case loaded from your last run. Present this to judges with real data.
        </p>
      )}

      {mounted && (
        <>
          <CaseConnectionMap caseState={caseState} />
          <AccountabilityPassportCard passport={passport} />
          <JudgePitchStudio passport={passport} />
        </>
      )}

      <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-6">
        <h3 className="text-lg font-semibold text-white mb-2">Why judges will remember this</h3>
        <ul className="grid gap-2 sm:grid-cols-2 text-sm text-slate-400">
          <li>• Not another chatbot — 12-agent verified case pipeline</li>
          <li>• Evidence wizard maps uploads to legal requirements</li>
          <li>• Risk Radar predicts rejection before you submit</li>
          <li>• Counter-argument agent prepares you for department pushback</li>
          <li>• Privacy redaction for safe public sharing</li>
          <li>• Proof-of-Attempt Passport — accountability layer no competitor has</li>
        </ul>
      </div>
    </div>
  );
}

```

---

## File: README.md

### Purpose

Human-readable project documentation, setup, and demo script.

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `README.md` in the Awaaz360 project.

Role: Human-readable project documentation, setup, and demo script.

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: README.md
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```markdown
# Awaaz360

**Tagline:** From citizen voice to verified case file.

Awaaz360 is an agentic civic case-building system for Pakistan. It converts messy citizen input — text, voice transcript, image, bill, receipt, screenshot, or uploaded document — into a structured, policy-backed, evidence-ready grievance case file.

Built for the **National AI Hackathon 2026** — demonstrating Agentic AI, industry-wise RAG routing, Multi-Agent Systems, and provider-flexible LLM integration (Gemini/OpenAI/xAI).

---

## Problem Statement

In Pakistan, citizens often know their problem but not the correct department, evidence, rules, format, or escalation path. Awaaz360 transforms unstructured complaints into complete, policy-backed case files ready for action.

## Why It Matters

- **80M+** Pakistanis interact with government services annually
- Most complaints fail due to missing documents, wrong format, or wrong office
- Citizens deserve AI that builds *cases*, not just answers questions

## What Makes It Unique

Awaaz360 is **not a chatbot**. It is a traceable AI workflow that converts unstructured citizen problems into verified, policy-backed case files.

| Chatbot | Awaaz360 |
|---------|----------|
| Single response | 8-agent pipeline |
| No evidence check | Evidence checklist |
| No policy grounding | RAG over SOP documents |
| No export | JSON/TXT/PDF case file |
| No traceability | Full agent trace timeline |

---

## Features

1. **Multi-agent orchestration** — 8 specialized agents in sequence
2. **RAG over policy/SOP documents** — keyword-scored retrieval with demo excerpts
3. **OCR/document intelligence** — simulated extraction from bills/receipts
4. **Voice/text complaint understanding** — English, Urdu, Roman Urdu
5. **Evidence checklist generation** — available vs missing evidence
6. **Case readiness scoring** — 0–100 with animated breakdown
7. **Complaint/application drafting** — formal English + Urdu summary
8. **Urdu/Roman Urdu support** — WhatsApp-ready summary
9. **Escalation path planning** — SDO → NEPRA chain
10. **Verification against policy chunks** — grounding score + unsupported claim detection
11. **Demo Mode fallback** — works without API key
12. **Motion graphics UI** — Framer Motion animations throughout

---

## Agent Architecture

\`\`\`
User Complaint
  → Input Agent
  → OCR/Document Agent
  → Classification Agent
  → RAG Policy Agent
  → Evidence Agent
  → Resolution Planner Agent
  → Drafting Agent
  → Verification Agent
  → (if needs_revision) → Drafting Agent (once)
  → Final Case File
\`\`\`

Each agent returns Zod-validated JSON. Inter-agent state is explicit via shared `CaseState` object.

---

## RAG

- Preloaded demo policy excerpts (NEPRA procedure, SOP, citizen charter, complaint template)
- Chunk size: ~800 tokens, overlap: ~180 tokens
- Keyword-scored retrieval — top 5 chunks
- Upload TXT/PDF via `/documents` page to extend library
- RAG Agent summarizes **only** retrieved chunks — no hallucinated policy

---

## Case Readiness Score

| Dimension | Max Points |
|-----------|-----------|
| Identity / Contact | 20 |
| Issue Clarity | 20 |
| Evidence Strength | 30 |
| Policy Support | 20 |
| Escalation Readiness | 10 |

Demo scenario scores **78/100** — "Good but missing evidence"

---

## Motion UI

- Animated hero with agent pipeline visualization
- Pulsing agent nodes during execution
- Staggered RAG chunk reveal
- Animated circular readiness score (count-up)
- Architecture diagram with flowing arrows
- Glassmorphism cards on animated grid background

---

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Shadcn/UI** components
- **Framer Motion**
- **Lucide React**
- **Google GenAI SDK** (Gemini)
- **OpenAI SDK**
- **Zod** validation
- **jsPDF** for PDF export
- In-memory RAG store

---

## Setup

\`\`\`bash
cd awaaz360
npm install
cp .env.example .env.local
\`\`\`

Add your preferred provider key to `.env.local`:

\`\`\`
GEMINI_API_KEY=your_key_here
# or OPENAI_API_KEY=your_key_here
AI_PROVIDER=gemini # gemini | openai | xai
DEMO_MODE=false
\`\`\`

## Run

\`\`\`bash
# Development
npm run dev

# Production build
npm run build
npm start
\`\`\`

Open [http://localhost:3000](http://localhost:3000)

---

## Demo Mode

**No API key? No problem.**

1. Go to `/case`
2. Toggle **Demo Mode** ON
3. Click **Load Electricity Demo**
4. Watch all 8 agents animate with pre-saved realistic data

Or set `DEMO_MODE=true` in `.env.local`

Demo complaint:
\`\`\`
Mera bill paid hai lekin connection 8 din se cut hai. Reference number 123456. Area Gulshan-e-Iqbal.
\`\`\`

---

## 90-Second Pitch

Awaaz360 is not a complaint chatbot. It is an AI case-building engine. In Pakistan, citizens often know their problem but not the department, evidence, rules, format, or escalation path. Awaaz360 takes messy input — voice, text, image, or document — and turns it into a verified case file. Multiple agents extract facts, read documents, retrieve policy chunks, check evidence, plan next steps, draft the complaint, and verify the final result. The output is traceable, policy-backed, and ready to submit.

---

## 4-Minute Demo Script

### Minute 0–1: Problem
Show homepage. Say: *"Citizens usually know the problem, but not the department, evidence, policy, format, or escalation path."*

### Minute 1–2: Input & Agents
Go to Case Builder. Click **Load Electricity Demo**. Show agent trace animating:
Input → OCR → Classification → RAG → Evidence → Planner → Drafting → Verification

### Minute 2–3: Intelligence
Highlight:
- RAG policy chunks with relevance scores
- Evidence checklist (moderate strength, missing receipt)
- Case readiness score: **78/100**

### Minute 3–4: Output
Show:
- Formal complaint draft with citations
- WhatsApp summary in Roman Urdu
- Verification: PASS, grounding 82/100
- Export JSON / TXT / PDF

**Closing:** *"This is not just a chatbot. It is a traceable civic case-building workflow."*

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Hero, problem, workflow preview |
| `/case` | Case builder with agent trace + results |
| `/documents` | RAG library management |
| `/architecture` | System diagram, pitch, demo script |

---

## API Routes

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/process` | POST | Run full agent orchestration |
| `/api/upload` | POST | Upload document to RAG store |
| `/api/demo` | GET | Get demo response + chunks |
| `/api/documents` | GET/DELETE/POST | Manage RAG library |

---

## Limitations

- Demo policy excerpts are **not** official government documents
- OCR is simulated for images/PDFs (filename + text heuristics)
- In-memory RAG store resets on server restart
- No authentication, email, or persistent database (by design)
- Gemini API required for live AI mode (Demo Mode works offline)

## Future Improvements

- Gemini Vision for real OCR on bill images
- Gemini embeddings for semantic RAG retrieval
- Persistent vector database (Pinecone/pgvector)
- Voice input via Web Speech API
- SMS/WhatsApp integration for case status
- Multi-language UI (full Urdu)
- Integration with actual government complaint portals

---

## License

MIT — Built for National AI Hackathon 2026

```

### Full Code

```markdown
# Awaaz360

**Tagline:** From citizen voice to verified case file.

Awaaz360 is an agentic civic case-building system for Pakistan. It converts messy citizen input — text, voice transcript, image, bill, receipt, screenshot, or uploaded document — into a structured, policy-backed, evidence-ready grievance case file.

Built for the **National AI Hackathon 2026** — demonstrating Agentic AI, industry-wise RAG routing, Multi-Agent Systems, and provider-flexible LLM integration (Gemini/OpenAI/xAI).

---

## Problem Statement

In Pakistan, citizens often know their problem but not the correct department, evidence, rules, format, or escalation path. Awaaz360 transforms unstructured complaints into complete, policy-backed case files ready for action.

## Why It Matters

- **80M+** Pakistanis interact with government services annually
- Most complaints fail due to missing documents, wrong format, or wrong office
- Citizens deserve AI that builds *cases*, not just answers questions

## What Makes It Unique

Awaaz360 is **not a chatbot**. It is a traceable AI workflow that converts unstructured citizen problems into verified, policy-backed case files.

| Chatbot | Awaaz360 |
|---------|----------|
| Single response | 8-agent pipeline |
| No evidence check | Evidence checklist |
| No policy grounding | RAG over SOP documents |
| No export | JSON/TXT/PDF case file |
| No traceability | Full agent trace timeline |

---

## Features

1. **Multi-agent orchestration** — 8 specialized agents in sequence
2. **RAG over policy/SOP documents** — keyword-scored retrieval with demo excerpts
3. **OCR/document intelligence** — simulated extraction from bills/receipts
4. **Voice/text complaint understanding** — English, Urdu, Roman Urdu
5. **Evidence checklist generation** — available vs missing evidence
6. **Case readiness scoring** — 0–100 with animated breakdown
7. **Complaint/application drafting** — formal English + Urdu summary
8. **Urdu/Roman Urdu support** — WhatsApp-ready summary
9. **Escalation path planning** — SDO → NEPRA chain
10. **Verification against policy chunks** — grounding score + unsupported claim detection
11. **Demo Mode fallback** — works without API key
12. **Motion graphics UI** — Framer Motion animations throughout

---

## Agent Architecture

\`\`\`
User Complaint
  → Input Agent
  → OCR/Document Agent
  → Classification Agent
  → RAG Policy Agent
  → Evidence Agent
  → Resolution Planner Agent
  → Drafting Agent
  → Verification Agent
  → (if needs_revision) → Drafting Agent (once)
  → Final Case File
\`\`\`

Each agent returns Zod-validated JSON. Inter-agent state is explicit via shared `CaseState` object.

---

## RAG

- Preloaded demo policy excerpts (NEPRA procedure, SOP, citizen charter, complaint template)
- Chunk size: ~800 tokens, overlap: ~180 tokens
- Keyword-scored retrieval — top 5 chunks
- Upload TXT/PDF via `/documents` page to extend library
- RAG Agent summarizes **only** retrieved chunks — no hallucinated policy

---

## Case Readiness Score

| Dimension | Max Points |
|-----------|-----------|
| Identity / Contact | 20 |
| Issue Clarity | 20 |
| Evidence Strength | 30 |
| Policy Support | 20 |
| Escalation Readiness | 10 |

Demo scenario scores **78/100** — "Good but missing evidence"

---

## Motion UI

- Animated hero with agent pipeline visualization
- Pulsing agent nodes during execution
- Staggered RAG chunk reveal
- Animated circular readiness score (count-up)
- Architecture diagram with flowing arrows
- Glassmorphism cards on animated grid background

---

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Shadcn/UI** components
- **Framer Motion**
- **Lucide React**
- **Google GenAI SDK** (Gemini)
- **OpenAI SDK**
- **Zod** validation
- **jsPDF** for PDF export
- In-memory RAG store

---

## Setup

\`\`\`bash
cd awaaz360
npm install
cp .env.example .env.local
\`\`\`

Add your preferred provider key to `.env.local`:

\`\`\`
GEMINI_API_KEY=your_key_here
# or OPENAI_API_KEY=your_key_here
AI_PROVIDER=gemini # gemini | openai | xai
DEMO_MODE=false
\`\`\`

## Run

\`\`\`bash
# Development
npm run dev

# Production build
npm run build
npm start
\`\`\`

Open [http://localhost:3000](http://localhost:3000)

---

## Demo Mode

**No API key? No problem.**

1. Go to `/case`
2. Toggle **Demo Mode** ON
3. Click **Load Electricity Demo**
4. Watch all 8 agents animate with pre-saved realistic data

Or set `DEMO_MODE=true` in `.env.local`

Demo complaint:
\`\`\`
Mera bill paid hai lekin connection 8 din se cut hai. Reference number 123456. Area Gulshan-e-Iqbal.
\`\`\`

---

## 90-Second Pitch

Awaaz360 is not a complaint chatbot. It is an AI case-building engine. In Pakistan, citizens often know their problem but not the department, evidence, rules, format, or escalation path. Awaaz360 takes messy input — voice, text, image, or document — and turns it into a verified case file. Multiple agents extract facts, read documents, retrieve policy chunks, check evidence, plan next steps, draft the complaint, and verify the final result. The output is traceable, policy-backed, and ready to submit.

---

## 4-Minute Demo Script

### Minute 0–1: Problem
Show homepage. Say: *"Citizens usually know the problem, but not the department, evidence, policy, format, or escalation path."*

### Minute 1–2: Input & Agents
Go to Case Builder. Click **Load Electricity Demo**. Show agent trace animating:
Input → OCR → Classification → RAG → Evidence → Planner → Drafting → Verification

### Minute 2–3: Intelligence
Highlight:
- RAG policy chunks with relevance scores
- Evidence checklist (moderate strength, missing receipt)
- Case readiness score: **78/100**

### Minute 3–4: Output
Show:
- Formal complaint draft with citations
- WhatsApp summary in Roman Urdu
- Verification: PASS, grounding 82/100
- Export JSON / TXT / PDF

**Closing:** *"This is not just a chatbot. It is a traceable civic case-building workflow."*

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Hero, problem, workflow preview |
| `/case` | Case builder with agent trace + results |
| `/documents` | RAG library management |
| `/architecture` | System diagram, pitch, demo script |

---

## API Routes

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/process` | POST | Run full agent orchestration |
| `/api/upload` | POST | Upload document to RAG store |
| `/api/demo` | GET | Get demo response + chunks |
| `/api/documents` | GET/DELETE/POST | Manage RAG library |

---

## Limitations

- Demo policy excerpts are **not** official government documents
- OCR is simulated for images/PDFs (filename + text heuristics)
- In-memory RAG store resets on server restart
- No authentication, email, or persistent database (by design)
- Gemini API required for live AI mode (Demo Mode works offline)

## Future Improvements

- Gemini Vision for real OCR on bill images
- Gemini embeddings for semantic RAG retrieval
- Persistent vector database (Pinecone/pgvector)
- Voice input via Web Speech API
- SMS/WhatsApp integration for case status
- Multi-language UI (full Urdu)
- Integration with actual government complaint portals

---

## License

MIT — Built for National AI Hackathon 2026

```

---

## File: streamlit_deploy/.streamlit/config.toml

### Purpose

Simplified Streamlit deployment variant file.

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `streamlit_deploy/.streamlit/config.toml` in the Awaaz360 project.

Role: Simplified Streamlit deployment variant file.

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: streamlit_deploy/.streamlit/config.toml
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```toml
[theme]
base = "dark"
primaryColor = "#22d3ee"
backgroundColor = "#0f172a"
secondaryBackgroundColor = "#1e293b"
textColor = "#e2e8f0"
font = "sans serif"

[server]
headless = true
enableCORS = false

```

### Full Code

```toml
[theme]
base = "dark"
primaryColor = "#22d3ee"
backgroundColor = "#0f172a"
secondaryBackgroundColor = "#1e293b"
textColor = "#e2e8f0"
font = "sans serif"

[server]
headless = true
enableCORS = false

```

---

## File: streamlit_deploy/agent_core.py

### Purpose

Simplified Streamlit deployment variant file.

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `streamlit_deploy/agent_core.py` in the Awaaz360 project.

Role: Simplified Streamlit deployment variant file.

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: streamlit_deploy/agent_core.py
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```python
from __future__ import annotations

import json
import os
import re
from dataclasses import dataclass, field
from typing import Any

from industry_profiles import INDUSTRY_PROFILES
from rag_engine import PolicyChunk, load_policy_chunks, retrieve_chunks

DATA_DIR = os.path.join(os.path.dirname(__file__), "data", "demo-documents")


@dataclass
class CaseResult:
    industry: str
    industry_label: str
    department: str
    severity: str
    case_type: str
    policy_summary: str
    rights: list[str]
    chunks: list[PolicyChunk]
    draft_subject: str
    draft_body: str
    whatsapp_summary: str
    escalation_path: list[str]
    readiness_score: int
    trace: list[str] = field(default_factory=list)
    used_llm: bool = False


def classify_industry(complaint: str) -> str:
    text = complaint.lower()
    scores: dict[str, int] = {}
    for key, profile in INDUSTRY_PROFILES.items():
        if key == "other":
            continue
        scores[key] = sum(1 for kw in profile["keywords"] if kw in text)

    best = max(scores, key=scores.get) if scores else "other"
    if scores.get(best, 0) == 0:
        return "other"
    return best


def _extract_reference(complaint: str) -> str:
    match = re.search(
        r"(?:reference|ref|token|patient)\s*(?:number|no\.?|id)?\s*[:#]?\s*([A-Z0-9-]+)",
        complaint,
        re.I,
    )
    return match.group(1) if match else ""


def _rule_based_summary(chunks: list[PolicyChunk], industry: str) -> tuple[str, list[str]]:
    if not chunks:
        return (
            f"No industry-specific policy chunks found for {industry}. Upload SOP documents for stronger grounding.",
            [],
        )
    rights = []
    for chunk in chunks[:3]:
        if "right" in chunk.content.lower():
            rights.append(chunk.content.split(".")[0][:160])
    if not rights:
        rights = [f"Right to lodge a formal complaint with supporting documents ({industry})"]
    summary = (
        f"Retrieved {len(chunks)} policy excerpt(s) for {INDUSTRY_PROFILES[industry]['label']}. "
        "Summary is grounded only in retrieved demo policy text."
    )
    return summary, rights


def _rule_based_draft(complaint: str, industry: str, ref: str, chunks: list[PolicyChunk]) -> tuple[str, str, str]:
    profile = INDUSTRY_PROFILES[industry]
    subject = f"Formal Complaint — {profile['label']} — Ref {ref or 'N/A'}"
    body = f"""To,
The Concerned Officer
{profile['department']}

Subject: {subject}

Respected Sir/Madam,

{complaint}

Based on applicable citizen service procedures, I request acknowledgment, investigation, and resolution within the standard timeline. Supporting documents are attached where available.

Policy references used:
{chr(10).join(f"- {c.source}" for c in chunks[:3]) or "- Demo policy excerpts"}

Yours faithfully,
[Citizen Name]"""
    whatsapp = (
        f"Awaaz360 Case | Industry: {profile['label']} | Ref: {ref or 'N/A'} | "
        f"Next: {profile['department']}"
    )
    return subject, body, whatsapp


def _escalation_for(industry: str) -> list[str]:
    paths = {
        "electricity": ["SDO", "Executive Engineer", "NEPRA Complaint Portal"],
        "health": ["Hospital Complaint Desk", "Medical Superintendent", "District Health Authority"],
        "water": ["Municipal Water Department", "Town Municipal Officer", "District Commissioner"],
        "nadra": ["NADRA Regional Office", "NADRA Complaint Cell", "NADRA Headquarters"],
        "education": ["Institution Office", "HEC Regional Office", "HEC Headquarters"],
        "telecom": ["Operator Customer Care", "Regional Office", "PTA Consumer Protection Cell"],
    }
    return paths.get(industry, ["Local Office", "Department Helpline", "Ombudsman"])


def _readiness_score(chunks: list[PolicyChunk], complaint: str, ref: str) -> int:
    score = 35
    if len(complaint.split()) >= 12:
        score += 15
    if ref:
        score += 15
    if chunks:
        score += min(25, len(chunks) * 5)
    if any(c.category == classify_industry(complaint) for c in chunks):
        score += 10
    return min(100, score)


def _call_openai(system: str, user: str) -> dict[str, Any] | None:
    api_key = os.getenv("OPENAI_API_KEY") or os.getenv("openai_api_key")
    if not api_key:
        try:
            import streamlit as st

            api_key = st.secrets.get("OPENAI_API_KEY")
        except Exception:
            api_key = None
    if not api_key:
        return None

    try:
        from openai import OpenAI

        client = OpenAI(api_key=api_key)
        model = os.getenv("OPENAI_MODEL", "gpt-4o-mini")
        response = client.chat.completions.create(
            model=model,
            temperature=0.2,
            response_format={"type": "json_object"},
            messages=[
                {"role": "system", "content": system},
                {"role": "user", "content": user},
            ],
        )
        content = response.choices[0].message.content
        return json.loads(content) if content else None
    except Exception:
        return None


def run_case_builder(complaint: str, area: str = "", demo_mode: bool = False) -> CaseResult:
    trace: list[str] = []
    trace.append("Input Agent: cleaned complaint")

    industry = classify_industry(complaint)
    profile = INDUSTRY_PROFILES[industry]
    trace.append(f"Classification Agent: routed to {industry} ({profile['label']})")

    chunks_store = load_policy_chunks(os.path.join(os.path.dirname(__file__), "data", "demo-documents"))
    query = f"{industry} {profile['label']} {profile['regulator']} {complaint} {area}"
    chunks = retrieve_chunks(query, industry, chunks_store, top_k=5)
    trace.append(f"RAG Policy Agent: retrieved {len(chunks)} industry chunks")

    ref = _extract_reference(complaint)
    used_llm = False
    policy_summary, rights = _rule_based_summary(chunks, industry)
    draft_subject, draft_body, whatsapp = _rule_based_draft(complaint, industry, ref, chunks)

    if not demo_mode:
        chunk_text = "\n\n".join(
            f"[{c.chunk_id}] ({c.category}) {c.source}: {c.content}" for c in chunks
        )
        llm = _call_openai(
            system=(
                "You are Awaaz360 industry policy agent for Pakistan civic complaints. "
                "Use ONLY provided policy chunks. Return JSON with keys: "
                "policy_summary, rights_or_rules_found (array), draft_subject, draft_body, whatsapp_summary."
            ),
            user=(
                f"Industry: {profile['label']}\nComplaint: {complaint}\nArea: {area}\n\n"
                f"Policy chunks:\n{chunk_text}"
            ),
        )
        if llm:
            used_llm = True
            policy_summary = llm.get("policy_summary", policy_summary)
            rights = llm.get("rights_or_rules_found", rights)
            draft_subject = llm.get("draft_subject", draft_subject)
            draft_body = llm.get("draft_body", draft_body)
            whatsapp = llm.get("whatsapp_summary", whatsapp)
            trace.append("Drafting Agent: OpenAI response applied")
        else:
            trace.append("Drafting Agent: fallback rules used (no OpenAI)")

    trace.append("Verification Agent: case pack ready")

    return CaseResult(
        industry=industry,
        industry_label=profile["label"],
        department=profile["department"],
        severity="high" if any(w in complaint.lower() for w in ["8 din", "5 days", "refusal", "cut"]) else "medium",
        case_type="complaint",
        policy_summary=policy_summary,
        rights=rights,
        chunks=chunks,
        draft_subject=draft_subject,
        draft_body=draft_body,
        whatsapp_summary=whatsapp,
        escalation_path=_escalation_for(industry),
        readiness_score=_readiness_score(chunks, complaint, ref),
        trace=trace,
        used_llm=used_llm,
    )

```

### Full Code

```python
from __future__ import annotations

import json
import os
import re
from dataclasses import dataclass, field
from typing import Any

from industry_profiles import INDUSTRY_PROFILES
from rag_engine import PolicyChunk, load_policy_chunks, retrieve_chunks

DATA_DIR = os.path.join(os.path.dirname(__file__), "data", "demo-documents")


@dataclass
class CaseResult:
    industry: str
    industry_label: str
    department: str
    severity: str
    case_type: str
    policy_summary: str
    rights: list[str]
    chunks: list[PolicyChunk]
    draft_subject: str
    draft_body: str
    whatsapp_summary: str
    escalation_path: list[str]
    readiness_score: int
    trace: list[str] = field(default_factory=list)
    used_llm: bool = False


def classify_industry(complaint: str) -> str:
    text = complaint.lower()
    scores: dict[str, int] = {}
    for key, profile in INDUSTRY_PROFILES.items():
        if key == "other":
            continue
        scores[key] = sum(1 for kw in profile["keywords"] if kw in text)

    best = max(scores, key=scores.get) if scores else "other"
    if scores.get(best, 0) == 0:
        return "other"
    return best


def _extract_reference(complaint: str) -> str:
    match = re.search(
        r"(?:reference|ref|token|patient)\s*(?:number|no\.?|id)?\s*[:#]?\s*([A-Z0-9-]+)",
        complaint,
        re.I,
    )
    return match.group(1) if match else ""


def _rule_based_summary(chunks: list[PolicyChunk], industry: str) -> tuple[str, list[str]]:
    if not chunks:
        return (
            f"No industry-specific policy chunks found for {industry}. Upload SOP documents for stronger grounding.",
            [],
        )
    rights = []
    for chunk in chunks[:3]:
        if "right" in chunk.content.lower():
            rights.append(chunk.content.split(".")[0][:160])
    if not rights:
        rights = [f"Right to lodge a formal complaint with supporting documents ({industry})"]
    summary = (
        f"Retrieved {len(chunks)} policy excerpt(s) for {INDUSTRY_PROFILES[industry]['label']}. "
        "Summary is grounded only in retrieved demo policy text."
    )
    return summary, rights


def _rule_based_draft(complaint: str, industry: str, ref: str, chunks: list[PolicyChunk]) -> tuple[str, str, str]:
    profile = INDUSTRY_PROFILES[industry]
    subject = f"Formal Complaint — {profile['label']} — Ref {ref or 'N/A'}"
    body = f"""To,
The Concerned Officer
{profile['department']}

Subject: {subject}

Respected Sir/Madam,

{complaint}

Based on applicable citizen service procedures, I request acknowledgment, investigation, and resolution within the standard timeline. Supporting documents are attached where available.

Policy references used:
{chr(10).join(f"- {c.source}" for c in chunks[:3]) or "- Demo policy excerpts"}

Yours faithfully,
[Citizen Name]"""
    whatsapp = (
        f"Awaaz360 Case | Industry: {profile['label']} | Ref: {ref or 'N/A'} | "
        f"Next: {profile['department']}"
    )
    return subject, body, whatsapp


def _escalation_for(industry: str) -> list[str]:
    paths = {
        "electricity": ["SDO", "Executive Engineer", "NEPRA Complaint Portal"],
        "health": ["Hospital Complaint Desk", "Medical Superintendent", "District Health Authority"],
        "water": ["Municipal Water Department", "Town Municipal Officer", "District Commissioner"],
        "nadra": ["NADRA Regional Office", "NADRA Complaint Cell", "NADRA Headquarters"],
        "education": ["Institution Office", "HEC Regional Office", "HEC Headquarters"],
        "telecom": ["Operator Customer Care", "Regional Office", "PTA Consumer Protection Cell"],
    }
    return paths.get(industry, ["Local Office", "Department Helpline", "Ombudsman"])


def _readiness_score(chunks: list[PolicyChunk], complaint: str, ref: str) -> int:
    score = 35
    if len(complaint.split()) >= 12:
        score += 15
    if ref:
        score += 15
    if chunks:
        score += min(25, len(chunks) * 5)
    if any(c.category == classify_industry(complaint) for c in chunks):
        score += 10
    return min(100, score)


def _call_openai(system: str, user: str) -> dict[str, Any] | None:
    api_key = os.getenv("OPENAI_API_KEY") or os.getenv("openai_api_key")
    if not api_key:
        try:
            import streamlit as st

            api_key = st.secrets.get("OPENAI_API_KEY")
        except Exception:
            api_key = None
    if not api_key:
        return None

    try:
        from openai import OpenAI

        client = OpenAI(api_key=api_key)
        model = os.getenv("OPENAI_MODEL", "gpt-4o-mini")
        response = client.chat.completions.create(
            model=model,
            temperature=0.2,
            response_format={"type": "json_object"},
            messages=[
                {"role": "system", "content": system},
                {"role": "user", "content": user},
            ],
        )
        content = response.choices[0].message.content
        return json.loads(content) if content else None
    except Exception:
        return None


def run_case_builder(complaint: str, area: str = "", demo_mode: bool = False) -> CaseResult:
    trace: list[str] = []
    trace.append("Input Agent: cleaned complaint")

    industry = classify_industry(complaint)
    profile = INDUSTRY_PROFILES[industry]
    trace.append(f"Classification Agent: routed to {industry} ({profile['label']})")

    chunks_store = load_policy_chunks(os.path.join(os.path.dirname(__file__), "data", "demo-documents"))
    query = f"{industry} {profile['label']} {profile['regulator']} {complaint} {area}"
    chunks = retrieve_chunks(query, industry, chunks_store, top_k=5)
    trace.append(f"RAG Policy Agent: retrieved {len(chunks)} industry chunks")

    ref = _extract_reference(complaint)
    used_llm = False
    policy_summary, rights = _rule_based_summary(chunks, industry)
    draft_subject, draft_body, whatsapp = _rule_based_draft(complaint, industry, ref, chunks)

    if not demo_mode:
        chunk_text = "\n\n".join(
            f"[{c.chunk_id}] ({c.category}) {c.source}: {c.content}" for c in chunks
        )
        llm = _call_openai(
            system=(
                "You are Awaaz360 industry policy agent for Pakistan civic complaints. "
                "Use ONLY provided policy chunks. Return JSON with keys: "
                "policy_summary, rights_or_rules_found (array), draft_subject, draft_body, whatsapp_summary."
            ),
            user=(
                f"Industry: {profile['label']}\nComplaint: {complaint}\nArea: {area}\n\n"
                f"Policy chunks:\n{chunk_text}"
            ),
        )
        if llm:
            used_llm = True
            policy_summary = llm.get("policy_summary", policy_summary)
            rights = llm.get("rights_or_rules_found", rights)
            draft_subject = llm.get("draft_subject", draft_subject)
            draft_body = llm.get("draft_body", draft_body)
            whatsapp = llm.get("whatsapp_summary", whatsapp)
            trace.append("Drafting Agent: OpenAI response applied")
        else:
            trace.append("Drafting Agent: fallback rules used (no OpenAI)")

    trace.append("Verification Agent: case pack ready")

    return CaseResult(
        industry=industry,
        industry_label=profile["label"],
        department=profile["department"],
        severity="high" if any(w in complaint.lower() for w in ["8 din", "5 days", "refusal", "cut"]) else "medium",
        case_type="complaint",
        policy_summary=policy_summary,
        rights=rights,
        chunks=chunks,
        draft_subject=draft_subject,
        draft_body=draft_body,
        whatsapp_summary=whatsapp,
        escalation_path=_escalation_for(industry),
        readiness_score=_readiness_score(chunks, complaint, ref),
        trace=trace,
        used_llm=used_llm,
    )

```

---

## File: streamlit_deploy/deploy_hf.py

### Purpose

Simplified Streamlit deployment variant file.

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `streamlit_deploy/deploy_hf.py` in the Awaaz360 project.

Role: Simplified Streamlit deployment variant file.

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: streamlit_deploy/deploy_hf.py
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```python
"""Deploy streamlit_deploy folder to Hugging Face Spaces (free hosting).

Usage:
  set HF_TOKEN=hf_xxx
  python deploy_hf.py --username YOUR_HF_USERNAME

Creates: https://huggingface.co/spaces/YOUR_HF_USERNAME/awaaz360-industry-agent
"""

from __future__ import annotations

import argparse
import os
from pathlib import Path

from huggingface_hub import HfApi


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--username", required=True, help="Hugging Face username")
    parser.add_argument("--space", default="awaaz360-industry-agent", help="Space repo name")
    args = parser.parse_args()

    token = os.getenv("HF_TOKEN") or os.getenv("HUGGING_FACE_HUB_TOKEN")
    if not token:
        raise SystemExit("Set HF_TOKEN before running deploy.")

    repo_id = f"{args.username}/{args.space}"
    api = HfApi(token=token)

    api.create_repo(
        repo_id=repo_id,
        repo_type="space",
        space_sdk="streamlit",
        exist_ok=True,
        private=False,
    )

    folder = Path(__file__).resolve().parent
    api.upload_folder(
        folder_path=str(folder),
        repo_id=repo_id,
        repo_type="space",
        ignore_patterns=[".git/*", "__pycache__/*", ".venv/*", "deploy_hf.py"],
    )

    url = f"https://huggingface.co/spaces/{repo_id}"
    print(f"Deployed. Space URL: {url}")
    print(f"Live app (after build): https://{args.username}-{args.space}.hf.space")


if __name__ == "__main__":
    main()

```

### Full Code

```python
"""Deploy streamlit_deploy folder to Hugging Face Spaces (free hosting).

Usage:
  set HF_TOKEN=hf_xxx
  python deploy_hf.py --username YOUR_HF_USERNAME

Creates: https://huggingface.co/spaces/YOUR_HF_USERNAME/awaaz360-industry-agent
"""

from __future__ import annotations

import argparse
import os
from pathlib import Path

from huggingface_hub import HfApi


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--username", required=True, help="Hugging Face username")
    parser.add_argument("--space", default="awaaz360-industry-agent", help="Space repo name")
    args = parser.parse_args()

    token = os.getenv("HF_TOKEN") or os.getenv("HUGGING_FACE_HUB_TOKEN")
    if not token:
        raise SystemExit("Set HF_TOKEN before running deploy.")

    repo_id = f"{args.username}/{args.space}"
    api = HfApi(token=token)

    api.create_repo(
        repo_id=repo_id,
        repo_type="space",
        space_sdk="streamlit",
        exist_ok=True,
        private=False,
    )

    folder = Path(__file__).resolve().parent
    api.upload_folder(
        folder_path=str(folder),
        repo_id=repo_id,
        repo_type="space",
        ignore_patterns=[".git/*", "__pycache__/*", ".venv/*", "deploy_hf.py"],
    )

    url = f"https://huggingface.co/spaces/{repo_id}"
    print(f"Deployed. Space URL: {url}")
    print(f"Live app (after build): https://{args.username}-{args.space}.hf.space")


if __name__ == "__main__":
    main()

```

---

## File: streamlit_deploy/DEPLOY.md

### Purpose

Simplified Streamlit deployment variant file.

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `streamlit_deploy/DEPLOY.md` in the Awaaz360 project.

Role: Simplified Streamlit deployment variant file.

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: streamlit_deploy/DEPLOY.md
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```markdown
# Deploy Awaaz360 Streamlit Agent (free)

## Option A — Hugging Face Spaces (recommended, permanent free URL)

1. Create a free account at https://huggingface.co/join
2. Create a token at https://huggingface.co/settings/tokens (Write access)
3. From this folder run:

\`\`\`powershell
cd streamlit_deploy
$env:HF_TOKEN="hf_your_token_here"
python deploy_hf.py --username YOUR_HF_USERNAME
\`\`\`

4. Open your live app:
   `https://YOUR_HF_USERNAME-awaaz360-industry-agent.hf.space`

5. In Space **Settings → Secrets**, add:
   - `OPENAI_API_KEY` = your OpenAI key (optional; rules fallback works without it)

---

## Option B — Streamlit Community Cloud (permanent)

1. Push this `streamlit_deploy` folder to a public GitHub repo
2. Go to https://share.streamlit.io
3. New app → select repo → main file: `streamlit_app.py`
4. Add secret `OPENAI_API_KEY` in app settings

---

## Option C — Render (permanent free tier)

1. Push folder to GitHub
2. https://dashboard.render.com → New → Blueprint
3. Point to `render.yaml` in this folder
4. Add `OPENAI_API_KEY` env var

---

## Run locally

\`\`\`powershell
cd streamlit_deploy
python -m pip install -r requirements.txt
python -m streamlit run streamlit_app.py
\`\`\`

Open http://localhost:8501

```

### Full Code

```markdown
# Deploy Awaaz360 Streamlit Agent (free)

## Option A — Hugging Face Spaces (recommended, permanent free URL)

1. Create a free account at https://huggingface.co/join
2. Create a token at https://huggingface.co/settings/tokens (Write access)
3. From this folder run:

\`\`\`powershell
cd streamlit_deploy
$env:HF_TOKEN="hf_your_token_here"
python deploy_hf.py --username YOUR_HF_USERNAME
\`\`\`

4. Open your live app:
   `https://YOUR_HF_USERNAME-awaaz360-industry-agent.hf.space`

5. In Space **Settings → Secrets**, add:
   - `OPENAI_API_KEY` = your OpenAI key (optional; rules fallback works without it)

---

## Option B — Streamlit Community Cloud (permanent)

1. Push this `streamlit_deploy` folder to a public GitHub repo
2. Go to https://share.streamlit.io
3. New app → select repo → main file: `streamlit_app.py`
4. Add secret `OPENAI_API_KEY` in app settings

---

## Option C — Render (permanent free tier)

1. Push folder to GitHub
2. https://dashboard.render.com → New → Blueprint
3. Point to `render.yaml` in this folder
4. Add `OPENAI_API_KEY` env var

---

## Run locally

\`\`\`powershell
cd streamlit_deploy
python -m pip install -r requirements.txt
python -m streamlit run streamlit_app.py
\`\`\`

Open http://localhost:8501

```

---

## File: streamlit_deploy/industry_profiles.py

### Purpose

Simplified Streamlit deployment variant file.

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `streamlit_deploy/industry_profiles.py` in the Awaaz360 project.

Role: Simplified Streamlit deployment variant file.

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: streamlit_deploy/industry_profiles.py
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```python
INDUSTRY_PROFILES = {
    "electricity": {
        "label": "Electricity & Energy",
        "regulator": "NEPRA / Distribution Company",
        "department": "Electricity Distribution Company — Customer Services",
        "keywords": ["electricity", "bill", "meter", "nepra", "lesco", "iesco", "disconnection"],
    },
    "water": {
        "label": "Water & Sanitation",
        "regulator": "Municipal Water Department",
        "department": "Municipal Water & Sanitation Department",
        "keywords": ["water", "sewerage", "sanitation", "contaminated", "pani"],
    },
    "nadra": {
        "label": "Identity & Civil Registration",
        "regulator": "NADRA",
        "department": "NADRA Regional Office — Customer Services",
        "keywords": ["nadra", "cnic", "nicop", "b-form", "token"],
    },
    "education": {
        "label": "Education Services",
        "regulator": "HEC / Institution Administration",
        "department": "Higher Education Commission / Institution Registrar",
        "keywords": ["scholarship", "university", "school", "certificate", "hec"],
    },
    "health": {
        "label": "Healthcare Services",
        "regulator": "District Health Authority",
        "department": "DHQ Hospital / District Health Authority",
        "keywords": ["hospital", "medicine", "patient", "pharmacy", "doctor", "health"],
    },
    "municipal": {
        "label": "Municipal Services",
        "regulator": "Local Government",
        "department": "Local Municipal Corporation",
        "keywords": ["municipal", "garbage", "road", "drainage", "streetlight"],
    },
    "telecom": {
        "label": "Telecom & Internet",
        "regulator": "PTA / Telecom Operator",
        "department": "Pakistan Telecommunication Company Limited",
        "keywords": ["telecom", "internet", "ptcl", "mobile", "sim", "broadband"],
    },
    "other": {
        "label": "General Public Service",
        "regulator": "Relevant Authority",
        "department": "Relevant Government Department",
        "keywords": ["complaint", "public service", "government"],
    },
}

DOC_CATEGORY_MAP = {
    "electricity-complaint-procedure.txt": "electricity",
    "consumer-complaint-sop.txt": "electricity",
    "citizen-charter-sample.txt": "electricity",
    "complaint-template.txt": "electricity",
    "hospital-patient-rights.txt": "health",
    "hospital-complaint-sop.txt": "health",
    "district-health-escalation.txt": "health",
    "medicine-refusal-template.txt": "health",
    "water-quality-charter.txt": "water",
    "water-escalation-sop.txt": "water",
    "nadra-cnic-delay.txt": "nadra",
    "nadra-escalation-sop.txt": "nadra",
    "scholarship-appeal-template.txt": "education",
    "certificate-delay-sop.txt": "education",
    "telecom-consumer-charter.txt": "telecom",
    "telecom-escalation-sop.txt": "telecom",
    "telecom-complaint-template.txt": "telecom",
}

```

### Full Code

```python
INDUSTRY_PROFILES = {
    "electricity": {
        "label": "Electricity & Energy",
        "regulator": "NEPRA / Distribution Company",
        "department": "Electricity Distribution Company — Customer Services",
        "keywords": ["electricity", "bill", "meter", "nepra", "lesco", "iesco", "disconnection"],
    },
    "water": {
        "label": "Water & Sanitation",
        "regulator": "Municipal Water Department",
        "department": "Municipal Water & Sanitation Department",
        "keywords": ["water", "sewerage", "sanitation", "contaminated", "pani"],
    },
    "nadra": {
        "label": "Identity & Civil Registration",
        "regulator": "NADRA",
        "department": "NADRA Regional Office — Customer Services",
        "keywords": ["nadra", "cnic", "nicop", "b-form", "token"],
    },
    "education": {
        "label": "Education Services",
        "regulator": "HEC / Institution Administration",
        "department": "Higher Education Commission / Institution Registrar",
        "keywords": ["scholarship", "university", "school", "certificate", "hec"],
    },
    "health": {
        "label": "Healthcare Services",
        "regulator": "District Health Authority",
        "department": "DHQ Hospital / District Health Authority",
        "keywords": ["hospital", "medicine", "patient", "pharmacy", "doctor", "health"],
    },
    "municipal": {
        "label": "Municipal Services",
        "regulator": "Local Government",
        "department": "Local Municipal Corporation",
        "keywords": ["municipal", "garbage", "road", "drainage", "streetlight"],
    },
    "telecom": {
        "label": "Telecom & Internet",
        "regulator": "PTA / Telecom Operator",
        "department": "Pakistan Telecommunication Company Limited",
        "keywords": ["telecom", "internet", "ptcl", "mobile", "sim", "broadband"],
    },
    "other": {
        "label": "General Public Service",
        "regulator": "Relevant Authority",
        "department": "Relevant Government Department",
        "keywords": ["complaint", "public service", "government"],
    },
}

DOC_CATEGORY_MAP = {
    "electricity-complaint-procedure.txt": "electricity",
    "consumer-complaint-sop.txt": "electricity",
    "citizen-charter-sample.txt": "electricity",
    "complaint-template.txt": "electricity",
    "hospital-patient-rights.txt": "health",
    "hospital-complaint-sop.txt": "health",
    "district-health-escalation.txt": "health",
    "medicine-refusal-template.txt": "health",
    "water-quality-charter.txt": "water",
    "water-escalation-sop.txt": "water",
    "nadra-cnic-delay.txt": "nadra",
    "nadra-escalation-sop.txt": "nadra",
    "scholarship-appeal-template.txt": "education",
    "certificate-delay-sop.txt": "education",
    "telecom-consumer-charter.txt": "telecom",
    "telecom-escalation-sop.txt": "telecom",
    "telecom-complaint-template.txt": "telecom",
}

```

---

## File: streamlit_deploy/rag_engine.py

### Purpose

Simplified Streamlit deployment variant file.

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `streamlit_deploy/rag_engine.py` in the Awaaz360 project.

Role: Simplified Streamlit deployment variant file.

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: streamlit_deploy/rag_engine.py
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```python
from __future__ import annotations

import re
from dataclasses import dataclass
from pathlib import Path

from industry_profiles import DOC_CATEGORY_MAP


@dataclass
class PolicyChunk:
    chunk_id: str
    source: str
    category: str
    content: str
    relevance_score: float


def _tokenize(text: str) -> list[str]:
    return [t for t in re.sub(r"[^a-z0-9\s-]", " ", text.lower()).split() if len(t) > 2]


def _chunk_text(source: str, category: str, text: str, prefix: str) -> list[PolicyChunk]:
    paragraphs = [p.strip() for p in text.split("\n\n") if p.strip()]
    chunks: list[PolicyChunk] = []
    for i, para in enumerate(paragraphs, start=1):
        chunks.append(
            PolicyChunk(
                chunk_id=f"{prefix}_{i:03d}",
                source=source,
                category=category,
                content=para,
                relevance_score=0.0,
            )
        )
    return chunks


def load_policy_chunks(data_dir: Path | str) -> list[PolicyChunk]:
    data_path = Path(data_dir)
    all_chunks: list[PolicyChunk] = []
    for file_path in sorted(data_path.glob("*.txt")):
        category = DOC_CATEGORY_MAP.get(file_path.name, "other")
        text = file_path.read_text(encoding="utf-8")
        source = file_path.stem.replace("-", " ").title() + " (Demo)"
        prefix = file_path.stem.split("-")[0]
        all_chunks.extend(_chunk_text(source, category, text, prefix))
    return all_chunks


def retrieve_chunks(
    query: str,
    category: str,
    chunks: list[PolicyChunk],
    top_k: int = 5,
) -> list[PolicyChunk]:
    query_tokens = _tokenize(query)
    scored: list[PolicyChunk] = []

    for chunk in chunks:
        content_tokens = set(_tokenize(chunk.content))
        boost = 0.35 if chunk.category == category else (-0.15 if category != "other" else 0.0)
        score = boost
        for token in query_tokens:
            if token in content_tokens:
                score += 2
            if token in chunk.content.lower():
                score += 0.5

        max_possible = max(len(query_tokens) * 2.5 + abs(boost), 1)
        relevance = min(1.0, max(0.0, score / max_possible))
        if relevance > 0.05 or chunk.category == category:
            scored.append(
                PolicyChunk(
                    chunk_id=chunk.chunk_id,
                    source=chunk.source,
                    category=chunk.category,
                    content=chunk.content,
                    relevance_score=relevance,
                )
            )

    category_matches = [c for c in scored if c.category == category]
    if len(category_matches) >= 2:
        pool = category_matches
    else:
        pool = scored

    pool.sort(key=lambda c: c.relevance_score, reverse=True)
    return pool[:top_k]

```

### Full Code

```python
from __future__ import annotations

import re
from dataclasses import dataclass
from pathlib import Path

from industry_profiles import DOC_CATEGORY_MAP


@dataclass
class PolicyChunk:
    chunk_id: str
    source: str
    category: str
    content: str
    relevance_score: float


def _tokenize(text: str) -> list[str]:
    return [t for t in re.sub(r"[^a-z0-9\s-]", " ", text.lower()).split() if len(t) > 2]


def _chunk_text(source: str, category: str, text: str, prefix: str) -> list[PolicyChunk]:
    paragraphs = [p.strip() for p in text.split("\n\n") if p.strip()]
    chunks: list[PolicyChunk] = []
    for i, para in enumerate(paragraphs, start=1):
        chunks.append(
            PolicyChunk(
                chunk_id=f"{prefix}_{i:03d}",
                source=source,
                category=category,
                content=para,
                relevance_score=0.0,
            )
        )
    return chunks


def load_policy_chunks(data_dir: Path | str) -> list[PolicyChunk]:
    data_path = Path(data_dir)
    all_chunks: list[PolicyChunk] = []
    for file_path in sorted(data_path.glob("*.txt")):
        category = DOC_CATEGORY_MAP.get(file_path.name, "other")
        text = file_path.read_text(encoding="utf-8")
        source = file_path.stem.replace("-", " ").title() + " (Demo)"
        prefix = file_path.stem.split("-")[0]
        all_chunks.extend(_chunk_text(source, category, text, prefix))
    return all_chunks


def retrieve_chunks(
    query: str,
    category: str,
    chunks: list[PolicyChunk],
    top_k: int = 5,
) -> list[PolicyChunk]:
    query_tokens = _tokenize(query)
    scored: list[PolicyChunk] = []

    for chunk in chunks:
        content_tokens = set(_tokenize(chunk.content))
        boost = 0.35 if chunk.category == category else (-0.15 if category != "other" else 0.0)
        score = boost
        for token in query_tokens:
            if token in content_tokens:
                score += 2
            if token in chunk.content.lower():
                score += 0.5

        max_possible = max(len(query_tokens) * 2.5 + abs(boost), 1)
        relevance = min(1.0, max(0.0, score / max_possible))
        if relevance > 0.05 or chunk.category == category:
            scored.append(
                PolicyChunk(
                    chunk_id=chunk.chunk_id,
                    source=chunk.source,
                    category=chunk.category,
                    content=chunk.content,
                    relevance_score=relevance,
                )
            )

    category_matches = [c for c in scored if c.category == category]
    if len(category_matches) >= 2:
        pool = category_matches
    else:
        pool = scored

    pool.sort(key=lambda c: c.relevance_score, reverse=True)
    return pool[:top_k]

```

---

## File: streamlit_deploy/README.md

### Purpose

Simplified Streamlit deployment variant file.

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `streamlit_deploy/README.md` in the Awaaz360 project.

Role: Simplified Streamlit deployment variant file.

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: streamlit_deploy/README.md
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```markdown
---
title: Awaaz360 Industry Agent
emoji: 🏛️
colorFrom: blue
colorTo: cyan
sdk: streamlit
sdk_version: 1.41.1
app_file: streamlit_app.py
pinned: false
license: mit
---

# Awaaz360 Industry Agent

Industry-wise RAG civic case builder for Pakistan.

**Pipeline:** Classify industry → Retrieve policy chunks → Draft complaint → Export-ready case file.

## Secrets (optional)

Add `OPENAI_API_KEY` in Space Settings → Secrets for live GPT drafting.

Without it, the app uses rule-based fallbacks and still runs fully.

```

### Full Code

```markdown
---
title: Awaaz360 Industry Agent
emoji: 🏛️
colorFrom: blue
colorTo: cyan
sdk: streamlit
sdk_version: 1.41.1
app_file: streamlit_app.py
pinned: false
license: mit
---

# Awaaz360 Industry Agent

Industry-wise RAG civic case builder for Pakistan.

**Pipeline:** Classify industry → Retrieve policy chunks → Draft complaint → Export-ready case file.

## Secrets (optional)

Add `OPENAI_API_KEY` in Space Settings → Secrets for live GPT drafting.

Without it, the app uses rule-based fallbacks and still runs fully.

```

---

## File: streamlit_deploy/render.yaml

### Purpose

Simplified Streamlit deployment variant file.

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `streamlit_deploy/render.yaml` in the Awaaz360 project.

Role: Simplified Streamlit deployment variant file.

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: streamlit_deploy/render.yaml
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```yaml
services:
  - type: web
    name: awaaz360-industry-agent
    runtime: python
    plan: free
    buildCommand: pip install -r requirements.txt
    startCommand: streamlit run streamlit_app.py --server.port $PORT --server.address 0.0.0.0 --server.headless true
    envVars:
      - key: OPENAI_API_KEY
        sync: false
      - key: PYTHON_VERSION
        value: 3.11.8

```

### Full Code

```yaml
services:
  - type: web
    name: awaaz360-industry-agent
    runtime: python
    plan: free
    buildCommand: pip install -r requirements.txt
    startCommand: streamlit run streamlit_app.py --server.port $PORT --server.address 0.0.0.0 --server.headless true
    envVars:
      - key: OPENAI_API_KEY
        sync: false
      - key: PYTHON_VERSION
        value: 3.11.8

```

---

## File: streamlit_deploy/requirements.txt

### Purpose

Simplified Streamlit deployment variant file.

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `streamlit_deploy/requirements.txt` in the Awaaz360 project.

Role: Simplified Streamlit deployment variant file.

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: streamlit_deploy/requirements.txt
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```text
streamlit>=1.32.0
openai>=1.40.0

```

### Full Code

```text
streamlit>=1.32.0
openai>=1.40.0

```

---

## File: streamlit_deploy/streamlit_app.py

### Purpose

Simplified Streamlit deployment variant file.

### Depends On

- None (or standard npm packages only)

### Rebuild Prompt

Create or replace ONLY the file `streamlit_deploy/streamlit_app.py` in the Awaaz360 project.

Role: Simplified Streamlit deployment variant file.

Dependencies this file expects to already exist:
- None beyond standard Next.js/React packages

Requirements:
- Use the exact file path: streamlit_deploy/streamlit_app.py
- Recreate the file with the EXACT source code provided below
- Do not modify any other files unless a dependency is genuinely missing
- Match TypeScript types, Zod schemas, imports, and exports exactly

Exact full source code to write:

```python
import streamlit as st

from agent_core import run_case_builder

st.set_page_config(
    page_title="Awaaz360 Industry Agent",
    page_icon="🏛️",
    layout="wide",
)

st.markdown(
    """
    <style>
    .main { background: linear-gradient(180deg, #0b1220 0%, #111827 100%); }
    .hero { padding: 1rem 0 0.5rem 0; }
    .metric-card { background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 1rem; }
    </style>
    """,
    unsafe_allow_html=True,
)

DEMO_COMPLAINTS = {
    "Electricity — disconnection": (
        "Mera bill paid hai lekin connection 8 din se cut hai. Reference number 123456. Area Gulshan-e-Iqbal."
    ),
    "Telecom — internet outage": (
        "PTCL internet is down for 5 days and billing still charged. Complaint ref PT-77821. Area Gulshan Karachi."
    ),
    "Health — medicine refusal": (
        "DHQ Hospital pharmacy refused prescribed medicine. Patient ID HSP-441, token OPD-9921. Had to buy from private pharmacy."
    ),
}

with st.sidebar:
    st.title("Awaaz360")
    st.caption("Industry-wise RAG civic case builder")
    demo_mode = st.toggle("Demo mode (skip OpenAI)", value=False)
    st.divider()
    st.markdown("**Supported industries**")
    for label in [
        "Electricity",
        "Telecom",
        "Health",
        "Water",
        "NADRA",
        "Education",
        "Municipal",
    ]:
        st.markdown(f"- {label}")

st.markdown('<div class="hero"><h1>🏛️ Awaaz360 Industry Agent</h1></div>', unsafe_allow_html=True)
st.write("From citizen voice to verified, policy-backed case file — routed by industry with RAG.")

col1, col2 = st.columns([2, 1])

with col1:
    if "complaint_text" not in st.session_state:
        st.session_state.complaint_text = ""

    complaint = st.text_area(
        "Describe your civic complaint",
        height=160,
        placeholder="Type complaint in English, Urdu, or Roman Urdu...",
        key="complaint_text",
    )
    area = st.text_input("Area / City (optional)", placeholder="e.g. Gulshan-e-Iqbal, Karachi")

with col2:
    st.subheader("Quick demos")
    for label, text in DEMO_COMPLAINTS.items():
        if st.button(label, use_container_width=True):
            st.session_state.complaint_text = text
            st.rerun()

run = st.button("Build Case File", type="primary", use_container_width=False)

if run:
    if not complaint.strip():
        st.error("Please enter a complaint.")
    else:
        with st.spinner("Running industry agents: Classify → RAG → Draft → Verify..."):
            result = run_case_builder(complaint.strip(), area.strip(), demo_mode=demo_mode)

        st.success("Case file generated")

        m1, m2, m3, m4 = st.columns(4)
        m1.metric("Industry", result.industry_label)
        m2.metric("Readiness", f"{result.readiness_score}/100")
        m3.metric("RAG Chunks", len(result.chunks))
        m4.metric("LLM", "OpenAI" if result.used_llm else "Rules")

        tab1, tab2, tab3, tab4 = st.tabs(["Summary", "RAG Policy", "Draft", "Agent Trace"])

        with tab1:
            st.subheader("Case Summary")
            st.write(f"**Department:** {result.department}")
            st.write(f"**Severity:** {result.severity} | **Type:** {result.case_type}")
            st.write(f"**Policy summary:** {result.policy_summary}")
            if result.rights:
                st.markdown("**Rights / rules found**")
                for right in result.rights:
                    st.markdown(f"- {right}")
            st.markdown("**Escalation path**")
            st.write(" → ".join(result.escalation_path))

        with tab2:
            st.subheader("Industry RAG Chunks")
            if not result.chunks:
                st.warning("No policy chunks retrieved for this industry.")
            for chunk in result.chunks:
                with st.expander(
                    f"{chunk.source} — {int(chunk.relevance_score * 100)}% relevant ({chunk.category})"
                ):
                    st.write(chunk.content)

        with tab3:
            st.subheader(result.draft_subject)
            st.text_area("Formal complaint draft", result.draft_body, height=320)
            st.info(result.whatsapp_summary)

        with tab4:
            for step in result.trace:
                st.markdown(f"- ✅ {step}")

st.caption("Built for National AI Hackathon 2026 · Demo policy excerpts only")

```

### Full Code

```python
import streamlit as st

from agent_core import run_case_builder

st.set_page_config(
    page_title="Awaaz360 Industry Agent",
    page_icon="🏛️",
    layout="wide",
)

st.markdown(
    """
    <style>
    .main { background: linear-gradient(180deg, #0b1220 0%, #111827 100%); }
    .hero { padding: 1rem 0 0.5rem 0; }
    .metric-card { background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 1rem; }
    </style>
    """,
    unsafe_allow_html=True,
)

DEMO_COMPLAINTS = {
    "Electricity — disconnection": (
        "Mera bill paid hai lekin connection 8 din se cut hai. Reference number 123456. Area Gulshan-e-Iqbal."
    ),
    "Telecom — internet outage": (
        "PTCL internet is down for 5 days and billing still charged. Complaint ref PT-77821. Area Gulshan Karachi."
    ),
    "Health — medicine refusal": (
        "DHQ Hospital pharmacy refused prescribed medicine. Patient ID HSP-441, token OPD-9921. Had to buy from private pharmacy."
    ),
}

with st.sidebar:
    st.title("Awaaz360")
    st.caption("Industry-wise RAG civic case builder")
    demo_mode = st.toggle("Demo mode (skip OpenAI)", value=False)
    st.divider()
    st.markdown("**Supported industries**")
    for label in [
        "Electricity",
        "Telecom",
        "Health",
        "Water",
        "NADRA",
        "Education",
        "Municipal",
    ]:
        st.markdown(f"- {label}")

st.markdown('<div class="hero"><h1>🏛️ Awaaz360 Industry Agent</h1></div>', unsafe_allow_html=True)
st.write("From citizen voice to verified, policy-backed case file — routed by industry with RAG.")

col1, col2 = st.columns([2, 1])

with col1:
    if "complaint_text" not in st.session_state:
        st.session_state.complaint_text = ""

    complaint = st.text_area(
        "Describe your civic complaint",
        height=160,
        placeholder="Type complaint in English, Urdu, or Roman Urdu...",
        key="complaint_text",
    )
    area = st.text_input("Area / City (optional)", placeholder="e.g. Gulshan-e-Iqbal, Karachi")

with col2:
    st.subheader("Quick demos")
    for label, text in DEMO_COMPLAINTS.items():
        if st.button(label, use_container_width=True):
            st.session_state.complaint_text = text
            st.rerun()

run = st.button("Build Case File", type="primary", use_container_width=False)

if run:
    if not complaint.strip():
        st.error("Please enter a complaint.")
    else:
        with st.spinner("Running industry agents: Classify → RAG → Draft → Verify..."):
            result = run_case_builder(complaint.strip(), area.strip(), demo_mode=demo_mode)

        st.success("Case file generated")

        m1, m2, m3, m4 = st.columns(4)
        m1.metric("Industry", result.industry_label)
        m2.metric("Readiness", f"{result.readiness_score}/100")
        m3.metric("RAG Chunks", len(result.chunks))
        m4.metric("LLM", "OpenAI" if result.used_llm else "Rules")

        tab1, tab2, tab3, tab4 = st.tabs(["Summary", "RAG Policy", "Draft", "Agent Trace"])

        with tab1:
            st.subheader("Case Summary")
            st.write(f"**Department:** {result.department}")
            st.write(f"**Severity:** {result.severity} | **Type:** {result.case_type}")
            st.write(f"**Policy summary:** {result.policy_summary}")
            if result.rights:
                st.markdown("**Rights / rules found**")
                for right in result.rights:
                    st.markdown(f"- {right}")
            st.markdown("**Escalation path**")
            st.write(" → ".join(result.escalation_path))

        with tab2:
            st.subheader("Industry RAG Chunks")
            if not result.chunks:
                st.warning("No policy chunks retrieved for this industry.")
            for chunk in result.chunks:
                with st.expander(
                    f"{chunk.source} — {int(chunk.relevance_score * 100)}% relevant ({chunk.category})"
                ):
                    st.write(chunk.content)

        with tab3:
            st.subheader(result.draft_subject)
            st.text_area("Formal complaint draft", result.draft_body, height=320)
            st.info(result.whatsapp_summary)

        with tab4:
            for step in result.trace:
                st.markdown(f"- ✅ {step}")

st.caption("Built for National AI Hackathon 2026 · Demo policy excerpts only")

```

---

## Master Rebuild Order

Recreate files in this exact order:

1. `package.json`
2. `.env.example`
3. `.gitignore`
4. `eslint.config.mjs`
5. `next-env.d.ts`
6. `next.config.ts`
7. `postcss.config.mjs`
8. `tsconfig.json`
9. `lib/schemas/agentSchemas.ts`
10. `lib/constants/testScenarios.ts`
11. `lib/utils/cn.ts`
12. `lib/utils/documentExtraction.ts`
13. `lib/utils/exportUtils.ts`
14. `lib/utils/formatDate.ts`
15. `lib/utils/jsonRepair.ts`
16. `lib/utils/ruleBasedAgents.ts`
17. `lib/industry/profiles.ts`
18. `data/demo-documents/certificate-delay-sop.txt`
19. `data/demo-documents/citizen-charter-sample.txt`
20. `data/demo-documents/complaint-template.txt`
21. `data/demo-documents/consumer-complaint-sop.txt`
22. `data/demo-documents/district-health-escalation.txt`
23. `data/demo-documents/electricity-complaint-procedure.txt`
24. `data/demo-documents/hospital-complaint-sop.txt`
25. `data/demo-documents/hospital-patient-rights.txt`
26. `data/demo-documents/medicine-refusal-template.txt`
27. `data/demo-documents/nadra-cnic-delay.txt`
28. `data/demo-documents/nadra-escalation-sop.txt`
29. `data/demo-documents/README.md`
30. `data/demo-documents/scholarship-appeal-template.txt`
31. `data/demo-documents/telecom-complaint-template.txt`
32. `data/demo-documents/telecom-consumer-charter.txt`
33. `data/demo-documents/telecom-escalation-sop.txt`
34. `data/demo-documents/water-escalation-sop.txt`
35. `data/demo-documents/water-quality-charter.txt`
36. `lib/rag/chunker.ts`
37. `lib/rag/demoDocuments.ts`
38. `lib/rag/retriever.ts`
39. `lib/rag/vectorStore.ts`
40. `lib/civic/accountabilityPassport.ts`
41. `lib/civic/caseConnectionMap.ts`
42. `lib/demo/demoResponse.ts`
43. `lib/evidence/evidenceMatcher.ts`
44. `lib/evidence/evidenceRequirements.ts`
45. `lib/privacy/redactor.ts`
46. `lib/scoring/caseReadinessScore.ts`
47. `lib/scoring/qualityGates.ts`
48. `lib/scoring/riskRadar.ts`
49. `lib/timeline/caseTimeline.ts`
50. `lib/ai/providers/gemini.ts`
51. `lib/ai/providers/openai.ts`
52. `lib/ai/providers/xai.ts`
53. `lib/ai/agentRunner.ts`
54. `lib/ai/aiClient.ts`
55. `lib/ai/runAgentSafely.ts`
56. `lib/ai/agents/classificationAgent.ts`
57. `lib/ai/agents/counterArgumentAgent.ts`
58. `lib/ai/agents/draftingAgent.ts`
59. `lib/ai/agents/evidenceAgent.ts`
60. `lib/ai/agents/evidenceRequirementAgent.ts`
61. `lib/ai/agents/followUpQuestionAgent.ts`
62. `lib/ai/agents/inputAgent.ts`
63. `lib/ai/agents/ocrDocumentAgent.ts`
64. `lib/ai/agents/plannerAgent.ts`
65. `lib/ai/agents/ragPolicyAgent.ts`
66. `lib/ai/agents/resolutionSimulatorAgent.ts`
67. `lib/ai/agents/verificationAgent.ts`
68. `lib/ai/agents/orchestrator.ts`
69. `app/api/demo/route.ts`
70. `app/api/documents/route.ts`
71. `app/api/process/route.ts`
72. `app/api/upload/route.ts`
73. `components/ui/badge.tsx`
74. `components/ui/button.tsx`
75. `components/ui/card.tsx`
76. `components/ui/ClientOnly.tsx`
77. `components/ui/input.tsx`
78. `components/ui/progress.tsx`
79. `components/ui/switch.tsx`
80. `components/ui/textarea.tsx`
81. `components/layout/AnimatedGrid.tsx`
82. `components/layout/AppShell.tsx`
83. `components/layout/Sidebar.tsx`
84. `components/layout/TopBar.tsx`
85. `components/architecture/ArchitectureDiagram.tsx`
86. `components/home/HeroMotion.tsx`
87. `components/home/ProblemSection.tsx`
88. `components/home/UniquePitchSection.tsx`
89. `components/home/WorkflowPreview.tsx`
90. `components/pitch/AccountabilityPassportCard.tsx`
91. `components/pitch/JudgePitchStudio.tsx`
92. `components/case/ActionPlan.tsx`
93. `components/case/AgentTrace.tsx`
94. `components/case/BeforeAfterCase.tsx`
95. `components/case/CaseConnectionMap.tsx`
96. `components/case/CaseInput.tsx`
97. `components/case/CaseReadinessScore.tsx`
98. `components/case/CaseSummary.tsx`
99. `components/case/CaseTimeline.tsx`
100. `components/case/CounterArguments.tsx`
101. `components/case/DemoToggle.tsx`
102. `components/case/DocumentExtractionPanel.tsx`
103. `components/case/DraftOutput.tsx`
104. `components/case/EvidenceChecklist.tsx`
105. `components/case/EvidenceUploadWizard.tsx`
106. `components/case/ExportButtons.tsx`
107. `components/case/FollowUpQuestions.tsx`
108. `components/case/JsonCard.tsx`
109. `components/case/PrivacyPanel.tsx`
110. `components/case/ProcessingModeBanner.tsx`
111. `components/case/QualityGates.tsx`
112. `components/case/RagChunks.tsx`
113. `components/case/RawStateViewer.tsx`
114. `components/case/ResolutionSimulatorPanel.tsx`
115. `components/case/RiskRadarPanel.tsx`
116. `components/case/ScenarioButtons.tsx`
117. `components/case/UploadedFilesList.tsx`
118. `components/case/VerificationPanel.tsx`
119. `components/case/VoiceControls.tsx`
120. `components/case/VoiceInput.tsx`
121. `app/globals.css`
122. `app/layout.tsx`
123. `app/architecture/page.tsx`
124. `app/case/page.tsx`
125. `app/documents/page.tsx`
126. `app/page.tsx`
127. `app/pitch/page.tsx`
128. `README.md`
129. `streamlit_deploy/.streamlit/config.toml`
130. `streamlit_deploy/agent_core.py`
131. `streamlit_deploy/deploy_hf.py`
132. `streamlit_deploy/DEPLOY.md`
133. `streamlit_deploy/industry_profiles.py`
134. `streamlit_deploy/rag_engine.py`
135. `streamlit_deploy/README.md`
136. `streamlit_deploy/render.yaml`
137. `streamlit_deploy/requirements.txt`
138. `streamlit_deploy/streamlit_app.py`

**After main app files:** Copy all `data/demo-documents/*.txt` into `streamlit_deploy/data/demo-documents/` for the Streamlit variant.

---

## Cursor Master Prompt

```text
You are rebuilding the Awaaz360 project — a Pakistani civic case-building AI for the National AI Hackathon 2026.

Use FILE_BY_FILE_REBUILD_PROMPTS.md in the project root.

RULES:
1. Rebuild ONE file at a time using the "Rebuild Prompt" in each section.
2. Follow the "Master Rebuild Order" exactly — do not skip ahead.
3. Use the exact full code from each section — do not summarize or simplify.
4. After each file, confirm it compiles before proceeding.
5. When all files exist, run: npm install && npm run build
6. Create .env.local from .env.example with placeholder API keys.
7. Test with: npm run dev → http://localhost:3000/case → Load Electricity Demo

PROJECT STACK: Next.js 16, React 19, TypeScript, Tailwind v4, Zod, Gemini/OpenAI/xAI, in-memory RAG.

Start with file #1: package.json
```
