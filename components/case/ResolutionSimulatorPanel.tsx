"use client";

import type { ResolutionSimulatorOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ResolutionSimulatorPanelProps {
  simulation?: ResolutionSimulatorOutput;
}

export function ResolutionSimulatorPanel({ simulation }: ResolutionSimulatorPanelProps) {
  if (!simulation) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Resolution Simulator</CardTitle>
        <p className="text-xs text-slate-500">{simulation.simulated_department}</p>
        <Badge variant="muted">{Math.round(simulation.confidence * 100)}% confidence</Badge>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <div>
          <p className="text-xs text-slate-500">Likely initial response</p>
          <p className="text-slate-300">{simulation.likely_initial_response}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Likely delay reason</p>
          <p className="text-slate-400">{simulation.likely_delay_reason}</p>
        </div>
        <div>
          <p className="text-xs text-cyan-500">Your next move</p>
          <p className="text-cyan-200">{simulation.citizen_next_move}</p>
        </div>
        <div>
          <p className="text-xs text-amber-500">Escalation trigger</p>
          <p className="text-amber-200">{simulation.escalation_trigger}</p>
        </div>
      </CardContent>
    </Card>
  );
}
