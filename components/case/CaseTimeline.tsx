"use client";

import { motion } from "framer-motion";
import type { CaseTimelineOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CaseTimelineProps {
  timeline?: CaseTimelineOutput;
}

export function CaseTimeline({ timeline }: CaseTimelineProps) {
  if (!timeline) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Escalation Timeline</CardTitle>
        {timeline.incident_date && (
          <p className="text-xs text-slate-500">Incident: {timeline.incident_date}</p>
        )}
      </CardHeader>
      <CardContent>
        <div className="relative space-y-0">
          {timeline.milestones.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4 pb-6 relative"
            >
              {i < timeline.milestones.length - 1 && (
                <div className="absolute left-[18px] top-8 bottom-0 w-0.5 bg-cyan-500/20" />
              )}
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cyan-500/40 bg-cyan-500/10 text-xs font-bold text-cyan-300">
                {m.day_offset}
              </div>
              <div>
                <div className="flex gap-2 items-center">
                  <Badge>{m.label}</Badge>
                  {m.date_hint && <span className="text-xs text-slate-500">{m.date_hint}</span>}
                </div>
                <p className="text-sm text-slate-300 mt-1">{m.action}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
