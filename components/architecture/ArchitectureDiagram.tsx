"use client";

import { motion } from "framer-motion";
import {
  User,
  Cpu,
  Bot,
  Database,
  FileCheck,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const nodes = [
  { id: "input", label: "User Input", icon: User, color: "cyan" },
  { id: "orch", label: "Orchestrator", icon: Cpu, color: "cyan" },
  { id: "agents", label: "8 Agents", icon: Bot, color: "emerald" },
  { id: "rag", label: "RAG Store", icon: Database, color: "cyan" },
  { id: "output", label: "Verified Case File", icon: FileCheck, color: "emerald" },
];

const agents = [
  { name: "Input Agent", desc: "Parses text/voice, detects language and entities" },
  { name: "OCR/Document Agent", desc: "Extracts fields from bills, receipts, screenshots" },
  { name: "Classification Agent", desc: "Categorizes issue, department, severity" },
  { name: "RAG Policy Agent", desc: "Retrieves and summarizes policy chunks" },
  { name: "Evidence Agent", desc: "Assesses available vs missing evidence" },
  { name: "Resolution Planner", desc: "5-step action plan with escalation path" },
  { name: "Drafting Agent", desc: "Formal complaint + Urdu WhatsApp summary" },
  { name: "Verification Agent", desc: "Grounds draft against policy, scores readiness" },
];

export function ArchitectureDiagram() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>System Architecture</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap items-center justify-center gap-2 py-8">
            {nodes.map((node, i) => {
              const Icon = node.icon;
              return (
                <div key={node.id} className="flex items-center gap-2">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    whileHover={{ scale: 1.05 }}
                    className={`flex flex-col items-center rounded-xl border p-4 min-w-[120px] ${
                      node.color === "emerald"
                        ? "border-emerald-500/30 bg-emerald-500/5"
                        : "border-cyan-500/30 bg-cyan-500/5"
                    }`}
                  >
                    <Icon className={`h-8 w-8 mb-2 ${node.color === "emerald" ? "text-emerald-400" : "text-cyan-400"}`} />
                    <span className="text-xs font-medium text-slate-200 text-center">{node.label}</span>
                  </motion.div>
                  {i < nodes.length - 1 && (
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className="h-5 w-5 text-slate-600 hidden sm:block" />
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
          <motion.div
            className="h-1 bg-gradient-to-r from-cyan-500 via-emerald-500 to-cyan-500 rounded-full"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
          />
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {agents.map((a, i) => (
          <motion.div
            key={a.name}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="h-full hover:border-cyan-500/20 transition-colors">
              <CardContent className="p-4">
                <p className="text-sm font-medium text-cyan-300">{a.name}</p>
                <p className="text-xs text-slate-400 mt-1">{a.desc}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
