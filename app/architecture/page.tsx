import { ArchitectureDiagram } from "@/components/architecture/ArchitectureDiagram";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ArchitecturePage() {
  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Architecture</h1>
        <p className="text-sm text-slate-400 mt-1">
          Multi-agent orchestration with RAG policy retrieval
        </p>
      </div>

      <ArchitectureDiagram />

      <div className="grid gap-6 mt-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">RAG — Policy Retrieval</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-400 space-y-2">
            <p>
              Demo policy excerpts are chunked (~800 tokens, 180 overlap) and stored
              in an in-memory vector store. Retrieval uses keyword scoring with
              relevance ranking — top 5 chunks fed to the RAG Policy Agent.
            </p>
            <p>
              The agent summarizes only retrieved content. No hallucinated policy claims.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Case Readiness Score</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-400 space-y-2">
            <p>Scored out of 100 across five dimensions:</p>
            <ul className="space-y-1">
              <li>• Identity / Contact — 20 pts</li>
              <li>• Issue Clarity — 20 pts</li>
              <li>• Evidence Strength — 30 pts</li>
              <li>• Policy Support — 20 pts</li>
              <li>• Escalation Readiness — 10 pts</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Demo Mode</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-400">
            <p>
              When enabled (UI toggle or DEMO_MODE=true), the system uses pre-saved
              responses with full agent trace animation. Works without any API key —
              ideal for hackathon judging and offline demos.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">AI Provider</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-400">
            <p>
              Gemini 2.0 Flash (default) via Google GenAI SDK. Optional xAI/Grok
              provider with automatic Gemini fallback. Low temperature JSON mode
              with Zod validation and single retry.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-8 border-cyan-500/20">
        <CardHeader>
          <CardTitle>90-Second Pitch</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-slate-300 leading-relaxed">
          <p>
            Awaaz360 is not a complaint chatbot. It is an AI case-building engine.
            In Pakistan, citizens often know their problem but not the department,
            evidence, rules, format, or escalation path. Awaaz360 takes messy input
            — voice, text, image, or document — and turns it into a verified case
            file. Multiple agents extract facts, read documents, retrieve policy
            chunks, check evidence, plan next steps, draft the complaint, and verify
            the final result. The output is traceable, policy-backed, and ready to
            submit.
          </p>
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>4-Minute Demo Script</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-slate-400 space-y-4">
          <div>
            <p className="text-cyan-400 font-medium">Minute 0–1: Problem</p>
            <p>&quot;Citizens usually know the problem, but not the department, evidence, policy, format, or escalation path.&quot;</p>
          </div>
          <div>
            <p className="text-cyan-400 font-medium">Minute 1–2: Demo Input</p>
            <p className="font-mono text-slate-300 text-xs mt-1">
              &quot;Mera bill paid hai lekin connection 8 din se cut hai. Reference number 123456. Area Gulshan-e-Iqbal.&quot;
            </p>
            <p className="mt-1">Show agents: Input → OCR → Classification → RAG → Evidence → Planner → Drafting → Verification</p>
          </div>
          <div>
            <p className="text-cyan-400 font-medium">Minute 2–3: Results</p>
            <p>Policy chunks, evidence checklist, readiness score 78/100</p>
          </div>
          <div>
            <p className="text-cyan-400 font-medium">Minute 3–4: Output</p>
            <p>Complaint draft, WhatsApp summary, verification pass, export JSON/TXT/PDF</p>
            <p className="mt-2 text-emerald-400">&quot;This is not just a chatbot. It is a traceable civic case-building workflow.&quot;</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
