"use client";

import type { OcrDocumentAgentOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface DocumentExtractionPanelProps {
  ocr: OcrDocumentAgentOutput;
}

export function DocumentExtractionPanel({ ocr }: DocumentExtractionPanelProps) {
  if (!ocr.documents.length) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Document Intelligence</CardTitle>
        <p className="text-xs text-slate-500">{ocr.combined_summary}</p>
      </CardHeader>
      <CardContent className="space-y-3">
        {ocr.documents.map((doc) => (
          <div
            key={doc.document_id}
            className="rounded-lg border border-slate-800 p-3 space-y-2"
          >
            <div className="flex flex-wrap gap-2">
              <Badge>{doc.document_type}</Badge>
              <span className="text-xs text-slate-400">{doc.filename}</span>
              <Badge variant="default">
                {Math.round(doc.confidence * 100)}% confidence
              </Badge>
              <Badge variant="muted">{doc.extraction_mode}</Badge>
            </div>
            <div className="grid gap-1 sm:grid-cols-2 text-xs">
              {Object.entries(doc.extracted_fields)
                .filter(([, v]) => v && (typeof v !== "object" || (Array.isArray(v) && v.length)))
                .map(([k, v]) => (
                  <div key={k} className="text-slate-400">
                    <span className="text-slate-500">{k}: </span>
                    {Array.isArray(v) ? v.join(", ") : String(v)}
                  </div>
                ))}
            </div>
            {doc.raw_text && (
              <p className="text-[11px] text-slate-500 font-mono truncate">
                {doc.raw_text.slice(0, 120)}
              </p>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
