"use client";

import { useRef } from "react";
import { Upload, Loader2, Zap, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DemoToggle } from "@/components/case/DemoToggle";
import { ScenarioButtons } from "@/components/case/ScenarioButtons";
import { VoiceInput } from "@/components/case/VoiceInput";
import { UploadedFilesList } from "@/components/case/UploadedFilesList";
import type { UploadedDocument } from "@/lib/schemas/agentSchemas";
import type { TestScenario } from "@/lib/constants/testScenarios";

interface CaseInputProps {
  complaint: string;
  area: string;
  voiceTranscript: string;
  demoMode: boolean;
  loading: boolean;
  uploadedFiles: UploadedDocument[];
  onComplaintChange: (v: string) => void;
  onAreaChange: (v: string) => void;
  onVoiceTranscript: (v: string) => void;
  onDemoModeChange: (v: boolean) => void;
  onRun: () => void;
  onLoadDemo: () => void;
  onScenarioSelect: (scenario: TestScenario) => void;
  onFilesSelected: (files: File[]) => void;
  onRemoveFile: (id: string) => void;
}

export function CaseInput({
  complaint,
  area,
  voiceTranscript,
  demoMode,
  loading,
  uploadedFiles,
  onComplaintChange,
  onAreaChange,
  onVoiceTranscript,
  onDemoModeChange,
  onRun,
  onLoadDemo,
  onScenarioSelect,
  onFilesSelected,
  onRemoveFile,
}: CaseInputProps) {
  const fileRef = useRef<HTMLInputElement>(null);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-cyan-400" />
          Agentic Case Builder
        </CardTitle>
        <p className="text-sm text-slate-400">Citizen Input — text, voice, or documents</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <ScenarioButtons onSelect={onScenarioSelect} disabled={loading} />

        <div>
          <label className="text-xs text-slate-500 mb-1.5 block">Complaint</label>
          <Textarea
            placeholder="Describe your issue in English, Urdu, or Roman Urdu..."
            value={complaint}
            onChange={(e) => onComplaintChange(e.target.value)}
            rows={5}
          />
        </div>

        <VoiceInput
          disabled={loading}
          onTranscript={(text) => {
            onVoiceTranscript(text);
            onComplaintChange(
              complaint ? `${complaint}\n${text}` : text
            );
          }}
        />

        {voiceTranscript && (
          <div className="rounded-lg border border-slate-800 bg-slate-950/50 p-3">
            <p className="text-xs text-slate-500 mb-1">Raw voice transcript</p>
            <p className="text-sm text-slate-300">{voiceTranscript}</p>
          </div>
        )}

        <div>
          <label className="text-xs text-slate-500 mb-1.5 block">City / Area (optional)</label>
          <Input
            placeholder="e.g. Gulshan-e-Iqbal, Rawalpindi"
            value={area}
            onChange={(e) => onAreaChange(e.target.value)}
          />
        </div>

        <div>
          <label className="text-xs text-slate-500 mb-1.5 block">
            Upload documents (multiple images/files)
          </label>
          <div
            className="flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-slate-700 bg-slate-900/40 px-4 py-6 transition-colors hover:border-cyan-500/40"
            onClick={() => fileRef.current?.click()}
          >
            <Upload className="h-8 w-8 text-slate-500 mb-2" />
            <p className="text-sm text-slate-400">
              Click to upload multiple PNG, JPG, TXT, or PDF files
            </p>
            <input
              ref={fileRef}
              type="file"
              multiple
              className="hidden"
              accept=".txt,.pdf,.png,.jpg,.jpeg,.webp,image/*"
              onChange={(e) => {
                const list = e.target.files;
                if (list?.length) onFilesSelected(Array.from(list));
                e.target.value = "";
              }}
            />
          </div>
          <div className="mt-3">
            <UploadedFilesList files={uploadedFiles} onRemove={onRemoveFile} />
          </div>
        </div>

        <DemoToggle enabled={demoMode} onChange={onDemoModeChange} />

        <div className="flex flex-wrap gap-3">
          <Button
            onClick={onRun}
            disabled={loading || (!complaint.trim() && !voiceTranscript.trim())}
            size="lg"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Running Agents...
              </>
            ) : (
              <>
                <Zap className="h-4 w-4" /> Run Awaaz360 Agents
              </>
            )}
          </Button>
          <Button variant="secondary" onClick={onLoadDemo} disabled={loading}>
            Load Electricity Demo
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
