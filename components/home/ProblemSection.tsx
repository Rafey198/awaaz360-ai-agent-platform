"use client";

import { motion } from "framer-motion";
import { AlertTriangle, FileQuestion, Route, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const problems = [
  {
    icon: FileQuestion,
    title: "Wrong Department",
    desc: "Citizens know the problem but not which office handles it.",
  },
  {
    icon: Shield,
    title: "Missing Evidence",
    desc: "Cases fail without the right documents, receipts, or reference numbers.",
  },
  {
    icon: Route,
    title: "No Escalation Path",
    desc: "Without policy knowledge, complaints stall at the first counter.",
  },
  {
    icon: AlertTriangle,
    title: "Wrong Format",
    desc: "Informal complaints lack the structure offices require.",
  },
];

export function ProblemSection() {
  return (
    <section className="px-6 py-16 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <h2 className="text-3xl font-bold text-white">The Problem</h2>
          <p className="mx-auto mt-4 max-w-3xl text-slate-400">
            In Pakistan, citizens often know their problem but not the correct
            department, evidence, rules, format, or escalation path. Awaaz360
            transforms unstructured complaints into complete, policy-backed case
            files ready for action.
          </p>
        </motion.div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="h-full hover:border-cyan-500/30 transition-colors">
                <CardHeader>
                  <p.icon className="h-8 w-8 text-cyan-400 mb-2" />
                  <CardTitle className="text-base">{p.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-400">{p.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
