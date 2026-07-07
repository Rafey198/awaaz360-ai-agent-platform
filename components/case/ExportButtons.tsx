"use client";

import { useState } from "react";
import { Download, FileJson, FileText, Copy, Check, FileType, Shield } from "lucide-react";
import type { CaseState } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  buildCaseJsonExport,
  buildComplaintTxtExport,
  downloadFile,
  exportPdf,
} from "@/lib/utils/exportUtils";
import { redactCaseState } from "@/lib/privacy/redactor";

interface ExportButtonsProps {
  state: CaseState;
}

export function ExportButtons({ state }: ExportButtonsProps) {
  const [copied, setCopied] = useState(false);

  const copyWhatsApp = async () => {
    const text = state.draft?.whatsapp_summary || "";
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const redactedOpts = state.privacy?.redaction_options || {
    mask_cnic: true,
    mask_phone: true,
    mask_patient_id: true,
    mask_reference: false,
  };

  const exportRedactedJson = () => {
    const redacted = redactCaseState(state, redactedOpts);
    downloadFile(
      buildCaseJsonExport(redacted),
      `awaaz360-redacted-${state.case_id}.json`,
      "application/json"
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Download className="h-5 w-5 text-cyan-400" />
          Export Verified Case File
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-3">
          <Button
            variant="secondary"
            onClick={() =>
              downloadFile(
                buildCaseJsonExport(state),
                `awaaz360-${state.case_id}.json`,
                "application/json"
              )
            }
          >
            <FileJson className="h-4 w-4" /> Full JSON
          </Button>
          <Button variant="secondary" onClick={exportRedactedJson}>
            <Shield className="h-4 w-4" /> Redacted JSON
          </Button>
          <Button
            variant="secondary"
            onClick={() =>
              downloadFile(
                buildComplaintTxtExport(state),
                `awaaz360-complaint-${state.case_id}.txt`,
                "text/plain"
              )
            }
          >
            <FileText className="h-4 w-4" /> Complaint TXT
          </Button>
          <Button variant="outline" onClick={copyWhatsApp}>
            {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
            Copy WhatsApp Summary
          </Button>
          <Button variant="outline" onClick={() => exportPdf(state)}>
            <FileType className="h-4 w-4" /> Export PDF
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
