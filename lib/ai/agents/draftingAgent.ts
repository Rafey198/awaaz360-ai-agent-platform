import {
  DraftingAgentSchema,
  type DraftingAgentOutput,
  type InputAgentOutput,
  type ClassificationAgentOutput,
  type EvidenceAgentOutput,
  type PlannerAgentOutput,
  type RagPolicyAgentOutput,
  type OcrDocumentAgentOutput,
} from "@/lib/schemas/agentSchemas";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";
import { buildDraftFallback } from "@/lib/utils/ruleBasedAgents";

const SYSTEM_PROMPT = `You are the Drafting Agent for Awaaz360.
Draft formal English complaint and Roman Urdu WhatsApp summary for the ACTUAL case category.
Address to the correct authority (Medical Superintendent for health, NADRA for CNIC, SDO only for electricity).
Cite policy chunks by chunk_id. Do not use NEPRA/electricity language for health cases.`;

export async function runDraftingAgent(
  input: InputAgentOutput,
  classification: ClassificationAgentOutput,
  evidence: EvidenceAgentOutput,
  plan: PlannerAgentOutput,
  rag: RagPolicyAgentOutput,
  ocr: OcrDocumentAgentOutput,
  revisionNotes?: string
): Promise<DraftingAgentOutput> {
  const userPrompt = `Category: ${classification.issue_category}
Complaint: ${input.cleaned_complaint}
Entities: ${JSON.stringify(input.detected_entities)}
Documents: ${ocr.combined_summary}
Evidence: ${evidence.available_evidence.join("; ")}
Policy chunks: ${rag.retrieved_chunks.map((c) => `[${c.chunk_id}] ${c.content.slice(0, 150)}`).join("\n")}
First action: ${plan.first_action}
${revisionNotes ? `Revision notes: ${revisionNotes}` : ""}

Return JSON with document_type, subject, body_english, body_urdu_simple, whatsapp_summary, citations.`;

  const fallback = buildDraftFallback(input, classification, ocr, rag);

  return runAgentWithValidation({
    agentName: "DraftingAgent",
    systemPrompt: SYSTEM_PROMPT,
    userPrompt,
    schema: DraftingAgentSchema,
    fallback,
  });
}
