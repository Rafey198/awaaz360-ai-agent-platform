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
