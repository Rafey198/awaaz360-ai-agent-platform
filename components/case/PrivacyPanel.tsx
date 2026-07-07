"use client";

import { useState } from "react";
import { Shield, Copy, Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import type { PrivacyOutput, CaseState } from "@/lib/schemas/agentSchemas";
import { redactCaseState } from "@/lib/privacy/redactor";
import { buildCaseJsonExport, downloadFile } from "@/lib/utils/exportUtils";

interface PrivacyPanelProps {
  privacy?: PrivacyOutput;
  caseState?: CaseState;
}

export function PrivacyPanel({ privacy, caseState }: PrivacyPanelProps) {
  const [opts, setOpts] = useState(
    privacy?.redaction_options || {
      mask_cnic: true,
      mask_phone: true,
      mask_patient_id: true,
      mask_reference: false,
    }
  );
  const [copied, setCopied] = useState(false);

  if (!privacy) return null;

  const exportRedacted = () => {
    if (!caseState) return;
    const redacted = redactCaseState(caseState, opts);
    downloadFile(
      buildCaseJsonExport(redacted),
      `awaaz360-redacted-${caseState.case_id}.json`,
      "application/json"
    );
  };

  const copyRedacted = async () => {
    if (!caseState) return;
    const redacted = redactCaseState(caseState, opts);
    await navigator.clipboard.writeText(buildCaseJsonExport(redacted));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="border-purple-500/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Shield className="h-5 w-5 text-purple-400" />
          Privacy & Redaction
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {privacy.sensitive_items.length === 0 ? (
          <p className="text-sm text-slate-400">No sensitive patterns detected.</p>
        ) : (
          <>
            <p className="text-sm text-amber-300">Sensitive Info Detected</p>
            <div className="space-y-2">
              {privacy.sensitive_items.map((item, i) => (
                <div key={i} className="flex justify-between text-xs border border-slate-800 rounded p-2">
                  <Badge variant="muted">{item.type}</Badge>
                  <span className="text-slate-500">{item.value}</span>
                  <span className="text-emerald-400">{item.masked}</span>
                </div>
              ))}
            </div>
          </>
        )}

        <div className="grid gap-2 sm:grid-cols-2">
          {(
            [
              ["mask_cnic", "Mask CNIC"],
              ["mask_phone", "Mask phone"],
              ["mask_patient_id", "Mask patient ID / token"],
              ["mask_reference", "Mask reference numbers"],
            ] as const
          ).map(([key, label]) => (
            <div key={key} className="flex items-center justify-between rounded border border-slate-800 p-2">
              <span className="text-xs text-slate-400">{label}</span>
              <Switch
                checked={opts[key]}
                onCheckedChange={(v) => setOpts({ ...opts, [key]: v })}
              />
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={exportRedacted} disabled={!caseState}>
            Export Redacted JSON
          </Button>
          <Button variant="outline" size="sm" onClick={copyRedacted} disabled={!caseState}>
            {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            Copy Redacted
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
