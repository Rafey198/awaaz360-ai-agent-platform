"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { CaseState } from "@/lib/schemas/agentSchemas";

interface RawStateViewerProps {
  state: CaseState;
  compact?: boolean;
}

export function RawStateViewer({ state, compact }: RawStateViewerProps) {
  const [copied, setCopied] = useState(false);
  const json = JSON.stringify(state, null, 2);

  const copy = async () => {
    await navigator.clipboard.writeText(json);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Full Case State (Raw JSON)</CardTitle>
          <Button variant="ghost" size="sm" onClick={copy}>
            {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
            Copy JSON
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <pre className={`overflow-auto rounded-lg bg-slate-950 p-4 text-[11px] text-slate-400 font-mono ${compact ? "max-h-64" : "max-h-[500px]"}`}>
          {json}
        </pre>
      </CardContent>
    </Card>
  );
}
