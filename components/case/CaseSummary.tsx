"use client";

import { motion } from "framer-motion";
import type { CaseState } from "@/lib/schemas/agentSchemas";
import { getIndustryProfile } from "@/lib/industry/profiles";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CaseSummaryProps {
  state: CaseState;
}

export function CaseSummary({ state }: CaseSummaryProps) {
  const c = state.classification;
  const input = state.input;
  const industry = c ? getIndustryProfile(c.issue_category) : null;

  if (!c) return null;

  const severityVariant =
    c.severity === "high" ? "error" : c.severity === "medium" ? "warning" : "muted";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>Case Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <p className="text-xs text-slate-500">Industry Agent</p>
              <Badge className="mt-1">{industry?.label || c.issue_category}</Badge>
              <p className="text-xs text-slate-500 mt-1 capitalize">{c.issue_category}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Department</p>
              <p className="text-sm text-slate-200 mt-1">{c.department}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Severity</p>
              <Badge variant={severityVariant} className="mt-1 capitalize">{c.severity}</Badge>
            </div>
            <div>
              <p className="text-xs text-slate-500">Location</p>
              <p className="text-sm text-slate-200 mt-1">
                {input?.detected_entities.location || "—"}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Reference / Patient ID</p>
              <p className="text-sm font-mono text-cyan-300 mt-1">
                {input?.detected_entities.patient_id ||
                  input?.detected_entities.reference_number ||
                  input?.detected_entities.token_number ||
                  "—"}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">User Goal</p>
              <p className="text-sm text-slate-200 mt-1 capitalize">{c.case_type}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
