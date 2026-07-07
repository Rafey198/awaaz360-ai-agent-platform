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
