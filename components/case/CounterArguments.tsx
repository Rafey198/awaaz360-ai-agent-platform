"use client";

import type { CounterArgumentOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CounterArgumentsProps {
  counter?: CounterArgumentOutput;
}

export function CounterArguments({ counter }: CounterArgumentsProps) {
  if (!counter?.possible_objections.length) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Authority Counter-Arguments</CardTitle>
        <p className="text-xs text-slate-500">Predicted objections and your responses</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {counter.possible_objections.map((o, i) => (
          <div key={i} className="rounded-lg border border-slate-800 p-4 space-y-2">
            <Badge variant="warning">Objection</Badge>
            <p className="text-sm text-amber-200">{o.objection}</p>
            <p className="text-xs text-slate-500">Why: {o.why_they_may_say_this}</p>
            <Badge variant="success">Your response</Badge>
            <p className="text-sm text-slate-300">{o.user_response}</p>
            <div className="flex flex-wrap gap-1">
              {o.evidence_to_show.map((e) => (
                <Badge key={e} variant="muted" className="text-[10px]">{e}</Badge>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
