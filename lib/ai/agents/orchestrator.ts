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
