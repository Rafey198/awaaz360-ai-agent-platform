import type { CaseState } from "@/lib/schemas/agentSchemas";

export function buildCaseJsonExport(state: CaseState): string {
  return JSON.stringify(state, null, 2);
}

export function buildComplaintTxtExport(state: CaseState): string {
  const draft = state.draft;
  if (!draft) return "No complaint draft available.";

  const lines = [
    `Subject: ${draft.subject}`,
    "",
    draft.body_english,
    "",
    "--- Citations ---",
    ...draft.citations.map((c) => `[${c.chunk_id}] ${c.text}`),
    "",
    "--- WhatsApp Summary ---",
    draft.whatsapp_summary,
  ];

  return lines.join("\n");
}

export function downloadFile(
  content: string,
  filename: string,
  mimeType: string
) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export async function exportPdf(state: CaseState): Promise<void> {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF();
  const draft = state.draft;

  doc.setFontSize(16);
  doc.text("Awaaz360 — Verified Case File", 14, 20);

  doc.setFontSize(11);
  let y = 32;

  const addLine = (text: string, indent = 0) => {
    const lines = doc.splitTextToSize(text, 180 - indent);
    for (const line of lines) {
      if (y > 280) {
        doc.addPage();
        y = 20;
      }
      doc.text(line, 14 + indent, y);
      y += 6;
    }
  };

  if (state.classification) {
    addLine(`Category: ${state.classification.issue_category}`);
    addLine(`Department: ${state.classification.department}`);
  }

  if (state.score) {
    addLine(`Case Readiness: ${state.score.total}/100 — ${state.score.label}`);
    y += 4;
  }

  if (draft) {
    addLine(`Subject: ${draft.subject}`);
    y += 4;
    addLine(draft.body_english);
    y += 4;
    addLine("WhatsApp Summary:");
    addLine(draft.whatsapp_summary, 4);
  }

  doc.save(`awaaz360-case-${state.case_id}.pdf`);
}
