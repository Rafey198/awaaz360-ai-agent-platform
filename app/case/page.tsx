"use client";

import { useState, useCallback, Suspense, useMemo, useRef } from "react";
import { useSearchParams } from "next/navigation";
import type { CaseState, AgentTraceEntry, UploadedDocument, FollowUpAnswer } from "@/lib/schemas/agentSchemas";
import { CaseInput } from "@/components/case/CaseInput";
import { AgentTrace } from "@/components/case/AgentTrace";
import { CaseSummary } from "@/components/case/CaseSummary";
import { CaseReadinessScore } from "@/components/case/CaseReadinessScore";
import { RagChunks } from "@/components/case/RagChunks";
import { EvidenceChecklist } from "@/components/case/EvidenceChecklist";
import { ActionPlan } from "@/components/case/ActionPlan";
import { DraftOutput } from "@/components/case/DraftOutput";
import { VerificationPanel } from "@/components/case/VerificationPanel";
import { ExportButtons } from "@/components/case/ExportButtons";
import { ProcessingModeBanner } from "@/components/case/ProcessingModeBanner";
import { DocumentExtractionPanel } from "@/components/case/DocumentExtractionPanel";
import { RawStateViewer } from "@/components/case/RawStateViewer";
import { EvidenceUploadWizard } from "@/components/case/EvidenceUploadWizard";
import { FollowUpQuestions } from "@/components/case/FollowUpQuestions";
import { PrivacyPanel } from "@/components/case/PrivacyPanel";
import { CaseTimeline } from "@/components/case/CaseTimeline";
import { QualityGates } from "@/components/case/QualityGates";
import { BeforeAfterCase } from "@/components/case/BeforeAfterCase";
import { RiskRadarPanel } from "@/components/case/RiskRadarPanel";
import { ResolutionSimulatorPanel } from "@/components/case/ResolutionSimulatorPanel";
import { CounterArguments } from "@/components/case/CounterArguments";
import { CaseConnectionMap } from "@/components/case/CaseConnectionMap";
import { UploadedFilesList } from "@/components/case/UploadedFilesList";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";
import {
  ELECTRICITY_DEMO_COMPLAINT,
  type TestScenario,
} from "@/lib/constants/testScenarios";
import { detectCategoryFromText } from "@/lib/utils/ruleBasedAgents";
import { getEvidenceRequirements } from "@/lib/evidence/evidenceRequirements";
import { matchEvidenceToFiles } from "@/lib/evidence/evidenceMatcher";
import { saveCaseForPitch } from "@/lib/civic/accountabilityPassport";
import Link from "next/link";
import { Presentation } from "lucide-react";
import { Button } from "@/components/ui/button";

const AGENT_NAMES = [
  "Input Agent",
  "Classification Agent",
  "Evidence Requirement Agent",
  "OCR/Document Agent",
  "RAG Policy Agent",
  "Evidence Agent",
  "Follow-Up Question Agent",
  "Resolution Planner Agent",
  "Drafting Agent",
  "Verification Agent",
  "Resolution Simulator Agent",
  "Counter-Argument Agent",
];

type TabId =
  | "input"
  | "evidence"
  | "map"
  | "agents"
  | "casepack"
  | "risk"
  | "export"
  | "json";

