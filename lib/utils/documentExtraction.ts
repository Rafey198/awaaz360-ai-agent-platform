import type { DocumentExtraction } from "@/lib/schemas/agentSchemas";
import type { UploadedDocument } from "@/lib/schemas/agentSchemas";

const emptyFields = () => ({
  reference_number: "",
  patient_id: "",
  token_number: "",
  consumer_number: "",
  billing_month: "",
  amount: "",
  payment_status: "",
  date: "",
  hospital: "",
  medicine_names: [] as string[],
});

export function simulateDocumentExtraction(
  doc: UploadedDocument,
  index: number
): DocumentExtraction {
  const name = doc.filename.toLowerCase();
  const content = doc.extractedText || doc.content || "";
  const combined = `${name} ${content}`.toLowerCase();
  const id = doc.id || `doc_${index + 1}`;

  const base: DocumentExtraction = {
    document_id: id,
    filename: doc.filename,
    document_type: "other",
    extracted_fields: emptyFields(),
    confidence: 0.5,
    missing_or_unclear_fields: [],
    raw_text: content || `[Image/file: ${doc.filename}]`,
    extraction_mode: content.length > 20 ? "text_parse" : "filename_simulation",
  };

  if (name.includes("hospital_prescription") || combined.includes("prescription")) {
    base.document_type = "prescription";
    base.extracted_fields.patient_id =
      content.match(/HSP-\d+/i)?.[0] || "HSP-55991";
    base.extracted_fields.hospital =
      content.match(/DHQ Hospital [A-Za-z]+/i)?.[0] || "DHQ Hospital Rawalpindi";
    base.extracted_fields.medicine_names = ["Amoxicillin", "Paracetamol"];
    base.confidence = 0.75;
    base.extraction_mode = "filename_simulation";
    return base;
  }

  if (name.includes("hospital_token") || combined.includes("opd token")) {
    base.document_type = "token_slip";
    base.extracted_fields.token_number =
      content.match(/OPD-\d+/i)?.[0] || "OPD-88421";
    base.extracted_fields.hospital = "DHQ Hospital Rawalpindi";
    base.confidence = 0.78;
    base.extraction_mode = "filename_simulation";
    return base;
  }

  if (
    name.includes("private_pharmacy") ||
    (name.includes("pharmacy") && name.includes("receipt"))
  ) {
    base.document_type = "receipt";
    base.extracted_fields.amount =
      content.match(/(?:pkr|rs\.?)\s*([\d,]+)/i)?.[1] || "1850";
    base.extracted_fields.payment_status = "paid";
    base.confidence = 0.76;
    base.extraction_mode = "filename_simulation";
    return base;
  }

  if (name.includes("electricity_bill") || combined.includes("electricity bill")) {
    base.document_type = "bill";
    base.extracted_fields.reference_number =
      content.match(/\d{6}/)?.[0] || "123456";
    base.extracted_fields.consumer_number = base.extracted_fields.reference_number;
    base.extracted_fields.amount =
      content.match(/(?:rs\.?|pkr)\s*([\d,]+)/i)?.[1] || "4850";
    base.extracted_fields.payment_status = /paid/i.test(content) ? "paid" : "";
    base.confidence = 0.77;
    base.extraction_mode = "filename_simulation";
    return base;
  }

  if (name.includes("nadra_token") || combined.includes("nadra")) {
    base.document_type = "token_slip";
    base.extracted_fields.token_number =
      content.match(/NAD-\d+/i)?.[0] || "NAD-224488";
    base.confidence = 0.74;
    base.extraction_mode = "filename_simulation";
    return base;
  }

  if (name.includes("receipt") || combined.includes("receipt")) {
    base.document_type = "receipt";
    const amt = content.match(/(?:pkr|rs\.?)\s*([\d,]+)/i);
    if (amt) base.extracted_fields.amount = amt[1];
    base.confidence = 0.7;
    return base;
  }

  if (name.includes("bill")) {
    base.document_type = "bill";
    const ref = content.match(/(?:ref|reference|consumer)[\s#:]*(\d{4,})/i);
    if (ref) base.extracted_fields.reference_number = ref[1];
    base.confidence = 0.65;
    return base;
  }

  if (/\.(png|jpg|jpeg|webp)$/i.test(name)) {
    base.document_type = "screenshot";
    base.missing_or_unclear_fields = ["Full OCR not available — using filename heuristics"];
    base.confidence = 0.55;
    return base;
  }

  // Parse from text content
  const patientId = content.match(/HSP-\d+/i);
  if (patientId) {
    base.extracted_fields.patient_id = patientId[0];
    base.document_type = "prescription";
    base.confidence = 0.72;
    base.extraction_mode = "text_parse";
  }

  const token = content.match(/(?:OPD|NAD)-\d+/i);
  if (token) {
    base.extracted_fields.token_number = token[0];
    if (base.document_type === "other") base.document_type = "token_slip";
  }

  const refNum = content.match(/(?:ref|reference|consumer)[\s#:]*(\d{4,})/i);
  if (refNum) base.extracted_fields.reference_number = refNum[1];

  return base;
}

export function buildCombinedOcrSummary(documents: DocumentExtraction[]): string {
  if (documents.length === 0) return "No documents uploaded.";
  return documents
    .map(
      (d) =>
        `${d.filename}: ${d.document_type} (confidence ${Math.round(d.confidence * 100)}%) — ${d.raw_text?.slice(0, 80) || "no text"}`
    )
    .join("; ");
}
