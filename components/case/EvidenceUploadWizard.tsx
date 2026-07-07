"use client";

import { Upload, CheckCircle2, AlertCircle, Circle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type {
  EvidenceRequirementOutput,
  EvidenceMatchingOutput,
  IssueCategory,
  UploadedDocument,
} from "@/lib/schemas/agentSchemas";
import { buildWizardItems } from "@/lib/evidence/evidenceRequirements";

interface EvidenceUploadWizardProps {
  category?: IssueCategory;
  requirements?: EvidenceRequirementOutput;
  matching?: EvidenceMatchingOutput;
  uploadedFiles: UploadedDocument[];
  onUploadClick: () => void;
}

export function EvidenceUploadWizard({
  category,
  requirements,
  matching,
  uploadedFiles,
  onUploadClick,
}: EvidenceUploadWizardProps) {
  if (!requirements) {
    return (
      <Card>
        <CardContent className="p-6 text-sm text-slate-500">
          Enter a complaint or select a scenario to see required evidence checklist.
        </CardContent>
      </Card>
    );
  }

  const items = buildWizardItems(requirements, matching);
  const completion = matching?.evidence_completion_percent ?? 0;

  const statusIcon = (item: (typeof items)[0]) => {
    if (item.uploaded || item.matchedFileIds.length > 0)
      return <CheckCircle2 className="h-4 w-4 text-emerald-400" />;
    if (item.required) return <AlertCircle className="h-4 w-4 text-red-400" />;
    return <Circle className="h-4 w-4 text-amber-400" />;
  };

  const statusColor = (item: (typeof items)[0]) => {
    if (item.uploaded || item.matchedFileIds.length > 0) return "border-emerald-500/30 bg-emerald-500/5";
    if (item.required) return "border-red-500/20 bg-red-500/5";
    return "border-amber-500/20 bg-amber-500/5";
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Evidence Upload Wizard</CardTitle>
        <div className="flex flex-wrap gap-2 mt-2">
          <Badge>{category || requirements.case_category}</Badge>
          <Badge variant="default">{completion}% required complete</Badge>
          <Badge variant="muted">{uploadedFiles.length} file(s) uploaded</Badge>
        </div>
        <Progress value={completion} className="mt-3" />
      </CardHeader>
      <CardContent className="space-y-3">
        {requirements.privacy_warnings.map((w) => (
          <p key={w} className="text-xs text-amber-400 border border-amber-500/20 rounded p-2">
            ⚠ {w}
          </p>
        ))}

        {items.map((item) => (
          <div
            key={item.id}
            className={`rounded-lg border p-3 ${statusColor(item)}`}
          >
            <div className="flex items-start gap-2">
              {statusIcon(item)}
              <div className="flex-1">
                <div className="flex flex-wrap gap-2 items-center">
                  <span className="text-sm font-medium text-slate-200">{item.label}</span>
                  <Badge variant={item.required ? "error" : "warning"} className="text-[10px]">
                    {item.required ? "Required" : "Recommended"}
                  </Badge>
                  {(item.uploaded || item.matchedFileIds.length > 0) && (
                    <Badge variant="success" className="text-[10px]">Uploaded</Badge>
                  )}
                </div>
                <p className="text-xs text-slate-400 mt-1">{item.description}</p>
                <p className="text-xs text-red-300/70 mt-1">Risk if missing: {item.riskIfMissing}</p>
              </div>
            </div>
          </div>
        ))}

        {matching && matching.missing_required.length > 0 && (
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-3 text-sm text-amber-200">
            You uploaded {uploadedFiles.length} file(s). Still missing:{" "}
            {matching.missing_required.join(", ")}. These will strengthen your case.
          </div>
        )}

        <Button variant="secondary" onClick={onUploadClick} className="w-full">
          <Upload className="h-4 w-4" /> Upload Multiple Files
        </Button>
      </CardContent>
    </Card>
  );
}
