import type { CaseState, PrivacyOutput } from "@/lib/schemas/agentSchemas";

function maskMiddle(value: string, showStart = 4, showEnd = 2): string {
  if (value.length <= showStart + showEnd) return value.slice(0, 2) + "***";
  return (
    value.slice(0, showStart) +
    "*".repeat(Math.min(6, value.length - showStart - showEnd)) +
    (showEnd ? value.slice(-showEnd) : "")
  );
}

export function detectSensitiveInfo(state: Partial<CaseState>): PrivacyOutput {
  const text = [
    state.raw_input,
    state.voice_transcript,
    state.draft?.body_english,
    state.draft?.whatsapp_summary,
    JSON.stringify(state.input?.detected_entities),
    ...(state.ocr?.documents.map((d) => d.raw_text) || []),
  ]
    .filter(Boolean)
    .join("\n");

  const items: PrivacyOutput["sensitive_items"] = [];

  const cnicMatches = text.match(/\b\d{5}-?\d{7}-?\d\b/g);
  cnicMatches?.forEach((v) =>
    items.push({ type: "CNIC", value: v, masked: maskMiddle(v, 5, 1), field: "cnic" })
  );

  const phoneMatches = text.match(/\b03\d{9}\b/g);
  phoneMatches?.forEach((v) =>
    items.push({ type: "Phone", value: v, masked: maskMiddle(v, 4, 2), field: "phone" })
  );

  const patientMatches = text.match(/\bHSP-\d+\b/gi);
  patientMatches?.forEach((v) =>
    items.push({ type: "Patient ID", value: v, masked: maskMiddle(v, 4, 0), field: "patient_id" })
  );

  const tokenMatches = text.match(/\b(OPD|NAD)-\d+\b/gi);
  tokenMatches?.forEach((v) =>
    items.push({ type: "Token", value: v, masked: maskMiddle(v, 4, 0), field: "token" })
  );

  return {
    sensitive_items: items,
    warnings: [
      ...(items.some((i) => i.type === "CNIC")
        ? ["CNIC detected — avoid sharing full CNIC publicly"]
        : []),
      ...(items.some((i) => i.type === "Patient ID")
        ? ["Patient ID detected — use redacted export for social media"]
        : []),
    ],
    redaction_options: {
      mask_cnic: true,
      mask_phone: true,
      mask_patient_id: true,
      mask_reference: false,
    },
  };
}

export function redactCaseState(
  state: CaseState,
  options: PrivacyOutput["redaction_options"]
): CaseState {
  let json = JSON.stringify(state);

  if (options.mask_cnic) {
    json = json.replace(/\b\d{5}-?\d{7}-?\d\b/g, (m) => maskMiddle(m, 5, 1));
  }
  if (options.mask_phone) {
    json = json.replace(/\b03\d{9}\b/g, (m) => maskMiddle(m, 4, 2));
  }
  if (options.mask_patient_id) {
    json = json.replace(/\bHSP-\d+\b/gi, (m) => maskMiddle(m, 4, 0));
    json = json.replace(/\b(OPD|NAD)-\d+\b/gi, (m) => maskMiddle(m, 4, 0));
  }

  return JSON.parse(json) as CaseState;
}
