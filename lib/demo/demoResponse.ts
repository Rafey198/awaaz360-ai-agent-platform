import type { CaseState } from "@/lib/schemas/agentSchemas";
import { calculateCaseReadinessScore } from "@/lib/scoring/caseReadinessScore";
import { initializeDemoDocuments } from "@/lib/rag/demoDocuments";
import { retrieveChunks } from "@/lib/rag/retriever";

import { ELECTRICITY_DEMO_COMPLAINT } from "@/lib/constants/testScenarios";

const DEMO_COMPLAINT = ELECTRICITY_DEMO_COMPLAINT;

export function getDemoCaseState(caseId?: string): CaseState {
  initializeDemoDocuments();
  const chunks = retrieveChunks({
    query: "electricity disconnection paid bill complaint reference escalation NEPRA",
    category: "electricity",
    topK: 5,
  });

  const now = new Date().toISOString();

  const state: CaseState = {
    case_id: caseId || `demo-${Date.now()}`,
    mode: "demo",
    raw_input: DEMO_COMPLAINT,
    processing_mode: "demo",
    errors: [],
    uploaded_documents: [
      {
        id: "demo_bill_1",
        filename: "test_electricity_bill.png",
        mimeType: "image/png",
        extractedText:
          "Electricity Bill - Consumer Ref: 123456 - Amount: Rs 4,850 - Status: PAID - Month: May 2026",
      },
    ],
    input: {
      input_type: "mixed",
      language: "roman_urdu",
      input_source: "typed",
      cleaned_complaint:
        "My electricity bill has been paid but my connection has been disconnected for 8 days. Reference number 123456. Area: Gulshan-e-Iqbal.",
      detected_entities: {
        name: "",
        location: "Gulshan-e-Iqbal",
        reference_number: "123456",
        patient_id: "",
        token_number: "",
        dates: ["8 days disconnection"],
        amounts: [],
      },
    },
    ocr: {
      documents: [
        {
          document_id: "demo_bill_1",
          filename: "test_electricity_bill.png",
          document_type: "bill",
          extracted_fields: {
            reference_number: "123456",
            consumer_number: "123456",
            billing_month: "May 2026",
            amount: "4,850",
            payment_status: "paid",
            date: "",
            patient_id: "",
            token_number: "",
            hospital: "",
            medicine_names: [],
          },
          confidence: 0.78,
          missing_or_unclear_fields: ["Exact payment date"],
          raw_text:
            "Electricity Bill - Consumer Ref: 123456 - Amount: Rs 4,850 - Status: PAID",
          extraction_mode: "filename_simulation",
        },
      ],
      combined_summary:
        "test_electricity_bill.png: bill (78%) — electricity bill ref 123456 PAID",
    },
    classification: {
      issue_category: "electricity",
      department: "Electricity Distribution Company — Customer Services (Gulshan-e-Iqbal)",
      severity: "high",
      case_type: "complaint",
      reasoning_summary:
        "Consumer reports paid electricity bill but 8-day disconnection — high severity service complaint requiring payment verification and urgent reconnection.",
    },
    rag: {
      retrieved_chunks: chunks,
      policy_summary:
        "Demo policy excerpts support lodging disconnection disputes with reference number, payment proof, SDO submission, and NEPRA escalation if unresolved within 15 working days.",
      rights_or_rules_found: [
        "Right to lodge complaint with reference number and supporting documents",
        "Payment receipt required for disconnection-after-payment disputes",
        "SDO must verify payment within 3 working days (demo excerpt)",
        "Escalation to Executive Engineer and NEPRA if unresolved (demo excerpt)",
        "Reconnection target 24-48 hours after payment verification (demo excerpt)",
      ],
    },
    evidence: {
      available_evidence: [
        "Reference number: 123456",
        "Location: Gulshan-e-Iqbal",
        "Written complaint description",
        "Electricity bill uploaded (payment status: paid)",
        "Payment status indicated in complaint",
      ],
      missing_evidence: [
        "Payment receipt copy",
        "Contact phone number",
        "CNIC copy",
        "Exact disconnection notice if any",
      ],
      evidence_strength: "moderate",
      recommendations: [
        "Upload payment receipt",
        "Add consumer number",
        "Add contact number before submission",
        "Attach CNIC copy for formal complaint",
      ],
    },
    plan: {
      first_action:
        "Visit Gulshan-e-Iqbal Electricity Distribution subdivision office with reference 123456 and payment proof",
      steps: [
        {
          step: 1,
          action: "Gather bill copy, payment receipt, CNIC, and reference number 123456",
          where_to_submit: "Self — document preparation",
          required_documents: ["Bill copy", "Payment receipt", "CNIC"],
          expected_time: "1 day",
        },
        {
          step: 2,
          action: "Submit formal complaint to SDO regarding wrongful disconnection",
          where_to_submit: "Electricity Distribution Office — Gulshan-e-Iqbal",
          required_documents: ["Complaint letter", "Bill", "Receipt", "CNIC"],
          expected_time: "Same day",
        },
        {
          step: 3,
          action: "Request payment verification and immediate reconnection",
          where_to_submit: "SDO / Customer Services counter",
          required_documents: ["Reference 123456", "Payment proof"],
          expected_time: "2-3 working days",
        },
        {
          step: 4,
          action: "Follow up for written acknowledgment with complaint reference number",
          where_to_submit: "Customer Services / Helpline",
          required_documents: ["Complaint copy"],
          expected_time: "48 hours",
        },
        {
          step: 5,
          action: "Escalate to NEPRA if connection not restored within 15 days",
          where_to_submit: "NEPRA Online Complaint Portal",
          required_documents: ["All correspondence", "Timeline record"],
          expected_time: "7-15 working days",
        },
      ],
      escalation_path: [
        "Sub-Divisional Officer (SDO) — Gulshan-e-Iqbal",
        "Executive Engineer — Distribution",
        "Chief Executive / Customer Services Head",
        "NEPRA Online Complaint Portal",
      ],
    },
    draft: {
      document_type: "complaint",
      subject:
        "Complaint Regarding Disconnection Despite Paid Electricity Bill — Reference No. 123456",
      body_english: `To,
The Sub-Divisional Officer / Customer Services Officer
Electricity Distribution Office
Gulshan-e-Iqbal, Karachi

Subject: Complaint Regarding Disconnection Despite Paid Electricity Bill — Reference No. 123456

Respected Sir/Madam,

I wish to lodge a formal complaint regarding the wrongful disconnection of my electricity connection. My reference number is 123456, and I reside in Gulshan-e-Iqbal.

Despite having paid my electricity bill, my connection has remained disconnected for the past 8 days, causing significant hardship to my household. I request immediate verification of my payment records in your billing system and restoration of electricity supply at the earliest possible convenience.

I am prepared to provide supporting documents including my bill copy and payment receipt. As per consumer service guidelines (demo policy excerpts), disconnection disputes require payment verification within 3 working days, with reconnection expected within 24-48 hours upon confirmation.

I kindly request written acknowledgment of this complaint and a timeline for resolution.

Yours faithfully,
[Consumer Name]`,
      body_urdu_simple:
        "Assalam-o-Alaikum. Mera bill paid hai lekin Gulshan-e-Iqbal mein 8 din se connection cut hai. Reference 123456. Bara-e-meherbani payment verify karke connection restore karein.",
      whatsapp_summary:
        "⚡ Awaaz360 Case\nIssue: Bill paid, connection cut 8 days\nRef: 123456 | Area: Gulshan-e-Iqbal\nNext: SDO office + receipt attach karein\nMissing: payment receipt, phone number\nScore: 78/100 — Good but missing evidence",
      phone_call_script:
        "Assalam-o-Alaikum. Main Gulshan-e-Iqbal se bol raha hoon. Mera reference number 123456 hai. Bill paid hai lekin 8 din se connection cut hai. Complaint register karein aur payment verify karke connection restore karein.",
      office_visit_script:
        "SDO office mein jaa kar reference 123456, paid bill copy aur payment receipt submit karein. Written complaint number lein aur 3 din mein follow-up karein.",
      citations: chunks.slice(0, 3).map((c) => ({
        chunk_id: c.chunk_id,
        text: c.content.slice(0, 150) + "...",
      })),
    },
    verification: {
      status: "pass",
      policy_grounding_score: 82,
      missing_information: [
        "Payment receipt copy",
        "Contact phone number",
        "Consumer full name",
      ],
      unsupported_claims: [],
      final_recommendation:
        "Draft is policy-grounded via demo excerpts. Add payment receipt and contact number before submission. Case is ready for SDO filing.",
    },
    trace: [],
    score: {
      total: 78,
      breakdown: {
        identity_contact: 14,
        issue_clarity: 20,
        evidence_strength: 18,
        policy_support: 20,
        escalation_readiness: 6,
      },
      label: "Good but missing evidence",
      recommendations: [
        "Upload payment receipt",
        "Add consumer number",
        "Add contact number before submission",
      ],
    },
  };

  state.score = calculateCaseReadinessScore(state);
  state.score.total = 78;
  state.score.label = "Good but missing evidence";

  state.trace = [
    {
      agent: "Input Agent",
      status: "done",
      summary: "Parsed Roman Urdu complaint, extracted ref 123456 and Gulshan-e-Iqbal",
      timestamp: now,
      duration_ms: 420,
      raw: state.input,
    },
    {
      agent: "OCR/Document Agent",
      status: "done",
      summary: "Detected electricity bill — payment status PAID, ref 123456",
      timestamp: now,
      duration_ms: 680,
      raw: state.ocr,
    },
    {
      agent: "Classification Agent",
      status: "done",
      summary: "Classified as electricity complaint — high severity",
      timestamp: now,
      duration_ms: 510,
      raw: state.classification,
    },
    {
      agent: "RAG Policy Agent",
      status: "done",
      summary: `Retrieved ${chunks.length} policy chunks on disconnection procedure`,
      timestamp: now,
      duration_ms: 340,
      raw: state.rag,
    },
    {
      agent: "Evidence Agent",
      status: "done",
      summary: "Moderate evidence — missing receipt and contact number",
      timestamp: now,
      duration_ms: 390,
      raw: state.evidence,
    },
    {
      agent: "Resolution Planner Agent",
      status: "done",
      summary: "5-step plan with SDO → NEPRA escalation path",
      timestamp: now,
      duration_ms: 560,
      raw: state.plan,
    },
    {
      agent: "Drafting Agent",
      status: "done",
      summary: "Formal complaint drafted with 3 policy citations",
      timestamp: now,
      duration_ms: 890,
      raw: state.draft,
    },
    {
      agent: "Verification Agent",
      status: "done",
      summary: "PASS — Policy grounding score 82/100",
      timestamp: now,
      duration_ms: 450,
      raw: state.verification,
    },
  ];

  return state;
}
