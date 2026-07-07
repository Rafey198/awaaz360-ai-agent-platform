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
