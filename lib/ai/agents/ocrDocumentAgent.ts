import {
  OcrDocumentAgentSchema,
  type OcrDocumentAgentOutput,
  type UploadedDocument,
} from "@/lib/schemas/agentSchemas";
import { runAgentWithValidation } from "@/lib/ai/agentRunner";
import {
  simulateDocumentExtraction,
  buildCombinedOcrSummary,
} from "@/lib/utils/documentExtraction";

const SYSTEM_PROMPT = `You are the OCR/Document Intelligence Agent for Awaaz360.
Process ALL uploaded documents (bills, receipts, prescriptions, token slips, CNIC, screenshots).
Return an array of document extractions plus combined_summary.
Do not hallucinate fields. Mark extraction_mode appropriately.
Support health, electricity, NADRA, education, water document types.`;

export async function runOcrDocumentAgent(
  documents: UploadedDocument[]
): Promise<OcrDocumentAgentOutput> {
  if (!documents || documents.length === 0) {
    return {
      documents: [],
      combined_summary: "No documents uploaded.",
    };
  }

  const simulated = documents.map((doc, i) => simulateDocumentExtraction(doc, i));
  const combined_summary = buildCombinedOcrSummary(simulated);

  const userPrompt = `Process these ${documents.length} uploaded documents:

${simulated
  .map(
    (d, i) =>
      `Document ${i + 1}: ${d.filename}
Type hint: ${documents[i].mimeType || "unknown"}
Raw text: ${d.raw_text}
Simulated fields: ${JSON.stringify(d.extracted_fields)}`
  )
  .join("\n\n")}

Return JSON:
{
  "documents": [ array of document extractions with document_id, filename, document_type, extracted_fields, confidence, missing_or_unclear_fields, raw_text, extraction_mode ],
  "combined_summary": "string"
}`;

  const fallback: OcrDocumentAgentOutput = {
    documents: simulated,
    combined_summary,
  };

  return runAgentWithValidation({
    agentName: "OcrDocumentAgent",
    systemPrompt: SYSTEM_PROMPT,
    userPrompt,
    schema: OcrDocumentAgentSchema,
    fallback,
  });
}
