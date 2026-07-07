"use client";

import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import type { QualityGateOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface QualityGatesProps {
  gates?: QualityGateOutput[];
}

export function QualityGates({ gates }: QualityGatesProps) {
  if (!gates?.length) return null;

  const icon = (s: QualityGateOutput["status"]) => {
    if (s === "pass") return <CheckCircle2 className="h-4 w-4 text-emerald-400" />;
    if (s === "warning") return <AlertTriangle className="h-4 w-4 text-amber-400" />;
    return <XCircle className="h-4 w-4 text-red-400" />;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Case Pack Quality Gates</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {gates.map((g) => (
          <div
            key={g.gate}
            className="flex gap-3 rounded-lg border border-slate-800 p-3"
          >
            {icon(g.status)}
            <div>
              <p className="text-sm font-medium text-slate-200">{g.gate}</p>
              <p className="text-xs text-slate-400">{g.reason}</p>
              {g.status !== "pass" && (
                <p className="text-xs text-cyan-400 mt-1">Fix: {g.fix}</p>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
