import type { IssueCategory, EvidenceRequirementOutput } from "@/lib/schemas/agentSchemas";

type EvidenceDef = {
  evidence_id: string;
  label: string;
  why_needed: string;
  accepted_file_types: string[];
  risk_if_missing: string;
};

const healthRequired: EvidenceDef[] = [
  {
    evidence_id: "prescription",
    label: "Doctor prescription",
    why_needed: "Proves medicine was formally prescribed by hospital doctor",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Hospital may claim no valid prescription existed",
  },
  {
    evidence_id: "hospital_token",
    label: "Hospital OPD/ward token slip",
    why_needed: "Links visit to patient record and date of incident",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Visit date and patient linkage may be disputed",
  },
  {
    evidence_id: "contact_number",
    label: "Contact phone number",
    why_needed: "Required for complaint follow-up and acknowledgment",
    accepted_file_types: ["text/plain"],
    risk_if_missing: "Office cannot reach you for updates",
  },
];

const healthRecommended: EvidenceDef[] = [
  {
    evidence_id: "pharmacy_receipt",
    label: "Private pharmacy receipt",
    why_needed: "Shows financial harm from buying medicine outside",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Reimbursement claim may be weaker",
  },
  {
    evidence_id: "patient_id_card",
    label: "Patient ID slip/card",
    why_needed: "Confirms patient identity HSP-XXXXX",
    accepted_file_types: ["image/*"],
    risk_if_missing: "Identity verification may take longer",
  },
  {
    evidence_id: "refusal_detail",
    label: "Refusal note or counter/staff detail",
    why_needed: "Identifies who refused and whether refusal was verbal or written",
    accepted_file_types: ["image/*", "text/plain"],
    risk_if_missing: "Staff accountability harder to establish",
  },
];

const electricityRequired: EvidenceDef[] = [
  {
    evidence_id: "electricity_bill",
    label: "Latest electricity bill",
    why_needed: "Shows consumer/reference number and billing period",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Payment verification cannot proceed",
  },
  {
    evidence_id: "payment_receipt",
    label: "Payment receipt / transaction screenshot",
    why_needed: "Proves bill was paid before disconnection",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Disconnection-after-payment claim fails",
  },
  {
    evidence_id: "contact_number",
    label: "Contact phone number",
    why_needed: "Required for complaint registration",
    accepted_file_types: ["text/plain"],
    risk_if_missing: "No callback for reconnection",
  },
];

const electricityRecommended: EvidenceDef[] = [
  {
    evidence_id: "disconnection_notice",
    label: "Disconnection notice",
    why_needed: "Documents official disconnection date",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Timeline dispute possible",
  },
  {
    evidence_id: "prior_complaint",
    label: "Previous complaint number",
    why_needed: "Shows escalation history",
    accepted_file_types: ["image/*", "text/plain"],
    risk_if_missing: "Repeat complaint may be treated as new",
  },
];

const waterRequired: EvidenceDef[] = [
  {
    evidence_id: "water_photo",
    label: "Photo/video of contaminated water",
    why_needed: "Visual proof of water quality issue",
    accepted_file_types: ["image/*", "video/*"],
    risk_if_missing: "Inspection may be delayed or denied",
  },
  {
    evidence_id: "area_detail",
    label: "Area/street information",
    why_needed: "Locates issue for municipal inspection",
    accepted_file_types: ["text/plain"],
    risk_if_missing: "Wrong jurisdiction routing",
  },
  {
    evidence_id: "contact_number",
    label: "Contact phone number",
    why_needed: "For tanker/inspection coordination",
    accepted_file_types: ["text/plain"],
    risk_if_missing: "Follow-up blocked",
  },
];

const waterRecommended: EvidenceDef[] = [
  {
    evidence_id: "affected_homes",
    label: "Number of affected homes",
    why_needed: "Strengthens public health priority",
    accepted_file_types: ["text/plain"],
    risk_if_missing: "Issue treated as isolated",
  },
  {
    evidence_id: "medical_note",
    label: "Medical note if illness mentioned",
    why_needed: "Links water to health impact",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Health urgency not established",
  },
];

const nadraRequired: EvidenceDef[] = [
  {
    evidence_id: "nadra_token",
    label: "NADRA token slip",
    why_needed: "Tracks application status",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Status inquiry impossible",
  },
  {
    evidence_id: "application_receipt",
    label: "Application receipt",
    why_needed: "Proves submission date",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Delay timeline disputed",
  },
];

const nadraRecommended: EvidenceDef[] = [
  {
    evidence_id: "status_screenshot",
    label: "SMS/status screenshot",
    why_needed: "Shows pending/delay messages from NADRA",
    accepted_file_types: ["image/*"],
    risk_if_missing: "Weaker delay evidence",
  },
];

const educationRequired: EvidenceDef[] = [
  {
    evidence_id: "student_id",
    label: "Student ID / roll number proof",
    why_needed: "Identifies applicant for appeal",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Appeal may not be processed",
  },
  {
    evidence_id: "rejection_notice",
    label: "Rejection email/notice",
    why_needed: "Basis for appeal",
    accepted_file_types: ["image/*", "application/pdf", "text/plain"],
    risk_if_missing: "No grounds documented",
  },
];

