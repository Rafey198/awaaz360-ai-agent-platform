import {
  InputAgentSchema,
  type InputAgentOutput,
} from "@/lib/schemas/agentSchemas";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";
import { buildInputFallback } from "@/lib/utils/ruleBasedAgents";

const SYSTEM_PROMPT = `You are the Input Agent for Awaaz360, a Pakistani civic case-building system.
Analyze citizen complaints in English, Urdu, or Roman Urdu.
Extract entities: name, location, reference_number, patient_id, token_number, dates, amounts.
If voice transcript is provided, combine with typed text.
Do not invent facts not present in the input.`;

export async function runInputAgent(
  rawInput: string,
  area?: string,
  voiceTranscript?: string,
  inputSource?: "typed" | "voice" | "mixed"
): Promise<InputAgentOutput> {
  const userPrompt = `Typed complaint: "${rawInput}"
${voiceTranscript ? `Voice transcript: "${voiceTranscript}"` : ""}
${area ? `Additional area: ${area}` : ""}
Input source: ${inputSource || "typed"}

Return JSON with input_type, language, input_source, cleaned_complaint, detected_entities (include patient_id, token_number when present).`;

  const fallback = buildInputFallback(
    rawInput,
    area,
    voiceTranscript,
    inputSource
  );

  return runAgentWithValidation({
    agentName: "InputAgent",
    systemPrompt: SYSTEM_PROMPT,
    userPrompt,
    schema: InputAgentSchema,
    fallback,
  });
}
