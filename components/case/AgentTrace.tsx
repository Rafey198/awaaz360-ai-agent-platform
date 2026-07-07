"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Circle,
  Loader2,
  AlertCircle,
  FileInput,
  Scan,
  Tags,
  BookOpen,
  ClipboardCheck,
  Map,
  PenLine,
  ShieldCheck,
} from "lucide-react";
import type { AgentTraceEntry } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { JsonCard } from "@/components/case/JsonCard";
import { cn } from "@/lib/utils/cn";

const AGENT_ICONS: Record<string, React.ElementType> = {
  "Input Agent": FileInput,
  "OCR/Document Agent": Scan,
  "Classification Agent": Tags,
  "RAG Policy Agent": BookOpen,
  "Evidence Agent": ClipboardCheck,
  "Resolution Planner Agent": Map,
  "Drafting Agent": PenLine,
  "Verification Agent": ShieldCheck,
  "Drafting Agent (Revision)": PenLine,
  "Verification Agent (Re-check)": ShieldCheck,
};

const AGENT_ORDER = [
  "Input Agent",
  "OCR/Document Agent",
  "Classification Agent",
  "RAG Policy Agent",
  "Evidence Agent",
  "Resolution Planner Agent",
  "Drafting Agent",
  "Verification Agent",
];

interface AgentTraceProps {
  trace: AgentTraceEntry[];
  activeIndex?: number;
  isRunning?: boolean;
}

function StatusIcon({ status }: { status: AgentTraceEntry["status"] }) {
  if (status === "done") return <CheckCircle2 className="h-5 w-5 text-emerald-400" />;
  if (status === "running") return <Loader2 className="h-5 w-5 text-cyan-400 animate-spin" />;
  if (status === "error") return <AlertCircle className="h-5 w-5 text-red-400" />;
  return <Circle className="h-5 w-5 text-slate-600" />;
}

export function AgentTrace({ trace, activeIndex = -1, isRunning }: AgentTraceProps) {
  const displayAgents = AGENT_ORDER.map((name) => {
    const entry = trace.find((t) => t.agent === name);
    return entry || { agent: name, status: "pending" as const, summary: "Waiting...", timestamp: "" };
  });

  const extraEntries = trace.filter((t) => !AGENT_ORDER.includes(t.agent));

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-base">Agent Trace Timeline</CardTitle>
        <p className="text-xs text-slate-500">Live multi-agent orchestration</p>
      </CardHeader>
      <CardContent>
        <div className="relative space-y-0">
          {displayAgents.map((entry, i) => {
            const Icon = AGENT_ICONS[entry.agent] || Circle;
            const isActive = isRunning && (activeIndex === i || entry.status === "running");
            const isDone = entry.status === "done";

            return (
              <div key={entry.agent} className="relative flex gap-3 pb-4">
                {i < displayAgents.length - 1 && (
                  <motion.div
                    className="absolute left-[18px] top-9 w-0.5 bg-slate-800"
                    initial={{ height: 0 }}
                    animate={{ height: isDone ? "100%" : "0%" }}
                    transition={{ duration: 0.5 }}
                    style={{ minHeight: 24 }}
                  />
                )}
                <div
                  className={cn(
                    "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border",
                    isActive && "border-cyan-400 bg-cyan-500/20 shadow-lg shadow-cyan-500/30",
                    isDone && "border-emerald-500/50 bg-emerald-500/10",
                    entry.status === "pending" && "border-slate-700 bg-slate-800/50",
                    entry.status === "error" && "border-red-500/50 bg-red-500/10"
                  )}
                >
                  <AnimatePresence mode="wait">
                    {isActive ? (
                      <motion.div
                        key="pulse"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <Icon className="h-4 w-4 text-cyan-400" />
                      </motion.div>
                    ) : (
                      <Icon
                        className={cn(
                          "h-4 w-4",
                          isDone ? "text-emerald-400" : "text-slate-500"
                        )}
                      />
                    )}
                  </AnimatePresence>
                </div>
                <motion.div
                  className={cn(
                    "flex-1 rounded-lg border p-3 transition-all",
                    isActive ? "border-cyan-500/40 bg-cyan-500/5" : "border-slate-800 bg-slate-900/40",
                    isDone && "border-emerald-500/20"
                  )}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-slate-200">{entry.agent}</p>
                    <StatusIcon status={entry.status} />
                  </div>
                  <p className="mt-1 text-xs text-slate-400">{entry.summary}</p>
                  {entry.duration_ms && (
                    <p className="mt-1 text-[10px] text-slate-600">{entry.duration_ms}ms</p>
                  )}
                  {entry.raw != null ? <JsonCard data={entry.raw} /> : null}
                </motion.div>
              </div>
            );
          })}
          {extraEntries.map((entry) => (
            <div key={entry.agent} className="flex gap-3 pb-4">
              <StatusIcon status={entry.status} />
              <div className="flex-1 rounded-lg border border-slate-800 p-3">
                <p className="text-sm font-medium">{entry.agent}</p>
                <p className="text-xs text-slate-400">{entry.summary}</p>
                {entry.raw != null ? <JsonCard data={entry.raw} /> : null}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
