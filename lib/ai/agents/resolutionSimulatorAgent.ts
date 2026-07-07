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
