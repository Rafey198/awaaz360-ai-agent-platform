import type { IssueCategory } from "@/lib/schemas/agentSchemas";

export interface IndustryProfile {
  label: string;
  regulatorOrAuthority: string;
  aliases: string[];
  retrievalKeywords: string[];
}

export const INDUSTRY_PROFILES: Record<IssueCategory, IndustryProfile> = {
  electricity: {
    label: "Electricity & Energy",
    regulatorOrAuthority: "NEPRA / Distribution Company",
    aliases: ["electricity", "power", "meter", "bill", "load shedding", "lesco", "iesco"],
    retrievalKeywords: ["disconnection", "billing dispute", "reconnection", "consumer complaint"],
  },
  water: {
    label: "Water & Sanitation",
    regulatorOrAuthority: "Municipal Water Department",
    aliases: ["water", "sewerage", "sanitation", "contaminated water", "pani"],
    retrievalKeywords: ["water quality", "supply interruption", "municipal charter", "escalation"],
  },
  nadra: {
    label: "Identity & Civil Registration",
    regulatorOrAuthority: "NADRA",
    aliases: ["nadra", "cnic", "nicop", "b-form", "identity card"],
    retrievalKeywords: ["application delay", "token tracking", "identity correction", "complaint cell"],
  },
  education: {
    label: "Education Services",
    regulatorOrAuthority: "HEC / Institution Administration",
    aliases: ["education", "school", "college", "university", "scholarship", "certificate"],
    retrievalKeywords: ["appeal", "academic records", "certificate delay", "institution complaint"],
  },
  health: {
    label: "Healthcare Services",
    regulatorOrAuthority: "District Health Authority",
    aliases: ["health", "hospital", "patient", "medicine", "doctor", "pharmacy"],
    retrievalKeywords: ["patient rights", "medicine refusal", "hospital grievance", "medical complaint"],
  },
  municipal: {
    label: "Municipal Services",
    regulatorOrAuthority: "Local Government / Municipal Corporation",
    aliases: ["municipal", "garbage", "road", "drainage", "streetlight"],
    retrievalKeywords: ["service request", "local body escalation", "citizen charter"],
  },
  telecom: {
    label: "Telecom & Internet",
    regulatorOrAuthority: "PTA / Telecom Operator",
    aliases: ["telecom", "internet", "mobile", "sim", "ptcl", "broadband"],
    retrievalKeywords: ["service outage", "billing adjustment", "consumer rights", "operator complaint"],
  },
  other: {
    label: "General Public Service",
    regulatorOrAuthority: "Relevant Authority",
    aliases: ["public service", "government issue", "complaint"],
    retrievalKeywords: ["grievance", "complaint handling", "public office"],
  },
};

export function getIndustryProfile(category: IssueCategory): IndustryProfile {
  return INDUSTRY_PROFILES[category] || INDUSTRY_PROFILES.other;
}
