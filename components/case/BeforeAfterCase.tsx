"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { CaseState } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface BeforeAfterCaseProps {
  state: CaseState;
}

export function BeforeAfterCase({ state }: BeforeAfterCaseProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Before → After</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="rounded-lg border border-red-500/20 bg-red-500/5 p-4"
          >
            <p className="text-xs font-medium text-red-400 mb-2">BEFORE — Messy Input</p>
            <p className="text-sm text-slate-400 italic">{state.raw_input.slice(0, 200)}...</p>
            <ul className="mt-3 space-y-1 text-xs text-slate-500">
              <li>• No clear department</li>
              <li>• Missing evidence checklist</li>
              <li>• No escalation path</li>
              <li>• No policy grounding</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-4"
          >
            <p className="text-xs font-medium text-emerald-400 mb-2 flex items-center gap-1">
              AFTER — Verified Case Pack <ArrowRight className="h-3 w-3" />
            </p>
            <ul className="space-y-1 text-xs text-slate-300">
              <li>• Department: {state.classification?.department.slice(0, 50)}...</li>
              <li>• Score: {state.score?.total}/100</li>
              <li>• Evidence: {state.evidence?.evidence_strength}</li>
              <li>• Policy chunks: {state.rag?.retrieved_chunks.length}</li>
              <li>• Risk: {state.risk_radar?.overall_risk}</li>
              <li>• Draft ready with scripts</li>
            </ul>
          </motion.div>
        </div>
      </CardContent>
    </Card>
  );
}
