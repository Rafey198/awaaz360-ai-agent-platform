import fs from "fs";
import path from "path";
import { chunkDocument } from "@/lib/rag/chunker";
import { vectorStore } from "@/lib/rag/vectorStore";

const DEMO_FILES = [
  // Electricity
  {
    filename: "electricity-complaint-procedure.txt",
    source: "NEPRA Complaint Procedure (Demo)",
    prefix: "nepra",
    category: "electricity",
  },
  {
    filename: "consumer-complaint-sop.txt",
    source: "Electricity Consumer Complaint SOP (Demo)",
    prefix: "sop",
    category: "electricity",
  },
  {
    filename: "citizen-charter-sample.txt",
    source: "Citizen Charter — Electricity (Demo)",
    prefix: "charter",
    category: "electricity",
  },
  {
    filename: "complaint-template.txt",
    source: "Complaint Template — Disconnection (Demo)",
    prefix: "template",
    category: "electricity",
  },
  // Health
  {
    filename: "hospital-patient-rights.txt",
    source: "Public Hospital Patient Rights (Demo)",
    prefix: "health_rights",
    category: "health",
  },
  {
    filename: "hospital-complaint-sop.txt",
    source: "Hospital Complaint SOP — Medicine Refusal (Demo)",
    prefix: "health_sop",
    category: "health",
  },
  {
    filename: "district-health-escalation.txt",
    source: "District Health Escalation (Demo)",
    prefix: "health_esc",
    category: "health",
  },
  {
    filename: "medicine-refusal-template.txt",
    source: "Medicine Refusal Complaint Template (Demo)",
    prefix: "health_tpl",
    category: "health",
  },
  // Water
  {
    filename: "water-quality-charter.txt",
    source: "Water Quality Citizen Charter (Demo)",
    prefix: "water_charter",
    category: "water",
  },
  {
    filename: "water-escalation-sop.txt",
    source: "Municipal Water Escalation SOP (Demo)",
    prefix: "water_esc",
    category: "water",
  },
  // NADRA
  {
    filename: "nadra-cnic-delay.txt",
    source: "NADRA CNIC Delay Complaint (Demo)",
    prefix: "nadra_delay",
    category: "nadra",
  },
  {
    filename: "nadra-escalation-sop.txt",
    source: "NADRA Escalation SOP (Demo)",
    prefix: "nadra_esc",
    category: "nadra",
  },
  // Education
  {
    filename: "scholarship-appeal-template.txt",
    source: "Scholarship Appeal Template (Demo)",
    prefix: "edu_appeal",
    category: "education",
  },
  {
    filename: "certificate-delay-sop.txt",
    source: "Certificate Delay SOP (Demo)",
    prefix: "edu_cert",
    category: "education",
  },
  // Telecom
  {
    filename: "telecom-consumer-charter.txt",
    source: "Telecom Consumer Charter (Demo)",
    prefix: "telecom_charter",
    category: "telecom",
  },
  {
    filename: "telecom-escalation-sop.txt",
    source: "Telecom Escalation SOP (Demo)",
    prefix: "telecom_esc",
    category: "telecom",
  },
  {
    filename: "telecom-complaint-template.txt",
    source: "Telecom Complaint Template (Demo)",
    prefix: "telecom_tpl",
    category: "telecom",
  },
];

let initialized = false;

export function initializeDemoDocuments(): void {
  if (initialized && vectorStore.count() > 0) return;

  const dataDir = path.join(process.cwd(), "data", "demo-documents");
  const allChunks = [];

  for (const file of DEMO_FILES) {
    const filePath = path.join(dataDir, file.filename);
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, "utf-8");
      const chunks = chunkDocument(
        file.source,
        content,
        file.prefix,
        file.category
      );
      allChunks.push(...chunks);
    }
  }

  if (allChunks.length > 0) {
    vectorStore.setChunks(allChunks);
    initialized = true;
  }
}

export function getDemoDocumentList() {
  return DEMO_FILES.map((f) => ({
    filename: f.filename,
    source: f.source,
    category: f.category,
    label: "Demo policy excerpt",
  }));
}

export function rebuildChunksFromStore() {
  initialized = false;
  vectorStore.clear();
  initializeDemoDocuments();
  return vectorStore.getAll();
}
