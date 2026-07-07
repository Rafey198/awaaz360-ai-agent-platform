import { z } from "zod";
import { callLLM } from "@/lib/ai/aiClient";
import { parseJsonSafe } from "@/lib/utils/jsonRepair";

export async function runAgentWithValidation<T extends z.ZodType>({
  agentName,
  systemPrompt,
  userPrompt,
  schema,
  fallback,
}: {
  agentName: string;
  systemPrompt: string;
  userPrompt: string;
  schema: T;
  fallback: z.infer<T>;
}): Promise<z.infer<T>> {
  const jsonInstruction =
    "Return ONLY valid JSON matching the requested schema. No markdown, no explanation.";

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const raw = await callLLM({
        systemPrompt: `${systemPrompt}\n\n${jsonInstruction}`,
        userPrompt,
        temperature: 0.15,
        jsonMode: true,
      });

      const parsed = parseJsonSafe<unknown>(raw);
      if (!parsed) {
        throw new Error("Failed to parse JSON");
      }

      return schema.parse(parsed);
    } catch (error) {
      console.warn(`${agentName} attempt ${attempt + 1} failed:`, error);
      if (attempt === 1) {
        console.warn(`${agentName} using fallback output`);
        return fallback;
      }
    }
  }

  return fallback;
}
