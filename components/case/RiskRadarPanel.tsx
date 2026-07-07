"use client";

import type { RiskRadarOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface RiskRadarPanelProps {
  risk?: RiskRadarOutput;
}

export function RiskRadarPanel({ risk }: RiskRadarPanelProps) {
  if (!risk) return null;

  const variant =
    risk.overall_risk === "high"
      ? "error"
      : risk.overall_risk === "medium"
      ? "warning"
      : "success";

  return (
    <Card className="border-red-500/10">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Risk Radar</CardTitle>
          <Badge variant={variant}>Overall: {risk.overall_risk}</Badge>
        </div>
        <div className="mt-2">
          <p className="text-xs text-slate-500 mb-1">
            Rejection probability: {risk.rejection_probability}%
          </p>
          <Progress value={risk.rejection_probability} />
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {risk.risks.map((r) => (
          <div key={r.risk_id} className="rounded-lg border border-slate-800 p-3">
            <div className="flex gap-2 items-center mb-1">
              <Badge variant={r.severity === "high" ? "error" : "warning"}>{r.severity}</Badge>
              <span className="text-sm text-slate-200">{r.label}</span>
            </div>
            <p className="text-xs text-slate-400">{r.reason}</p>
            <p className="text-xs text-emerald-400/80 mt-1">Mitigation: {r.mitigation}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
