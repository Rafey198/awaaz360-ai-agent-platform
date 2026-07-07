import {
  FollowUpQuestionAgentSchema,
  type FollowUpQuestionOutput,
  type InputAgentOutput,
  type ClassificationAgentOutput,
  type EvidenceMatchingOutput,
} from "@/lib/schemas/agentSchemas";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";

const SYSTEM_PROMPT = `You are the Follow-Up Question Agent for Awaaz360.
Generate 3-5 targeted questions ONLY for missing critical information.
Do not ask what is already in the complaint or uploaded files.
can_continue_without_answers must be true.`;

function buildFallback(
  input: InputAgentOutput,
  classification: ClassificationAgentOutput,
  matching?: EvidenceMatchingOutput
): FollowUpQuestionOutput {
  const questions: FollowUpQuestionOutput["questions"] = [];

  if (!input.detected_entities.name && classification.issue_category === "health") {
    questions.push({
      question_id: "complainant_name",
      question: "Should the complaint be in the patient's name or yours as attendant?",
      why_needed: "Correct complainant identity on formal letter",
      priority: "high",
    });
  }

  if (matching?.missing_required.some((m) => m.toLowerCase().includes("contact"))) {
    questions.push({
      question_id: "contact_number",
      question: "What is your contact number for complaint follow-up?",
      why_needed: "Office requires phone for acknowledgment",
      priority: "high",
    });
  }

  if (classification.issue_category === "health") {
    questions.push({
      question_id: "refusal_type",
      question: "Did you receive any written refusal or was it verbal only?",
      why_needed: "Determines evidence strength against staff",
      priority: "medium",
    });
    questions.push({
      question_id: "counter_detail",
      question: "Which pharmacy counter/window refused the medicine?",
      why_needed: "Identifies responsible staff for investigation",
      priority: "medium",
    });
  }

  if (classification.issue_category === "electricity") {
    questions.push({
      question_id: "payment_date",
      question: "On what date did you pay the bill?",
      why_needed: "Timeline for wrongful disconnection claim",
      priority: "high",
    });
  }

  return {
    should_ask: questions.length > 0,
    questions: questions.slice(0, 5),
    can_continue_without_answers: true,
  };
}

export async function runFollowUpQuestionAgent(
  input: InputAgentOutput,
  classification: ClassificationAgentOutput,
  matching?: EvidenceMatchingOutput
): Promise<FollowUpQuestionOutput> {
  const fallback = buildFallback(input, classification, matching);

  const userPrompt = `Category: ${classification.issue_category}
Complaint: ${input.cleaned_complaint}
Missing required: ${matching?.missing_required.join(", ") || "unknown"}
Entities: ${JSON.stringify(input.detected_entities)}

Return JSON with should_ask, questions (3-5 max), can_continue_without_answers: true.`;

  return runAgentWithValidation({
    agentName: "FollowUpQuestionAgent",
    systemPrompt: SYSTEM_PROMPT,
    userPrompt,
    schema: FollowUpQuestionAgentSchema,
    fallback,
  });
}
