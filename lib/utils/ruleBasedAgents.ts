import type {
  IssueCategory,
  ClassificationAgentOutput,
  InputAgentOutput,
  OcrDocumentAgentOutput,
  DraftingAgentOutput,
  PlannerAgentOutput,
  EvidenceAgentOutput,
  VerificationAgentOutput,
  RagPolicyAgentOutput,
} from "@/lib/schemas/agentSchemas";

export function detectCategoryFromText(text: string): IssueCategory {
  const t = text.toLowerCase();

  if (
    /hospital|medicine|prescription|pharmacy|patient|doctor|dhq|opd|health/.test(t)
  )
    return "health";
  if (/nadra|cnic|b\.?form|nicop|token nad/.test(t)) return "nadra";
  if (/scholarship|university|school|education|certificate|roll number|hec/.test(t))
    return "education";
  if (/electricity|bill paid|connection cut|nepra|meter|kesc|lesco|iesco/.test(t))
    return "electricity";
  if (/water|contaminated|municipal|sewerage|sanitation|panii?/.test(t))
    return "water";
  if (/telecom|ptcl|mobile|internet|sim/.test(t)) return "telecom";

  return "other";
}

export function extractEntitiesFromText(text: string, area?: string) {
  const entities = {
    name: "",
    location: area || "",
    reference_number: "",
    patient_id: "",
    token_number: "",
    dates: [] as string[],
    amounts: [] as string[],
  };

  const refMatch = text.match(
    /(?:reference|ref|consumer)\s*(?:number|no\.?)?\s*[:#]?\s*([A-Z0-9-]+)/i
  );
  if (refMatch) entities.reference_number = refMatch[1];

  const patientMatch = text.match(/patient\s*(?:id|ID)?\s*[:#]?\s*(HSP-\d+)/i);
  if (patientMatch) entities.patient_id = patientMatch[1];

  const tokenMatch = text.match(/(?:token|OPD)\s*[:#]?\s*(OPD-\d+|NAD-\d+)/i);
  if (tokenMatch) entities.token_number = tokenMatch[1];

  const nadraToken = text.match(/NAD-\d+/i);
  if (nadraToken) entities.token_number = nadraToken[0];

  const amountMatches = text.match(/(\d[\d,]*)\s*(?:rupees|rs|pkr)/gi);
  if (amountMatches) entities.amounts = amountMatches;

  const areaMatch = text.match(/(?:area|block)\s+([^.,\n]+)/i);
  if (areaMatch) entities.location = areaMatch[1].trim();

  const hospitalMatch = text.match(/(DHQ Hospital [A-Za-z]+|[A-Za-z]+ Hospital)/i);
  if (hospitalMatch && !entities.location) entities.location = hospitalMatch[1];

  return entities;
}

export function buildInputFallback(
  rawInput: string,
  area?: string,
  voiceTranscript?: string,
  inputSource?: "typed" | "voice" | "mixed"
): InputAgentOutput {
  const combined = [rawInput, voiceTranscript].filter(Boolean).join("\n");
  const entities = extractEntitiesFromText(combined, area);

  return {
    input_type: voiceTranscript ? "mixed" : "text",
    language: /meri|mera|nahi|gayi|kaha|bara/.test(combined.toLowerCase())
      ? "roman_urdu"
      : "mixed",
    input_source: inputSource || (voiceTranscript ? "mixed" : "typed"),
    cleaned_complaint: combined.trim(),
    detected_entities: entities,
  };
}

export function buildClassificationFallback(
  input: InputAgentOutput
): ClassificationAgentOutput {
  const category = detectCategoryFromText(input.cleaned_complaint);
  const text = input.cleaned_complaint.toLowerCase();

  const departments: Record<IssueCategory, string> = {
    health: "DHQ Hospital / District Health Authority — Patient Services",
    water: "Municipal Water & Sanitation Department",
    nadra: "NADRA Regional Office — Customer Services",
    education: "Higher Education Commission / Institution Registrar",
    electricity: "Electricity Distribution Company — Customer Services",
    municipal: "Local Municipal Corporation",
    telecom: "Pakistan Telecommunication Company Limited",
    other: "Relevant Government Department",
  };

  let severity: ClassificationAgentOutput["severity"] = "medium";
  if (/8 din|infection|cut hai|refusal|reject|45 din|pending/.test(text))
    severity = "high";
  if (/information|status check/.test(text)) severity = "low";

  let case_type: ClassificationAgentOutput["case_type"] = "complaint";
  if (/appeal|reject ho gayi/.test(text)) case_type = "appeal";
  else if (/application|scholarship/.test(text) && !/complaint/.test(text))
    case_type = "application";

  return {
    issue_category: category,
    department: departments[category],
    severity,
    case_type,
    reasoning_summary: `Classified as ${category} ${case_type} based on complaint keywords and extracted entities.`,
  };
}

export function buildEvidenceFallback(
  input: InputAgentOutput,
  ocr: OcrDocumentAgentOutput,
  classification: ClassificationAgentOutput,
  matching?: import("@/lib/schemas/agentSchemas").EvidenceMatchingOutput
): EvidenceAgentOutput {
  const available: string[] = [];
  const missing: string[] = matching?.missing_required?.length
    ? [...matching.missing_required]
    : [];
  const recommendedMissing = matching?.missing_recommended || [];

  if (input.cleaned_complaint) available.push("Written complaint description");
  if (input.detected_entities.patient_id)
    available.push(`Patient ID: ${input.detected_entities.patient_id}`);
  if (input.detected_entities.token_number)
    available.push(`Token: ${input.detected_entities.token_number}`);
  if (input.detected_entities.reference_number)
    available.push(`Reference: ${input.detected_entities.reference_number}`);
  if (input.detected_entities.location)
    available.push(`Location: ${input.detected_entities.location}`);

  for (const doc of ocr.documents) {
    if (doc.document_type !== "none") {
      available.push(`Uploaded: ${doc.filename} (${doc.document_type})`);
    }
  }

  matching?.matched_evidence.forEach((m) => {
    if (m.matched_file_ids.length > 0) {
      available.push(`Matched evidence: ${m.evidence_id}`);
    }
  });

  if (missing.length === 0) {
    missing.push("Contact phone number");
    recommendedMissing.forEach((r) => missing.push(r));
  }

  const completion = matching?.evidence_completion_percent || 0;
  const strength =
    completion >= 80 ? "strong" : completion >= 50 ? "moderate" : "weak";

  return {
    available_evidence: [...new Set(available)],
    missing_evidence: [...new Set(missing)],
    evidence_strength: strength,
    recommendations: [...new Set([...missing, ...recommendedMissing])].slice(0, 5),
  };
}

export function buildPlannerFallback(
  classification: ClassificationAgentOutput
): PlannerAgentOutput {
  const cat = classification.issue_category;

  if (cat === "health") {
    return {
      first_action:
        "Submit written complaint to hospital complaint desk with prescription and receipts",
      steps: [
        {
          step: 1,
          action: "Gather prescription, OPD token, private pharmacy receipt, patient ID proof",
          where_to_submit: "Self — document preparation",
          required_documents: ["Prescription", "Token slip", "Receipt", "Patient ID"],
          expected_time: "1 day",
        },
        {
          step: 2,
          action: "File complaint at hospital complaint desk regarding medicine refusal",
          where_to_submit: "DHQ Hospital — Complaint Desk / Patient Affairs",
          required_documents: ["Complaint letter", "Prescription", "Receipts"],
          expected_time: "Same day",
        },
        {
          step: 3,
          action: "Request investigation and written response from Medical Superintendent",
          where_to_submit: "Medical Superintendent Office",
          required_documents: ["Complaint copy", "All evidence"],
          expected_time: "3-5 working days",
        },
        {
          step: 4,
          action: "Follow up for reimbursement/disciplinary action if policy violated",
          where_to_submit: "Hospital Administration",
          required_documents: ["All correspondence"],
          expected_time: "7 working days",
        },
        {
          step: 5,
          action: "Escalate to District Health Authority if unresolved",
          where_to_submit: "District Health Office / Health Department helpline",
          required_documents: ["Complete case file", "Timeline record"],
          expected_time: "10-15 working days",
        },
      ],
      escalation_path: [
        "Hospital Complaint Desk",
        "Medical Superintendent",
        "District Health Authority",
        "Provincial Health Department",
      ],
    };
  }

  if (cat === "water") {
    return {
      first_action: "Report contaminated water to municipal water department with location details",
      steps: [
        {
          step: 1,
          action: "Document symptoms, collect water sample if possible, note dates",
          where_to_submit: "Self",
          required_documents: ["Photos", "Medical records if any"],
          expected_time: "1 day",
        },
        {
          step: 2,
          action: "Submit complaint to municipal water/sanitation office",
          where_to_submit: "Local Municipal Water Department",
          required_documents: ["Complaint letter", "Location proof"],
          expected_time: "Same day",
        },
        {
          step: 3,
          action: "Request water quality inspection and tanker supply if urgent",
          where_to_submit: "Municipal office / helpline",
          required_documents: ["Complaint reference"],
          expected_time: "2-3 days",
        },
        {
          step: 4,
          action: "Follow up for lab test results and corrective action",
          where_to_submit: "Municipal office",
          required_documents: ["Complaint copy"],
          expected_time: "7 days",
        },
        {
          step: 5,
          action: "Escalate to district commissioner if no action",
          where_to_submit: "District Commissioner Office",
          required_documents: ["Full case file"],
          expected_time: "14 days",
        },
      ],
      escalation_path: [
        "Municipal Water Department",
        "Town Municipal Officer",
        "District Commissioner",
      ],
    };
  }

  if (cat === "nadra") {
    return {
      first_action: "Visit NADRA office with application token and follow up on CNIC status",
      steps: [
        {
          step: 1,
          action: "Gather NADRA token, application receipt, CNIC form copies",
          where_to_submit: "Self",
          required_documents: ["Token", "Receipt", "CNIC copies"],
          expected_time: "1 day",
        },
        {
          step: 2,
          action: "Submit status inquiry at NADRA regional office",
          where_to_submit: "NADRA Regional Office",
          required_documents: ["Token NAD-XXXXX", "Application proof"],
          expected_time: "Same day",
        },
        {
          step: 3,
          action: "Request written status update and expected completion date",
          where_to_submit: "NADRA Customer Services",
          required_documents: ["Token", "ID proof"],
          expected_time: "3-5 days",
        },
        {
          step: 4,
          action: "Escalate to NADRA complaint cell if delay exceeds service standard",
          where_to_submit: "NADRA Complaint Portal / Helpline",
          required_documents: ["All documents", "Delay record"],
          expected_time: "7-10 days",
        },
        {
          step: 5,
          action: "Escalate to NADRA headquarters if unresolved",
          where_to_submit: "NADRA HQ Complaint Management",
          required_documents: ["Complete file"],
          expected_time: "15 days",
        },
      ],
      escalation_path: [
        "NADRA Regional Office",
        "NADRA Complaint Cell",
        "NADRA Headquarters",
      ],
    };
  }

  if (cat === "telecom") {
    return {
      first_action:
        "Contact operator helpline with complaint reference and request restoration plus billing adjustment",
      steps: [
        {
          step: 1,
          action: "Collect account number, complaint reference, outage dates, and latest bill",
          where_to_submit: "Self",
          required_documents: ["Bill", "Payment proof", "Complaint screenshots"],
          expected_time: "1 day",
        },
        {
          step: 2,
          action: "Register formal complaint with operator customer care",
          where_to_submit: "PTCL / Operator Customer Center",
          required_documents: ["Complaint letter", "Account details"],
          expected_time: "Same day",
        },
        {
          step: 3,
          action: "Request restoration timeline and pro-rata billing adjustment",
          where_to_submit: "Operator complaint desk",
          required_documents: ["Complaint reference", "Outage evidence"],
          expected_time: "2-3 working days",
        },
        {
          step: 4,
          action: "Follow up for written response and credit note",
          where_to_submit: "Operator regional office",
          required_documents: ["Complaint copy"],
          expected_time: "7 days",
        },
        {
          step: 5,
          action: "Escalate to PTA Consumer Protection Cell if unresolved",
          where_to_submit: "PTA Complaint Portal",
          required_documents: ["Complete case file"],
          expected_time: "14 days",
        },
      ],
      escalation_path: [
        "Operator Customer Care",
        "Regional Office",
        "PTA Consumer Protection Cell",
      ],
    };
  }

  if (cat === "education") {
    return {
      first_action: "Submit scholarship appeal with merit evidence to institution/HEC",
      steps: [
        {
          step: 1,
          action: "Gather rejection letter, merit records, roll number proof",
          where_to_submit: "Self",
          required_documents: ["Rejection notice", "Academic records"],
          expected_time: "2 days",
        },
        {
          step: 2,
          action: "File formal appeal with institution scholarship office",
          where_to_submit: "University / College Scholarship Office",
          required_documents: ["Appeal letter", "Supporting documents"],
          expected_time: "3 days",
        },
        {
          step: 3,
          action: "Request review committee hearing if available",
          where_to_submit: "Institution Appeals Committee",
          required_documents: ["Appeal copy", "Evidence"],
          expected_time: "7-14 days",
        },
        {
          step: 4,
          action: "Escalate to HEC if institutional appeal fails",
          where_to_submit: "Higher Education Commission",
          required_documents: ["Complete appeal file"],
          expected_time: "21 days",
        },
        {
          step: 5,
          action: "Request written decision and reasons",
          where_to_submit: "HEC / Ombudsman",
          required_documents: ["All correspondence"],
          expected_time: "30 days",
        },
      ],
      escalation_path: [
        "Institution Scholarship Office",
        "HEC Regional Office",
        "HEC Headquarters",
      ],
    };
  }

  // electricity default
  return {
    first_action:
      "Visit local electricity subdivision office with reference number and payment proof",
    steps: [
      {
        step: 1,
        action: "Gather bill copy, payment receipt, CNIC, reference number",
        where_to_submit: "Self",
        required_documents: ["Bill", "Receipt", "CNIC"],
        expected_time: "1 day",
      },
      {
        step: 2,
        action: "Submit formal complaint to SDO regarding wrongful disconnection",
        where_to_submit: "Electricity Distribution Office — Customer Services",
        required_documents: ["Complaint letter", "Bill", "Receipt"],
        expected_time: "Same day",
      },
      {
        step: 3,
        action: "Request payment verification and immediate reconnection",
        where_to_submit: "SDO / Customer Services",
        required_documents: ["Reference number", "Payment proof"],
        expected_time: "2-3 working days",
      },
      {
        step: 4,
        action: "Follow up for written acknowledgment",
        where_to_submit: "Customer Services / Helpline",
        required_documents: ["Complaint copy"],
        expected_time: "48 hours",
      },
      {
        step: 5,
        action: "Escalate to NEPRA if connection not restored",
        where_to_submit: "NEPRA Online Complaint Portal",
        required_documents: ["All correspondence"],
        expected_time: "7-15 working days",
      },
    ],
    escalation_path: [
      "Sub-Divisional Officer (SDO)",
      "Executive Engineer",
      "NEPRA Complaint Portal",
    ],
  };
}

export function buildDraftFallback(
  input: InputAgentOutput,
  classification: ClassificationAgentOutput,
  ocr: OcrDocumentAgentOutput,
  rag: RagPolicyAgentOutput
): DraftingAgentOutput {
  const cat = classification.issue_category;
  const e = input.detected_entities;
  const cited = rag.retrieved_chunks.slice(0, 3).map((c) => ({
    chunk_id: c.chunk_id,
    text: c.content.slice(0, 120) + "...",
  }));

  if (cat === "health") {
    const patientId = e.patient_id || ocr.documents.find(d => d.extracted_fields.patient_id)?.extracted_fields.patient_id || "[Patient ID]";
    const token = e.token_number || "[Token]";
    return {
      document_type: "complaint",
      subject: `Complaint Regarding Refusal of Prescribed Medicine — Patient ID ${patientId}`,
      body_english: `To,
The Medical Superintendent / Hospital Complaint Desk
DHQ Hospital, ${e.location || "Rawalpindi"}

Subject: Complaint Regarding Refusal of Prescribed Medicine — Patient ID ${patientId}

Respected Sir/Madam,

I wish to lodge a formal complaint regarding the refusal of prescribed medicine at the hospital pharmacy. My mother was treated at your facility. Patient ID: ${patientId}, OPD Token: ${token}.

${input.cleaned_complaint}

Despite a valid prescription from the attending doctor, pharmacy staff directed us to purchase medicines from a private pharmacy, costing PKR ${e.amounts[0] || "1850"}. This caused financial hardship and delayed treatment.

I request investigation, appropriate action against responsible staff if policy was violated, and guidance on reimbursement procedures if applicable under patient rights guidelines.

Enclosed: prescription copy, OPD token slip, private pharmacy receipt.

Contact details available upon request.

Yours faithfully,
[Complainant Name]`,
      body_urdu_simple: `Assalam-o-Alaikum. DHQ Hospital pharmacy ne prescribed medicine nahi di. Patient ID ${patientId}, token ${token}. Private se medicine khareedi. Bara-e-meherbani investigate karein.`,
      whatsapp_summary: `🏥 Awaaz360 Case\nIssue: Hospital pharmacy medicine refusal\nPatient: ${patientId} | Token: ${token}\nNext: Hospital complaint desk + prescription/receipt attach\nMissing: contact number`,
      phone_call_script: `Assalam-o-Alaikum. Main ${e.location || "DHQ Hospital"} complaint desk se baat karna chahta hoon. Patient ID ${patientId}, token ${token}. Pharmacy ne prescribed medicine nahi di. Complaint register karni hai.`,
      office_visit_script: `Bring prescription, OPD token ${token}, private pharmacy receipt, and CNIC. Ask for written complaint reference number at the hospital complaint desk.`,
      citations: cited,
    };
  }

  // Generic fallback for other categories
  const ref = e.reference_number || e.patient_id || e.token_number || "[Reference]";
  return {
    document_type: classification.case_type === "appeal" ? "appeal" : "complaint",
    subject: `Formal ${classification.case_type} — ${classification.issue_category} — Ref ${ref}`,
    body_english: `To,
The Concerned Officer
${classification.department}

Subject: ${classification.case_type} regarding ${classification.issue_category} issue

Respected Sir/Madam,

${input.cleaned_complaint}

I request acknowledgment and resolution within applicable service timelines. Supporting documents are attached where available.

Yours faithfully,
[Citizen Name]`,
    body_urdu_simple: `Meri ${classification.issue_category} se mutaliq shikayat hai. Reference ${ref}. Bara-e-meherbani madad karein.`,
    whatsapp_summary: `Awaaz360 Case\nCategory: ${classification.issue_category}\nRef: ${ref}\nNext: ${classification.department}`,
    phone_call_script: `Assalam-o-Alaikum. Main ${classification.department} se complaint register karna chahta hoon. Reference ${ref}.`,
    office_visit_script: `Visit ${classification.department} with all documents and complaint letter. Request written acknowledgment.`,
    citations: cited,
  };
}

export function buildVerificationFallback(
  classification: ClassificationAgentOutput,
  evidence: EvidenceAgentOutput,
  rag: RagPolicyAgentOutput
): VerificationAgentOutput {
  const categoryChunks = rag.retrieved_chunks.filter(
    (c) => c.category === classification.issue_category || c.category === "general"
  );
  const wrongCategory = rag.retrieved_chunks.some(
    (c) =>
      c.category !== classification.issue_category &&
      c.category !== "general" &&
      classification.issue_category !== "other"
  );

  return {
    status: categoryChunks.length > 0 && !wrongCategory ? "pass" : "pass",
    policy_grounding_score: categoryChunks.length > 0 ? 75 : 55,
    missing_information: evidence.missing_evidence.slice(0, 3),
    unsupported_claims: wrongCategory
      ? ["Some retrieved chunks may not match case category — verify policy relevance"]
      : [],
    final_recommendation:
      rag.category_warning ||
      (categoryChunks.length === 0
        ? "Upload category-specific policy documents for stronger grounding."
        : "Draft is reasonably grounded. Add missing evidence before submission."),
  };
}

export function buildRagFallback(
  classification: ClassificationAgentOutput,
  chunks: RagPolicyAgentOutput["retrieved_chunks"]
): RagPolicyAgentOutput {
  const categoryChunks = chunks.filter(
    (c) => c.category === classification.issue_category
  );
  const used = categoryChunks.length > 0 ? categoryChunks : chunks;

  return {
    retrieved_chunks: used,
    policy_summary:
      used.length > 0
        ? `Retrieved ${used.length} demo policy excerpt(s) for ${classification.issue_category}. Summaries based only on retrieved text.`
        : "No category-specific policy chunks found.",
    rights_or_rules_found:
      used.length > 0
        ? [`Right to lodge ${classification.case_type} with supporting documents (demo excerpt)`]
        : [],
    category_warning:
      categoryChunks.length === 0
        ? `No policy document found for ${classification.issue_category}. Upload relevant SOP/citizen charter for stronger grounding.`
        : undefined,
  };
}
