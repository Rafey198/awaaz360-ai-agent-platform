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
