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
