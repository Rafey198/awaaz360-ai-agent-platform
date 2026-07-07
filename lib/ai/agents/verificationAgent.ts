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
