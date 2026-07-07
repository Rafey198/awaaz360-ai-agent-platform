import type { CaseState, UploadedDocument } from "@/lib/schemas/agentSchemas";
import type { IssueCategory } from "@/lib/schemas/agentSchemas";

export type MapNodeType =
  | "input"
  | "agent"
  | "evidence"
  | "policy"
  | "output"
  | "risk"
  | "passport";

export type MapNodeStatus = "done" | "active" | "pending" | "missing" | "warning";

export interface ConnectionMapNode {
  id: string;
  label: string;
  sublabel?: string;
  type: MapNodeType;
  status: MapNodeStatus;
  x: number;
  y: number;
}

export interface ConnectionMapEdge {
  id: string;
  from: string;
  to: string;
  label?: string;
  animated?: boolean;
}

export interface CaseConnectionMapData {
  nodes: ConnectionMapNode[];
  edges: ConnectionMapEdge[];
  summary: string;
  category?: IssueCategory;
}

function node(
  id: string,
  label: string,
  type: MapNodeType,
  status: MapNodeStatus,
  x: number,
  y: number,
  sublabel?: string
): ConnectionMapNode {
  return { id, label, sublabel, type, status, x, y };
}

function edge(from: string, to: string, label?: string, animated = false): ConnectionMapEdge {
  return { id: `${from}->${to}`, from, to, label, animated };
}

export function buildPreviewConnectionMap(
  complaint: string,
  uploadedFiles: UploadedDocument[],
  category: IssueCategory
): CaseConnectionMapData {
  const hasInput = complaint.trim().length > 0;
  const fileNodes = uploadedFiles.slice(0, 4).map((f, i) =>
    node(
      `file_${f.id}`,
      f.filename.length > 18 ? f.filename.slice(0, 16) + "…" : f.filename,
      "evidence",
      "active",
      80 + i * 120,
      40,
      "upload"
    )
  );

  const nodes: ConnectionMapNode[] = [
    node("citizen", "Citizen Input", "input", hasInput ? "done" : "pending", 280, 40, category),
    ...fileNodes,
    node("input_agent", "Input Agent", "agent", hasInput ? "active" : "pending", 280, 120),
    node("classify", "Classification", "agent", hasInput ? "active" : "pending", 280, 200, category),
    node("ev_req", "Evidence Req.", "agent", "pending", 140, 280),
    node("ocr", "OCR / Docs", "agent", uploadedFiles.length ? "active" : "pending", 280, 280),
    node("rag", "RAG Policy", "policy", "pending", 420, 280),
    node("evidence", "Evidence Match", "evidence", uploadedFiles.length ? "warning" : "pending", 280, 360),
    node("planner", "Action Plan", "output", "pending", 280, 440),
    node("draft", "Complaint Draft", "output", "pending", 280, 520),
    node("verify", "Verification", "agent", "pending", 280, 600),
    node("risk", "Risk Radar", "risk", "pending", 140, 680),
    node("passport", "Accountability Passport", "passport", "pending", 420, 680),
  ];

  const edges: ConnectionMapEdge[] = [
    edge("citizen", "input_agent", "text/voice", true),
    ...fileNodes.map((f) => edge(f.id, "ocr", "file")),
    edge("input_agent", "classify"),
    edge("classify", "ev_req"),
    edge("classify", "ocr"),
    edge("classify", "rag", category),
    edge("ev_req", "evidence"),
    edge("ocr", "evidence", "extract"),
    edge("rag", "draft", "cite"),
    edge("evidence", "planner"),
    edge("planner", "draft"),
    edge("draft", "verify"),
    edge("verify", "risk"),
    edge("verify", "passport", "seal"),
  ];

  return {
    nodes,
    edges,
    category,
    summary: hasInput
      ? `Preview: ${category} case with ${uploadedFiles.length} file(s) — run agents to activate full map`
      : "Enter a complaint to see how your case connects through the agent pipeline",
  };
}

