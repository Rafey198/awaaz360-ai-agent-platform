import {
  ClassificationAgentSchema,
  type ClassificationAgentOutput,
  type InputAgentOutput,
  type OcrDocumentAgentOutput,
} from "@/lib/schemas/agentSchemas";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";
import { buildClassificationFallback } from "@/lib/utils/ruleBasedAgents";
import { INDUSTRY_PROFILES } from "@/lib/industry/profiles";

const SYSTEM_PROMPT = `You are the Classification Agent for Awaaz360.
Classify Pakistani civic complaints into an industry category:
- electricity
- water
- nadra
- education
- health
- municipal
- telecom
- other

Treat this as INDUSTRY ROUTING for the downstream RAG agent.
Use complaint text AND all uploaded document data.
Do NOT default to electricity unless the complaint explicitly indicates electricity/billing/disconnection.
Department should match the selected industry authority.`;

export async function runClassificationAgent(
  input: InputAgentOutput,
  ocr?: OcrDocumentAgentOutput
): Promise<ClassificationAgentOutput> {
  const docHint = ocr
    ? `\nDocuments summary: ${ocr.combined_summary}`
    : "\nNo documents processed yet.";

  const userPrompt = `Complaint: ${input.cleaned_complaint}
Language: ${input.language}
Entities: ${JSON.stringify(input.detected_entities)}${docHint}
Industry reference map: ${JSON.stringify(INDUSTRY_PROFILES)}

Return JSON with issue_category, department, severity, case_type, reasoning_summary.`;

  const fallback = buildClassificationFallback(input);

  return runAgentWithValidation({
    agentName: "ClassificationAgent",
    systemPrompt: SYSTEM_PROMPT,
    userPrompt,
    schema: ClassificationAgentSchema,
    fallback,
  });
}
