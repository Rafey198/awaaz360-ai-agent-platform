"use client";

import { motion } from "framer-motion";
import type { PlannerAgentOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight } from "lucide-react";

interface ActionPlanProps {
  plan: PlannerAgentOutput;
}

export function ActionPlan({ plan }: ActionPlanProps) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Card>
        <CardHeader>
          <CardTitle>Action Plan</CardTitle>
          <p className="text-sm text-cyan-300">{plan.first_action}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          {plan.steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="rounded-lg border border-slate-800 p-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <Badge>Step {step.step}</Badge>
                <Badge variant="muted">{step.expected_time}</Badge>
              </div>
              <p className="text-sm text-slate-200">{step.action}</p>
              <p className="text-xs text-slate-500 mt-2">
                <ArrowUpRight className="inline h-3 w-3" /> {step.where_to_submit}
              </p>
              <div className="flex flex-wrap gap-1 mt-2">
                {step.required_documents.map((d) => (
                  <Badge key={d} variant="muted" className="text-[10px]">{d}</Badge>
                ))}
              </div>
            </motion.div>
          ))}
          <div className="border-t border-slate-800 pt-4">
            <p className="text-xs font-medium text-slate-500 mb-2">Escalation Path</p>
            <div className="flex flex-wrap items-center gap-2">
              {plan.escalation_path.map((e, i) => (
                <span key={e} className="flex items-center gap-2 text-sm text-slate-300">
                  {i > 0 && <span className="text-slate-600">→</span>}
                  {e}
                </span>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