export function buildCaseConnectionMap(state: CaseState): CaseConnectionMapData {
  const category = state.classification?.issue_category || "other";
  const gates = state.quality_gates || [];
  const gatePass = gates.filter((g) => g.status === "pass").length;
  const matching = state.evidence_matching;
  const missingReq = matching?.missing_required.length ?? 0;

  const fileNodes = state.uploaded_documents.slice(0, 4).map((f, i) => {
    const matched = matching?.matched_evidence.some((m) =>
      m.matched_file_ids.includes(f.id)
    );
    return node(
      `file_${f.id}`,
      f.filename.length > 18 ? f.filename.slice(0, 16) + "…" : f.filename,
      "evidence",
      matched ? "done" : "warning",
      60 + i * 110,
      30,
      matched ? "matched" : "unmatched"
    );
  });

  const policyNodes = (state.rag?.retrieved_chunks.slice(0, 3) || []).map((c, i) =>
    node(
      `policy_${c.chunk_id}`,
      c.chunk_id,
      "policy",
      state.draft?.citations.some((x) => x.chunk_id === c.chunk_id) ? "done" : "active",
      480 + i * 90,
      400,
      "policy"
    )
  );

  const nodes: ConnectionMapNode[] = [
    node("citizen", "Citizen Input", "input", "done", 260, 30, state.input?.language),
    ...fileNodes,
    node("input_agent", "Input Agent", "agent", "done", 260, 110),
    node(
      "classify",
      state.classification?.department.slice(0, 22) || "Classification",
      "agent",
      "done",
      260,
      190,
      category
    ),
    node(
      "ev_req",
      "Evidence Req.",
      "agent",
      missingReq ? "warning" : "done",
      120,
      270,
      `${state.evidence_requirements?.required_evidence.length ?? 0} required`
    ),
    node(
      "ocr",
      `OCR (${state.ocr?.documents.length ?? 0})`,
      "agent",
      (state.ocr?.documents.length ?? 0) > 0 ? "done" : "missing",
      260,
      270
    ),
    node(
      "rag",
      `RAG (${state.rag?.retrieved_chunks.length ?? 0})`,
      "policy",
      (state.rag?.retrieved_chunks.length ?? 0) > 0 ? "done" : "missing",
      400,
      270
    ),
    node(
      "evidence",
      "Evidence Agent",
      "evidence",
      missingReq ? "warning" : "done",
      260,
      350,
      `${matching?.evidence_completion_percent ?? 0}% complete`
    ),
    node(
      "followup",
      "Follow-Up Q",
      "agent",
      state.follow_up_questions?.should_ask ? "active" : "done",
      120,
      430
    ),
    node("planner", "Action Plan", "output", state.plan ? "done" : "pending", 260, 430),
    node("draft", "Draft + Scripts", "output", state.draft ? "done" : "pending", 260, 510),
    ...policyNodes,
    node(
      "verify",
      `Verify (${state.verification?.policy_grounding_score ?? 0}%)`,
      "agent",
      state.verification?.status === "pass" ? "done" : "warning",
      260,
      590
    ),
    node(
      "risk",
      `Risk: ${state.risk_radar?.overall_risk ?? "—"}`,
      "risk",
      state.risk_radar ? "active" : "pending",
      100,
      670
    ),
    node(
      "sim",
      "Resolution Sim.",
      "risk",
      state.resolution_simulator ? "done" : "pending",
      220,
      670
    ),
    node(
      "counter",
      "Counter-Args",
      "risk",
      (state.counter_arguments?.possible_objections.length ?? 0) > 0 ? "done" : "pending",
      340,
      670
    ),
    node(
      "timeline",
      "Timeline",
      "output",
      state.timeline ? "done" : "pending",
      460,
      670
    ),
    node(
      "passport",
      "Passport Seal",
      "passport",
      gatePass >= 5 ? "done" : "warning",
      580,
      670,
      `${gatePass}/${gates.length || 8} gates`
    ),
    node(
      "score",
      `${state.score?.total ?? 0}/100`,
      "output",
      (state.score?.total ?? 0) >= 70 ? "done" : "warning",
      260,
      750,
      state.score?.label
    ),
  ];

  const edges: ConnectionMapEdge[] = [
    edge("citizen", "input_agent", "complaint", true),
    ...fileNodes.map((f) => edge(f.id, "ocr")),
    edge("input_agent", "classify"),
    edge("classify", "ev_req"),
    edge("classify", "ocr"),
    edge("classify", "rag"),
    edge("ev_req", "evidence"),
    edge("ocr", "evidence", "fields"),
    edge("rag", "draft", "policy"),
    ...policyNodes.map((p) => edge(p.id, "draft", "cite")),
    edge("evidence", "planner"),
    edge("followup", "planner", "answers"),
    edge("classify", "followup"),
    edge("planner", "draft"),
    edge("draft", "verify"),
    edge("verify", "risk"),
    edge("verify", "sim"),
    edge("verify", "counter"),
    edge("verify", "timeline"),
    edge("verify", "passport"),
    edge("passport", "score"),
    edge("risk", "score"),
  ];

  return {
    nodes,
    edges,
    category,
    summary: `Live map: ${category} case · ${state.uploaded_documents.length} files · ${state.trace.length} agents · ${state.score?.total ?? 0}/100 readiness`,
  };
}