function CaseBuilderContent() {
  const searchParams = useSearchParams();
  const fileRef = useRef<HTMLInputElement>(null);
  const [demoMode, setDemoMode] = useState(
    () => searchParams.get("demo") === "true"
  );
  const [complaint, setComplaint] = useState("");
  const [area, setArea] = useState("");
  const [voiceTranscript, setVoiceTranscript] = useState("");
  const [followUpAnswers, setFollowUpAnswers] = useState<FollowUpAnswer[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [demoNotice, setDemoNotice] = useState<string | null>(null);
  const [caseState, setCaseState] = useState<CaseState | null>(null);
  const [processingMode, setProcessingMode] = useState<"live" | "demo" | null>(null);
  const [animatedTrace, setAnimatedTrace] = useState<AgentTraceEntry[]>([]);
  const [activeAgentIndex, setActiveAgentIndex] = useState(-1);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedDocument[]>([]);
  const [activeTab, setActiveTab] = useState<TabId>("input");

  const previewCategory = useMemo(
    () => detectCategoryFromText(complaint || voiceTranscript),
    [complaint, voiceTranscript]
  );
  const previewRequirements = useMemo(
    () => getEvidenceRequirements(previewCategory, complaint),
    [previewCategory, complaint]
  );
  const previewMatching = useMemo(
    () =>
      matchEvidenceToFiles(
        previewRequirements,
        uploadedFiles,
        { documents: [], combined_summary: "" },
        previewCategory
      ),
    [previewRequirements, uploadedFiles, previewCategory]
  );

  const animateTrace = useCallback((fullState: CaseState) => {
    const fullTrace = fullState.trace;
    setAnimatedTrace([]);
    setActiveAgentIndex(0);
    setCaseState({ ...fullState, trace: [] });

    let index = 0;
    const interval = setInterval(() => {
      if (index < fullTrace.length) {
        setAnimatedTrace((prev) => [
          ...prev,
          { ...fullTrace[index], status: "done" as const },
        ]);
        setActiveAgentIndex(index + 1);
        index++;
      } else {
        clearInterval(interval);
        setActiveAgentIndex(-1);
        setCaseState(fullState);
        saveCaseForPitch(fullState);
        setActiveTab("casepack");
      }
    }, 450);

    return () => clearInterval(interval);
  }, []);

  const buildUploadedPayload = useCallback(() => {
    return uploadedFiles.map((f) => ({
      id: f.id,
      filename: f.filename,
      mimeType: f.mimeType,
      size: f.size,
      extractedText: f.extractedText || f.content || "",
    }));
  }, [uploadedFiles]);

  const processCase = useCallback(
    async (override?: { complaint?: string; demo?: boolean }) => {
      const text = override?.complaint ?? complaint;
      const useDemo = override?.demo ?? demoMode;
      if (!text.trim() && !voiceTranscript.trim()) return;

      setLoading(true);
      setError(null);
      setDemoNotice(null);
      setCaseState(null);
      setAnimatedTrace([]);
      setProcessingMode(useDemo ? "demo" : "live");

      const pendingTrace: AgentTraceEntry[] = AGENT_NAMES.map((name) => ({
        agent: name,
        status: "pending",
        summary: "Waiting...",
        timestamp: new Date().toISOString(),
      }));
      setAnimatedTrace(pendingTrace);
      setActiveAgentIndex(0);
      setActiveTab("agents");

      const inputSource: "typed" | "voice" | "mixed" =
        voiceTranscript && complaint
          ? "mixed"
          : voiceTranscript
          ? "voice"
          : "typed";

      try {
        const res = await fetch("/api/process", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            complaint: text,
            voiceTranscript: voiceTranscript || undefined,
            location: area || undefined,
            uploadedDocuments: buildUploadedPayload(),
            followUpAnswers,
            demoMode: useDemo,
            inputSource,
            voiceLanguage: "auto",
          }),
        });

        const data = await res.json();

        if (!res.ok) {
          setError(
            data.error ||
              "Gemini API key is missing. Enable Demo Mode or add GEMINI_API_KEY in .env.local."
          );
          setAnimatedTrace([]);
          setProcessingMode(null);
          return;
        }

        setDemoNotice(data.demoNotice || null);
        setProcessingMode(data.processingMode || (useDemo ? "demo" : "live"));
        animateTrace(data.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Network error");
        setAnimatedTrace([]);
        setProcessingMode(null);
      } finally {
        setLoading(false);
      }
    },
    [complaint, voiceTranscript, area, demoMode, buildUploadedPayload, followUpAnswers, animateTrace]
  );

  const handleLoadDemo = () => {
    setComplaint(ELECTRICITY_DEMO_COMPLAINT);
    setArea("Gulshan-e-Iqbal");
    setDemoMode(true);
    setUploadedFiles([
      {
        id: "demo_bill",
        filename: "test_electricity_bill.png",
        mimeType: "image/png",
        size: 1024,
        extractedText:
          "Electricity Bill - Consumer Ref: 123456 - Amount: Rs 4,850 - Status: PAID",
      },
    ]);
    processCase({ complaint: ELECTRICITY_DEMO_COMPLAINT, demo: true });
  };

  const handleScenarioSelect = (scenario: TestScenario) => {
    setComplaint(scenario.complaint);
    setArea(scenario.location);
    setVoiceTranscript("");
    if (scenario.sampleFiles) {
      setUploadedFiles(
        scenario.sampleFiles.map((f, i) => ({
          id: `scenario_${scenario.id}_${i}`,
          filename: f.filename,
          mimeType: f.filename.endsWith(".png") ? "image/png" : "text/plain",
          extractedText: f.extractedText,
        }))
      );
    } else {
      setUploadedFiles([]);
    }
  };

  const handleFilesSelected = async (files: File[]) => {
    const newDocs: UploadedDocument[] = [];

    for (const file of files) {
      const id = `file_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      let extractedText = "";
      let previewUrl: string | undefined;

      if (file.type === "text/plain" || file.name.endsWith(".txt")) {
        extractedText = await file.text();
      } else if (file.type.startsWith("image/")) {
        previewUrl = URL.createObjectURL(file);
        extractedText = `[Image: ${file.name}]`;
      } else {
        extractedText = `[File: ${file.name}]`;
      }

      newDocs.push({
        id,
        filename: file.name,
        mimeType: file.type,
        size: file.size,
        extractedText,
        previewUrl,
      });
    }

    setUploadedFiles((prev) => [...prev, ...newDocs]);

    const formData = new FormData();
    files.forEach((f) => formData.append("files", f));
    try {
      await fetch("/api/upload", { method: "POST", body: formData });
    } catch {
      // optional RAG upload
    }
  };

  const handleRemoveFile = (id: string) => {
    setUploadedFiles((prev) => {
      const removed = prev.find((f) => f.id === id);
      if (removed?.previewUrl) URL.revokeObjectURL(removed.previewUrl);
      return prev.filter((f) => f.id !== id);
    });
  };

  const handleFollowUpAnswer = (questionId: string, answer: string) => {
    setFollowUpAnswers((prev) => {
      const existing = prev.find((a) => a.question_id === questionId);
      if (existing) {
        return prev.map((a) =>
          a.question_id === questionId ? { ...a, answer } : a
        );
      }
      return [...prev, { question_id: questionId, answer }];
    });
  };

  const displayTrace = loading
    ? animatedTrace.map((t, i) => ({
        ...t,
        status: (i < activeAgentIndex
          ? "done"
          : i === activeAgentIndex
          ? "running"
          : "pending") as AgentTraceEntry["status"],
      }))
    : caseState?.trace || animatedTrace;

  const tabs: { id: TabId; label: string }[] = [
    { id: "input", label: "Input" },
    { id: "evidence", label: "Evidence" },
    { id: "map", label: "Connection Map" },
    { id: "agents", label: "Agents" },
    { id: "casepack", label: "Case Pack" },
    { id: "risk", label: "Risk & Simulation" },
    { id: "export", label: "Export" },
    { id: "json", label: "Raw JSON" },
  ];

  const requirements = caseState?.evidence_requirements || previewRequirements;
  const matching = caseState?.evidence_matching || previewMatching;
  const category = caseState?.classification?.issue_category || previewCategory;

  const mapProps = {
    caseState: caseState && !loading ? caseState : null,
    complaint: complaint || voiceTranscript,
    uploadedFiles,
    category,
  };

  return (
    <div className="p-4 lg:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">AI Civic Case Builder</h1>
        <p className="text-sm text-slate-400 mt-1">
          Understand → Evidence → Policy → Draft → Verify → Export
        </p>
      </div>

      <ProcessingModeBanner
        mode={processingMode}
        loading={loading}
        notice={demoNotice}
      />

      {error && (
        <Card className="mb-6 border-red-500/30">
          <CardContent className="flex items-center gap-3 p-4">
            <AlertTriangle className="h-5 w-5 text-red-400 shrink-0" />
            <p className="text-sm text-red-200">{error}</p>
          </CardContent>
        </Card>
      )}

      <div className="mb-4 flex flex-wrap gap-2 border-b border-slate-800 pb-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-lg px-3 py-1.5 text-sm transition-colors ${
              activeTab === tab.id
                ? "bg-cyan-500/20 text-cyan-300"
                : "text-slate-500 hover:text-slate-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {activeTab !== "map" && <CaseConnectionMap {...mapProps} />}

        {activeTab === "input" && (
          <CaseInput
            complaint={complaint}
            area={area}
            voiceTranscript={voiceTranscript}
            demoMode={demoMode}
            loading={loading}
            uploadedFiles={uploadedFiles}
            onComplaintChange={setComplaint}
            onAreaChange={setArea}
            onVoiceTranscript={setVoiceTranscript}
            onDemoModeChange={setDemoMode}
            onRun={() => processCase()}
            onLoadDemo={handleLoadDemo}
            onScenarioSelect={handleScenarioSelect}
            onFilesSelected={handleFilesSelected}
            onRemoveFile={handleRemoveFile}
          />
        )}

        {activeTab === "evidence" && (
          <div className="space-y-6">
            <EvidenceUploadWizard
              category={category}
              requirements={requirements}
              matching={matching}
              uploadedFiles={uploadedFiles}
              onUploadClick={() => fileRef.current?.click()}
            />
            <input
              ref={fileRef}
              type="file"
              multiple
              accept="image/*,.pdf,.txt"
              className="hidden"
              onChange={(e) => {
                const files = Array.from(e.target.files || []);
                if (files.length) handleFilesSelected(files);
                e.target.value = "";
              }}
            />
            <UploadedFilesList files={uploadedFiles} onRemove={handleRemoveFile} />
            {caseState?.ocr && <DocumentExtractionPanel ocr={caseState.ocr} />}
            {!caseState?.ocr && (
              <p className="text-sm text-slate-500">
                Run agents to extract fields from uploaded documents.
              </p>
            )}
            <FollowUpQuestions
              questions={caseState?.follow_up_questions || undefined}
              answers={followUpAnswers}
              onAnswerChange={handleFollowUpAnswer}
            />
          </div>
        )}

        {activeTab === "map" && <CaseConnectionMap {...mapProps} />}

        {activeTab === "agents" && (
          <div className="grid gap-6 xl:grid-cols-[1fr_400px]">
            <div>
              {caseState && <RawStateViewer state={caseState} compact />}
              {!caseState && !loading && (
                <p className="text-slate-500">Run the pipeline to see agent outputs.</p>
              )}
            </div>
            <AgentTrace
              trace={displayTrace}
              activeIndex={loading ? activeAgentIndex : -1}
              isRunning={loading}
            />
          </div>
        )}

        {activeTab === "casepack" && caseState && !loading && (
          <div className="space-y-6">
            <BeforeAfterCase state={caseState} />
            <CaseSummary state={caseState} />
            {caseState.score && <CaseReadinessScore score={caseState.score} />}
            <QualityGates gates={caseState.quality_gates} />
            {caseState.rag && (
              <RagChunks
                chunks={caseState.rag.retrieved_chunks}
                draft={caseState.draft}
                rag={caseState.rag}
              />
            )}
            {caseState.evidence && <EvidenceChecklist evidence={caseState.evidence} />}
            {caseState.plan && <ActionPlan plan={caseState.plan} />}
            {caseState.draft && <DraftOutput draft={caseState.draft} />}
            {caseState.verification && (
              <VerificationPanel verification={caseState.verification} />
            )}
            <CaseTimeline timeline={caseState.timeline} />
            <PrivacyPanel privacy={caseState.privacy} caseState={caseState} />
          </div>
        )}

        {activeTab === "casepack" && !caseState && (
          <p className="text-slate-500">Build a case from the Input tab first.</p>
        )}

        {activeTab === "risk" && caseState && !loading && (
          <div className="space-y-6">
            <RiskRadarPanel risk={caseState.risk_radar} />
            <ResolutionSimulatorPanel simulation={caseState.resolution_simulator} />
            <CounterArguments counter={caseState.counter_arguments} />
          </div>
        )}

        {activeTab === "risk" && !caseState && (
          <p className="text-slate-500">Run agents to see Risk Radar and simulations.</p>
        )}

        {activeTab === "export" && caseState && (
          <div className="space-y-6">
            <ExportButtons state={caseState} />
            <Button asChild variant="secondary" className="w-full sm:w-auto">
              <Link href="/pitch">
                <Presentation className="h-4 w-4" />
                Open Judge Pitch Studio with this case
              </Link>
            </Button>
          </div>
        )}

        {activeTab === "export" && !caseState && (
          <p className="text-slate-500">Complete a case to export.</p>
        )}

        {activeTab === "json" && caseState && <RawStateViewer state={caseState} />}
        {activeTab === "json" && !caseState && (
          <p className="text-slate-500">No case state yet.</p>
        )}
      </div>
    </div>
  );
}

export default function CasePage() {
  return (
    <Suspense fallback={<div className="p-8 text-slate-400">Loading...</div>}>
      <CaseBuilderContent />
    </Suspense>
  );
}
