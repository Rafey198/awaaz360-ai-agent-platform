"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { CaseReadinessScoreOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface CaseReadinessScoreProps {
  score: CaseReadinessScoreOutput;
}

const BREAKDOWN_LABELS: Record<string, string> = {
  identity_contact: "Identity / Contact (20)",
  issue_clarity: "Issue Clarity (20)",
  evidence_strength: "Evidence Strength (30)",
  policy_support: "Policy Support (20)",
  escalation_readiness: "Escalation Readiness (10)",
};

function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let start = 0;
    const step = Math.ceil(value / 30);
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(start);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [value]);

  return <span>{display}</span>;
}

export function CaseReadinessScore({ score }: CaseReadinessScoreProps) {
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (score.total / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>Case Readiness</CardTitle>
          <p className="text-sm text-slate-400">{score.label}</p>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center gap-6 sm:flex-row">
            <div className="relative h-32 w-32">
              <svg className="h-32 w-32 -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-slate-800"
                />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="url(#scoreGradient)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset: offset }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
                <defs>
                  <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-white">
                  <AnimatedNumber value={score.total} />
                </span>
                <span className="text-xs text-slate-500">/ 100</span>
              </div>
            </div>
            <div className="flex-1 w-full space-y-3">
              {Object.entries(score.breakdown).map(([key, val]) => {
                const max =
                  key === "evidence_strength" ? 30 :
                  key === "escalation_readiness" ? 10 : 20;
                return (
                  <div key={key}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-400">{BREAKDOWN_LABELS[key]}</span>
                      <span className="text-slate-300">{val}/{max}</span>
                    </div>
                    <Progress value={(val / max) * 100} />
                  </div>
                );
              })}
            </div>
          </div>
          {score.recommendations.length > 0 && (
            <ul className="mt-4 space-y-1 border-t border-slate-800 pt-4">
              {score.recommendations.map((r) => (
                <li key={r} className="text-xs text-amber-300/80">• {r}</li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
