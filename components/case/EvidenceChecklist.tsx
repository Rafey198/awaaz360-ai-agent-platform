"use client";

import { motion } from "framer-motion";
import type { EvidenceAgentOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, Lightbulb } from "lucide-react";

interface EvidenceChecklistProps {
  evidence: EvidenceAgentOutput;
}

export function EvidenceChecklist({ evidence }: EvidenceChecklistProps) {
  const strengthVariant =
    evidence.evidence_strength === "strong"
      ? "success"
      : evidence.evidence_strength === "moderate"
      ? "warning"
      : "error";

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Evidence Checklist</CardTitle>
            <Badge variant={strengthVariant} className="capitalize">
              Evidence Strength: {evidence.evidence_strength}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs font-medium text-emerald-400 mb-2 flex items-center gap-1">
              <CheckCircle className="h-3 w-3" /> Available Evidence
            </p>
            <ul className="space-y-1">
              {evidence.available_evidence.map((e) => (
                <li key={e} className="text-sm text-slate-300 flex items-start gap-2">
                  <span className="text-emerald-500 mt-0.5">✓</span> {e}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-medium text-red-400 mb-2 flex items-center gap-1">
              <XCircle className="h-3 w-3" /> Missing Evidence
            </p>
            <ul className="space-y-1">
              {evidence.missing_evidence.map((e) => (
                <li key={e} className="text-sm text-slate-400 flex items-start gap-2">
                  <span className="text-red-500 mt-0.5">✗</span> {e}
                </li>
              ))}
            </ul>
          </div>
          <div className="sm:col-span-2 border-t border-slate-800 pt-3">
            <p className="text-xs font-medium text-amber-300 mb-2 flex items-center gap-1">
              <Lightbulb className="h-3 w-3" /> Recommendations
            </p>
            <ul className="space-y-1">
              {evidence.recommendations.map((r) => (
                <li key={r} className="text-sm text-slate-400">• {r}</li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
