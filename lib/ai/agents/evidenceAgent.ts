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