const educationRecommended: EvidenceDef[] = [
  {
    evidence_id: "application_proof",
    label: "Submitted application proof",
    why_needed: "Shows complete application was filed",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Incomplete file claim possible",
  },
];

const telecomRequired: EvidenceDef[] = [
  {
    evidence_id: "bill_screenshot",
    label: "Bill/invoice screenshot",
    why_needed: "Documents billing dispute",
    accepted_file_types: ["image/*", "application/pdf"],
    risk_if_missing: "Overbilling claim unsupported",
  },
  {
    evidence_id: "contact_number",
    label: "Contact phone number",
    why_needed: "For complaint callback",
    accepted_file_types: ["text/plain"],
    risk_if_missing: "Resolution delayed",
  },
];

const telecomRecommended: EvidenceDef[] = [
  {
    evidence_id: "complaint_number",
    label: "Prior complaint number",
    why_needed: "Escalation reference",
    accepted_file_types: ["image/*", "text/plain"],
    risk_if_missing: "Treated as first complaint",
  },
  {
    evidence_id: "payment_proof",
    label: "Payment proof",
    why_needed: "If disputing paid charges",
    accepted_file_types: ["image/*"],
    risk_if_missing: "Payment dispute weak",
  },
];

const otherRequired: EvidenceDef[] = [
  {
    evidence_id: "reference_proof",
    label: "Reference number or official notice",
    why_needed: "Links complaint to case record",
    accepted_file_types: ["image/*", "application/pdf", "text/plain"],
    risk_if_missing: "Case may not be traceable",
  },
  {
    evidence_id: "contact_number",
    label: "Contact phone number",
    why_needed: "For follow-up",
    accepted_file_types: ["text/plain"],
    risk_if_missing: "No updates received",
  },
];

const CATEGORY_MAP: Record<
  IssueCategory,
  { required: EvidenceDef[]; recommended: EvidenceDef[]; privacy: string[] }
> = {
  health: {
    required: healthRequired,
    recommended: healthRecommended,
    privacy: [
      "Patient ID and medical details are sensitive. Use redacted export when sharing publicly.",
    ],
  },
  electricity: { required: electricityRequired, recommended: electricityRecommended, privacy: [] },
  water: { required: waterRequired, recommended: waterRecommended, privacy: [] },
  municipal: { required: waterRequired, recommended: waterRecommended, privacy: [] },
  nadra: {
    required: nadraRequired,
    recommended: nadraRecommended,
    privacy: ["CNIC copies are highly sensitive. Only attach if necessary."],
  },
  education: { required: educationRequired, recommended: educationRecommended, privacy: [] },
  telecom: { required: telecomRequired, recommended: telecomRecommended, privacy: [] },
  other: { required: otherRequired, recommended: [], privacy: [] },
};

export function getEvidenceRequirements(
  category: IssueCategory,
  complaint?: string
): EvidenceRequirementOutput {
  const cfg = CATEGORY_MAP[category] || CATEGORY_MAP.other;
  const questions: string[] = [];

  if (category === "health") {
    questions.push("Was the refusal verbal only or did staff give a written note?");
    questions.push("Which pharmacy counter/window refused the medicine?");
    questions.push("What is your contact number for the complaint?");
  }
  if (category === "electricity") {
    questions.push("Do you have the payment transaction ID?");
    questions.push("When was the connection disconnected?");
  }
  if (category === "water" && complaint?.toLowerCase().includes("infection")) {
    questions.push("How many households are affected in your block?");
  }

  return {
    case_category: category,
    required_evidence: cfg.required,
    recommended_evidence: cfg.recommended,
    questions_to_ask_user: questions,
    privacy_warnings: cfg.privacy,
  };
}

export function buildWizardItems(
  requirements: EvidenceRequirementOutput,
  matching?: { matched_evidence: { evidence_id: string; matched_file_ids: string[] }[]; missing_required: string[]; missing_recommended: string[] }
): import("@/lib/schemas/agentSchemas").WizardEvidenceItem[] {
  const matchedMap = new Map(
    matching?.matched_evidence.map((m) => [m.evidence_id, m.matched_file_ids]) || []
  );

  const toItem = (
    def: EvidenceDef,
    required: boolean
  ): import("@/lib/schemas/agentSchemas").WizardEvidenceItem => {
    const fileIds = matchedMap.get(def.evidence_id) || [];
    const uploaded = fileIds.length > 0 || def.evidence_id === "contact_number" && false;
    return {
      id: def.evidence_id,
      label: def.label,
      required,
      description: def.why_needed,
      acceptedTypes: def.accepted_file_types,
      uploaded,
      matchedFileIds: fileIds,
      riskIfMissing: def.risk_if_missing,
    };
  };

  return [
    ...requirements.required_evidence.map((d) => toItem(d, true)),
    ...requirements.recommended_evidence.map((d) => toItem(d, false)),
  ];
}
