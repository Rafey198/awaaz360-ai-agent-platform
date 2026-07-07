"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check } from "lucide-react";
import type { DraftingAgentOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface DraftOutputProps {
  draft: DraftingAgentOutput;
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Button variant="ghost" size="sm" onClick={copy}>
      {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
      {label}
    </Button>
  );
}

export function DraftOutput({ draft }: DraftOutputProps) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Complaint Draft</CardTitle>
            <CopyButton text={draft.body_english} label="Copy" />
          </div>
          <p className="text-sm font-medium text-cyan-300 mt-2">{draft.subject}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-xs text-slate-500 mb-2">Body (English)</p>
            <div className="rounded-lg bg-slate-950/60 p-4 text-sm text-slate-300 whitespace-pre-wrap leading-relaxed">
              {draft.body_english}
            </div>
          </div>
          <div>
            <p className="text-xs text-slate-500 mb-2">Urdu / Roman Urdu (Simple)</p>
            <div className="rounded-lg bg-slate-950/60 p-4 text-sm text-slate-300">
              {draft.body_urdu_simple}
            </div>
          </div>
          {draft.citations.length > 0 && (
            <div>
              <p className="text-xs text-slate-500 mb-2">Citations</p>
              <div className="space-y-2">
                {draft.citations.map((c) => (
                  <div key={c.chunk_id} className="text-xs text-slate-400 border-l-2 border-cyan-500/40 pl-3">
                    <Badge variant="muted" className="mb-1">{c.chunk_id}</Badge>
                    <p>{c.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          {draft.phone_call_script && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-slate-500">Phone Call Script</p>
                <CopyButton text={draft.phone_call_script} label="Copy" />
              </div>
              <div className="rounded-lg bg-slate-950/60 p-4 text-sm text-slate-300 whitespace-pre-wrap">
                {draft.phone_call_script}
              </div>
            </div>
          )}
          {draft.office_visit_script && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-slate-500">Office Visit Script</p>
                <CopyButton text={draft.office_visit_script} label="Copy" />
              </div>
              <div className="rounded-lg bg-slate-950/60 p-4 text-sm text-slate-300 whitespace-pre-wrap">
                {draft.office_visit_script}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="mt-4">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">WhatsApp Summary</CardTitle>
            <CopyButton text={draft.whatsapp_summary} label="Copy" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg bg-emerald-500/5 border border-emerald-500/20 p-4 text-sm text-slate-300 whitespace-pre-wrap">
            {draft.whatsapp_summary}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
