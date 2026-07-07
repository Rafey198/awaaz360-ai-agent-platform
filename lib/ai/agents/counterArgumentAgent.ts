import {
  CounterArgumentAgentSchema,
  type CounterArgumentOutput,
  type ClassificationAgentOutput,
  type EvidenceAgentOutput,
} from "@/lib/schemas/agentSchemas";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";

function buildFallback(
  classification: ClassificationAgentOutput,
  evidence: EvidenceAgentOutput
): CounterArgumentOutput {
  const cat = classification.issue_category;

  if (cat === "health") {
    return {
      possible_objections: [
        {
          objection: "Medicine was out of stock.",
          why_they_may_say_this: "Common pharmacy excuse to redirect patients",
          user_response:
            "Please provide written stock register for that date and name of pharmacist on duty.",
          evidence_to_show: ["Prescription", "Token slip", "Private pharmacy receipt"],
        },
        {
          objection: "Prescription was invalid or expired.",
          why_they_may_say_this: "Challenge validity to avoid investigation",
          user_response:
            "The prescription was issued the same day by hospital doctor. Request verification with prescribing department.",
          evidence_to_show: ["Prescription copy", "OPD token with date"],
        },
      ],
    };
  }

  if (cat === "electricity") {
    return {
      possible_objections: [
        {
          objection: "Payment was not updated in our system.",
          why_they_may_say_this: "Billing sync delay excuse",
          user_response:
            "Here is payment receipt with transaction ID and date. Please verify and restore connection within service timeline.",
          evidence_to_show: ["Payment receipt", "Bill copy", "Reference number"],
        },
      ],
    };
  }

  if (cat === "water") {
    return {
      possible_objections: [
        {
          objection: "Issue is limited to your house only.",
          why_they_may_say_this: "Avoid area-wide inspection cost",
          user_response:
            "Multiple neighbours affected. Request joint inspection and water sample testing.",
          evidence_to_show: ["Photos", "Affected homes count", "Medical notes if any"],
        },
      ],
    };
  }

  return {
    possible_objections: [
      {
        objection: "Insufficient documentation provided.",
        why_they_may_say_this: "Standard delay tactic",
        user_response: "I am submitting complete evidence as per citizen charter requirements.",
        evidence_to_show: evidence.available_evidence.slice(0, 3),
      },
    ],
  };
}

export async function runCounterArgumentAgent(
  classification: ClassificationAgentOutput,
  evidence: EvidenceAgentOutput,
  draftSubject?: string
): Promise<CounterArgumentOutput> {
  const fallback = buildFallback(classification, evidence);

  const userPrompt = `Category: ${classification.issue_category}
Department: ${classification.department}
Draft subject: ${draftSubject || ""}
Available evidence: ${evidence.available_evidence.join("; ")}
Missing: ${evidence.missing_evidence.join("; ")}

Return JSON with possible_objections array (objection, why_they_may_say_this, user_response, evidence_to_show).`;

  return runAgentWithValidation({
    agentName: "CounterArgumentAgent",
    systemPrompt:
      "You predict department objections and prepare citizen responses. Category-specific only.",
    userPrompt,
    schema: CounterArgumentAgentSchema,
    fallback,
  });
}
