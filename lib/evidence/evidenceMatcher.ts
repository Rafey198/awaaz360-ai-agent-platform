import type {
  EvidenceMatchingOutput,
  EvidenceRequirementOutput,
  IssueCategory,
  OcrDocumentAgentOutput,
  UploadedDocument,
} from "@/lib/schemas/agentSchemas";

function matchFileToEvidence(
  file: UploadedDocument,
  ocrDoc: OcrDocumentAgentOutput["documents"][0] | undefined,
  category: IssueCategory
): string[] {
  const name = file.filename.toLowerCase();
  const text = `${file.extractedText || file.content || ""} ${ocrDoc?.raw_text || ""}`.toLowerCase();
  const combined = `${name} ${text}`;
  const matches: string[] = [];

  if (/prescription|prescribed|medicine/.test(combined)) matches.push("prescription");
  if (/hospital_token|token_slip|opd-|opd token/.test(combined)) {
    matches.push(category === "nadra" ? "nadra_token" : "hospital_token");
  }
  if (/nadra|nad-/.test(combined)) matches.push("nadra_token");
  if (/pharmacy|private_pharmacy|receipt/.test(combined) && /receipt|paid|pkr|rs/.test(combined)) {
    matches.push("pharmacy_receipt");
  }
  if (/electricity|bill|consumer ref|reference/.test(combined) && /bill/.test(combined)) {
    matches.push("electricity_bill");
  }
  if (/receipt|payment|transaction|paid/.test(combined)) {
    matches.push("payment_receipt");
  }
  if (/disconnection|notice/.test(combined)) matches.push("disconnection_notice");
  if (/water|contaminated|dirty/.test(combined) && /\.(png|jpg|jpeg|webp)/.test(name)) {
    matches.push("water_photo");
  }
  if (/reject|scholarship|hec|roll/.test(combined)) matches.push("rejection_notice");
  if (/student|roll number|id card/.test(combined)) matches.push("student_id");
  if (/invoice|telecom|ptcl|mobile bill/.test(combined)) matches.push("bill_screenshot");
  if (/complaint number|complaint ref/.test(combined)) matches.push("complaint_number");
  if (/patient|hsp-/.test(combined)) matches.push("patient_id_card");
  if (ocrDoc?.extracted_fields.patient_id) matches.push("patient_id_card");
  if (ocrDoc?.document_type === "prescription") matches.push("prescription");
  if (ocrDoc?.document_type === "token_slip") {
    matches.push(category === "nadra" ? "nadra_token" : "hospital_token");
  }
  if (ocrDoc?.document_type === "receipt") {
    matches.push(category === "health" ? "pharmacy_receipt" : "payment_receipt");
  }
  if (ocrDoc?.document_type === "bill") matches.push("electricity_bill");

  return [...new Set(matches)];
}

export function matchEvidenceToFiles(
  requirements: EvidenceRequirementOutput,
  uploaded: UploadedDocument[],
  ocr: OcrDocumentAgentOutput,
  category: IssueCategory,
  complaintText?: string
): EvidenceMatchingOutput {
  const matchedMap = new Map<string, { fileIds: string[]; confidence: number }>();

  for (const file of uploaded) {
    const ocrDoc = ocr.documents.find((d) => d.document_id === file.id || d.filename === file.filename);
    const evidenceIds = matchFileToEvidence(file, ocrDoc, category);
    for (const eid of evidenceIds) {
      const existing = matchedMap.get(eid) || { fileIds: [], confidence: 0 };
      if (!existing.fileIds.includes(file.id)) existing.fileIds.push(file.id);
      existing.confidence = Math.max(existing.confidence, ocrDoc?.confidence || 0.7);
      matchedMap.set(eid, existing);
    }
  }

  // Text-only evidence from complaint
  if (complaintText?.match(/HSP-\d+/i)) {
    const m = matchedMap.get("patient_id_card") || { fileIds: [], confidence: 0.8 };
    matchedMap.set("patient_id_card", { ...m, confidence: 0.85 });
  }
  if (complaintText?.match(/OPD-\d+/i)) {
    const m = matchedMap.get("hospital_token") || { fileIds: [], confidence: 0.8 };
    matchedMap.set("hospital_token", { ...m, confidence: 0.85 });
  }

  const matched_evidence = [...matchedMap.entries()].map(([evidence_id, data]) => ({
    evidence_id,
    matched_file_ids: data.fileIds,
    confidence: data.confidence,
  }));

  const matchedIds = new Set(matched_evidence.filter((m) => m.matched_file_ids.length > 0).map((m) => m.evidence_id));

  const missing_required = requirements.required_evidence
    .filter((e) => !matchedIds.has(e.evidence_id))
    .map((e) => e.label);

  const missing_recommended = requirements.recommended_evidence
    .filter((e) => !matchedIds.has(e.evidence_id))
    .map((e) => e.label);

  const totalRequired = requirements.required_evidence.length || 1;
  const matchedRequiredCount = requirements.required_evidence.filter((e) =>
    matchedIds.has(e.evidence_id)
  ).length;

  const evidence_completion_percent = Math.round(
    (matchedRequiredCount / totalRequired) * 100
  );

  return {
    matched_evidence,
    missing_required,
    missing_recommended,
    evidence_completion_percent,
  };
}
