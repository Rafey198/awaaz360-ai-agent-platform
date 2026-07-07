"use client";

import { motion } from "framer-motion";
import type { VerificationAgentOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, ShieldAlert } from "lucide-react";

interface VerificationPanelProps {
  verification: VerificationAgentOutput;
  onRevise?: () => void;
}

export function VerificationPanel({ verification, onRevise }: VerificationPanelProps) {
  const passed = verification.status === "pass";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <Card className={passed ? "border-emerald-500/30" : "border-amber-500/30"}>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              {passed ? (
                <ShieldCheck className="h-5 w-5 text-emerald-400" />
              ) : (
                <ShieldAlert className="h-5 w-5 text-amber-400" />
              )}
              Verification
            </CardTitle>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.3 }}
            >
              <Badge variant={passed ? "success" : "warning"} className="uppercase">
                {verification.status === "pass" ? "PASS" : "Needs Revision"}
              </Badge>
            </motion.div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-xs text-slate-500">Policy Grounding Score</p>
            <p className="text-2xl font-bold text-cyan-300">
              {verification.policy_grounding_score}
              <span className="text-sm text-slate-500">/100</span>
            </p>
          </div>
          {verification.missing_information.length > 0 && (
            <div>
              <p className="text-xs text-amber-400 mb-1">Missing Information</p>
              <ul className="text-sm text-slate-400 space-y-1">
                {verification.missing_information.map((m) => (
                  <li key={m}>• {m}</li>
                ))}
              </ul>
            </div>
          )}
          {verification.unsupported_claims.length > 0 && (
            <div>
              <p className="text-xs text-red-400 mb-1">Unsupported Claims</p>
              <ul className="text-sm text-slate-400 space-y-1">
                {verification.unsupported_claims.map((u) => (
                  <li key={u}>• {u}</li>
                ))}
              </ul>
            </div>
          )}
          <div className="rounded-lg bg-slate-950/60 p-3">
            <p className="text-sm text-slate-300">{verification.final_recommendation}</p>
          </div>
          {!passed && onRevise && (
            <button
              onClick={onRevise}
              className="text-sm text-cyan-400 hover:text-cyan-300 underline"
            >
              Revise Draft
            </button>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
