import type { CaseState, CaseTimelineOutput } from "@/lib/schemas/agentSchemas";

export function buildCaseTimeline(state: Partial<CaseState>): CaseTimelineOutput {
  const cat = state.classification?.issue_category || "other";
  const entities = state.input?.detected_entities;
  const key_dates = entities?.dates || [];

  const milestones: CaseTimelineOutput["milestones"] = [];

  if (cat === "health") {
    milestones.push(
      { day_offset: 0, label: "Day 0", action: "Submit complaint at hospital complaint desk", date_hint: "Today" },
      { day_offset: 3, label: "Day 3", action: "Follow up for written acknowledgment & reference", date_hint: "Day 3" },
      { day_offset: 7, label: "Day 7", action: "Escalate to Medical Superintendent if unresolved", date_hint: "Day 7" },
      { day_offset: 14, label: "Day 14", action: "Escalate to District Health Authority", date_hint: "Day 14" }
    );
  } else if (cat === "electricity") {
    milestones.push(
      { day_offset: 0, label: "Day 0", action: "File complaint at SDO with payment proof", date_hint: "Today" },
      { day_offset: 2, label: "Day 2", action: "Follow up for payment verification", date_hint: "48 hours" },
      { day_offset: 7, label: "Day 7", action: "Escalate to Executive Engineer", date_hint: "Day 7" },
      { day_offset: 15, label: "Day 15", action: "NEPRA complaint if not restored", date_hint: "Day 15" }
    );
  } else if (cat === "water") {
    milestones.push(
      { day_offset: 0, label: "Day 0", action: "Lodge complaint at municipal water office", date_hint: "Today" },
      { day_offset: 3, label: "Day 3", action: "Request inspection date confirmation", date_hint: "Day 3" },
      { day_offset: 7, label: "Day 7", action: "Escalate to Town Municipal Officer", date_hint: "Day 7" },
      { day_offset: 14, label: "Day 14", action: "District Commissioner escalation", date_hint: "Day 14" }
    );
  } else {
    milestones.push(
      { day_offset: 0, label: "Day 0", action: state.plan?.first_action || "Submit formal complaint", date_hint: "Today" },
      { day_offset: 7, label: "Day 7", action: "First follow-up", date_hint: "Day 7" },
      { day_offset: 14, label: "Day 14", action: "Escalate per action plan", date_hint: "Day 14" }
    );
  }

  return {
    incident_date: key_dates[0],
    key_dates,
    milestones,
  };
}
