import {
  PlannerAgentSchema,
  type PlannerAgentOutput,
  type ClassificationAgentOutput,
  type EvidenceAgentOutput,
  type RagPolicyAgentOutput,
} from "@/lib/schemas/agentSchemas";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";
import { buildPlannerFallback } from "@/lib/utils/ruleBasedAgents";

const SYSTEM_PROMPT = `You are the Resolution Planner Agent for Awaaz360.
Create a concrete 5-step action plan appropriate for the case category.
Use category-specific offices — NOT electricity SDO/NEPRA for health cases.
Base escalation on retrieved policy chunks when available.`;

export async function runPlannerAgent(
  classification: ClassificationAgentOutput,
  evidence: EvidenceAgentOutput,
  rag: RagPolicyAgentOutput
): Promise<PlannerAgentOutput> {
  const userPrompt = `Category: ${classification.issue_category}
Department: ${classification.department}
Evidence: ${JSON.stringify(evidence)}
Policy: ${rag.policy_summary}

Return JSON with first_action, steps (5 steps), escalation_path for ${classification.issue_category} case.`;

  const fallback = buildPlannerFallback(classification);

  return runAgentWithValidation({
    agentName: "PlannerAgent",
    systemPrompt: SYSTEM_PROMPT,
    userPrompt,
    schema: PlannerAgentSchema,
    fallback,
  });
}
