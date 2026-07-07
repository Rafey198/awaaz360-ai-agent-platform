import {
  RagPolicyAgentSchema,
  type RagPolicyAgentOutput,
  type ClassificationAgentOutput,
  type InputAgentOutput,
  type OcrDocumentAgentOutput,
} from "@/lib/schemas/agentSchemas";
import { retrieveChunks } from "@/lib/rag/retriever";
import { initializeDemoDocuments } from "@/lib/rag/demoDocuments";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";
import { buildRagFallback } from "@/lib/utils/ruleBasedAgents";
import { getIndustryProfile } from "@/lib/industry/profiles";

const SYSTEM_PROMPT = `You are the RAG Policy Agent for Awaaz360.
Summarize ONLY the retrieved policy chunks provided for this case industry.
Do not cite electricity/NEPRA policy for health cases or vice versa.
List rights_or_rules_found only if explicitly supported by chunks.
If retrieval is weak, warn that more industry-specific documents are needed.`;

export async function runRagPolicyAgent(
  input: InputAgentOutput,
  classification: ClassificationAgentOutput,
  ocr: OcrDocumentAgentOutput
): Promise<RagPolicyAgentOutput> {
  initializeDemoDocuments();
  const industry = getIndustryProfile(classification.issue_category);

  const documentText = ocr.documents.map((d) => d.raw_text || "").join(" ");
  const query = [
    classification.issue_category,
    industry.label,
    industry.regulatorOrAuthority,
    ...industry.aliases,
    ...industry.retrievalKeywords,
    classification.case_type,
    input.cleaned_complaint,
    documentText,
  ]
    .filter(Boolean)
    .join(" ");

  const retrieved_chunks = retrieveChunks({
    query,
    category: classification.issue_category,
    documentText,
    topK: 5,
  });

  const fallback = buildRagFallback(classification, retrieved_chunks);

  if (retrieved_chunks.length === 0) {
    return fallback;
  }

  const userPrompt = `Issue category: ${classification.issue_category}
Industry: ${industry.label}
Regulator/Authority: ${industry.regulatorOrAuthority}
Complaint: ${input.cleaned_complaint}

Retrieved policy chunks (use ONLY these — category: ${classification.issue_category}):
${retrieved_chunks.map((c) => `[${c.chunk_id}] (${c.category}) ${c.source}: ${c.content}`).join("\n\n")}

Return JSON with retrieved_chunks, policy_summary, rights_or_rules_found, category_warning if no category match.`;

  const result = await runAgentWithValidation({
    agentName: "RagPolicyAgent",
    systemPrompt: SYSTEM_PROMPT,
    userPrompt,
    schema: RagPolicyAgentSchema,
    fallback,
  });

  return {
    ...result,
    retrieved_chunks,
    category_warning: fallback.category_warning || result.category_warning,
  };
}
