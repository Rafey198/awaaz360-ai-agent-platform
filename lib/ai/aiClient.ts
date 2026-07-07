import { callGemini } from "@/lib/ai/providers/gemini";
import { callOpenAI } from "@/lib/ai/providers/openai";
import { callXai } from "@/lib/ai/providers/xai";

export type AIProvider = "gemini" | "xai" | "openai";

export interface CallLLMOptions {
  provider?: AIProvider;
  systemPrompt: string;
  userPrompt: string;
  temperature?: number;
  jsonMode?: boolean;
}

export async function callLLM(options: CallLLMOptions): Promise<string> {
  const provider =
    options.provider ||
    (process.env.AI_PROVIDER as AIProvider) ||
    "gemini";

  const params = {
    systemPrompt: options.systemPrompt,
    userPrompt: options.userPrompt,
    temperature: options.temperature ?? 0.2,
    jsonMode: options.jsonMode ?? true,
  };

  if (provider === "xai" && process.env.XAI_API_KEY) {
    try {
      return await callXai(params);
    } catch (error) {
      console.warn("xAI failed, falling back to Gemini:", error);
      if (process.env.GEMINI_API_KEY) {
        return await callGemini(params);
      }
      throw error;
    }
  }

  if (provider === "openai" && process.env.OPENAI_API_KEY) {
    try {
      return await callOpenAI(params);
    } catch (error) {
      console.warn("OpenAI failed, falling back to Gemini:", error);
      if (process.env.GEMINI_API_KEY) {
        return await callGemini(params);
      }
      throw error;
    }
  }

  return await callGemini(params);
}

function hasEnvValue(value: string | undefined): boolean {
  if (!value) return false;
  const normalized = value.trim().toLowerCase();
  return (
    normalized.length > 0 &&
    !normalized.includes("your_") &&
    !normalized.includes("placeholder") &&
    normalized !== "changeme"
  );
}

export function isAIConfigured(): boolean {
  const provider = (process.env.AI_PROVIDER as AIProvider) || "gemini";
  if (provider === "openai") {
    return (
      hasEnvValue(process.env.OPENAI_API_KEY) ||
      hasEnvValue(process.env.GEMINI_API_KEY)
    );
  }
  if (provider === "xai") {
    return (
      hasEnvValue(process.env.XAI_API_KEY) ||
      hasEnvValue(process.env.GEMINI_API_KEY)
    );
  }
  return hasEnvValue(process.env.GEMINI_API_KEY);
}
