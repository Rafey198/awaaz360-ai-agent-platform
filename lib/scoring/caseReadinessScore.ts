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
