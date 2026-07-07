"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const steps = [
  { n: "01", title: "Citizen Input", desc: "Text, voice transcript, image, or document" },
  { n: "02", title: "Multi-Agent Pipeline", desc: "8 specialized agents process in sequence" },
  { n: "03", title: "Policy Retrieval", desc: "RAG over SOP and citizen charter excerpts" },
  { n: "04", title: "Verified Case File", desc: "Scored, drafted, and ready to submit" },
];

const agents = [
  "Input Agent", "OCR Agent", "Classification Agent", "RAG Policy Agent",
  "Evidence Agent", "Planner Agent", "Drafting Agent", "Verification Agent",
];

export function WorkflowPreview() {
  return (
    <section className="px-6 py-16 lg:px-12 bg-slate-900/30">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-bold text-white text-center mb-4">How It Works</h2>
        <p className="text-center text-slate-400 mb-12 max-w-2xl mx-auto">
          Awaaz360 is not a chatbot. It is a traceable AI workflow that converts
          unstructured citizen problems into verified, policy-backed case files.
        </p>

        <div className="grid gap-6 lg:grid-cols-4 mb-12">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card>
                <CardHeader>
                  <span className="text-2xl font-bold text-cyan-500/50">{s.n}</span>
                  <CardTitle className="text-base mt-2">{s.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-400">{s.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Agent Workflow</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {agents.map((a, i) => (
                <motion.div
                  key={a}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Badge variant={i < 4 ? "default" : "success"}>{a}</Badge>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="mt-6 border-amber-500/20">
          <CardHeader>
            <CardTitle className="text-amber-300">Demo Scenario Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-mono text-sm text-slate-300 mb-3">
              &quot;Mera bill paid hai lekin connection 8 din se cut hai. Reference number 123456. Area Gulshan-e-Iqbal.&quot;
            </p>
            <p className="text-sm text-slate-400">
              → Electricity complaint → RAG policy retrieval → Evidence checklist →
              78/100 readiness score → Formal complaint draft → WhatsApp summary
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
