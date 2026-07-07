"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Network, Zap, Presentation } from "lucide-react";
import { Button } from "@/components/ui/button";

const agents = [
  "Input",
  "OCR",
  "Classify",
  "RAG",
  "Evidence",
  "Plan",
  "Draft",
  "Verify",
];

export function HeroMotion() {
  return (
    <section className="relative overflow-hidden px-6 py-20 lg:px-12 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-300">
            <Zap className="h-3 w-3" />
            National AI Hackathon 2026
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white lg:text-6xl">
            Awaaz<span className="text-cyan-400">360</span>
          </h1>
          <p className="mt-4 text-lg text-cyan-300/90">
            From citizen voice to verified case file.
          </p>
          <p className="mt-4 max-w-xl text-slate-400 leading-relaxed">
            An agentic civic case-building system that turns messy complaints
            into policy-backed, evidence-ready case files.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/case">
                Start Case <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/case?demo=true">
                <Play className="h-4 w-4" /> Try Demo
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/pitch">
                <Presentation className="h-4 w-4" /> Pitch Studio
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/architecture">
                <Network className="h-4 w-4" /> View Architecture
              </Link>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <div className="rounded-2xl border border-slate-700/50 bg-slate-900/50 p-6 backdrop-blur-md">
            <p className="mb-4 text-xs font-medium uppercase tracking-wider text-slate-500">
              Agent Pipeline — Live
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <motion.div
                className="rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-3 py-2 text-xs text-cyan-300"
                animate={{ boxShadow: ["0 0 0px rgba(6,182,212,0)", "0 0 20px rgba(6,182,212,0.3)", "0 0 0px rgba(6,182,212,0)"] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Citizen Input
              </motion.div>
              {agents.map((agent, i) => (
                <div key={agent} className="flex items-center gap-2">
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.15 }}
                  >
                    <ArrowRight className="h-3 w-3 text-slate-600" />
                  </motion.div>
                  <motion.div
                    className="rounded-lg border border-slate-700 bg-slate-800/60 px-2.5 py-1.5 text-xs text-slate-300"
                    animate={
                      i === 3
                        ? {
                            borderColor: ["rgba(51,65,85,1)", "rgba(6,182,212,0.6)", "rgba(51,65,85,1)"],
                            boxShadow: ["0 0 0px rgba(6,182,212,0)", "0 0 15px rgba(6,182,212,0.4)", "0 0 0px rgba(6,182,212,0)"],
                          }
                        : {}
                    }
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                  >
                    {agent}
                  </motion.div>
                </div>
              ))}
              <motion.div
                className="ml-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Verified Case File ✓
              </motion.div>
            </div>
            <motion.div
              className="mt-6 rounded-lg border border-slate-700/50 bg-slate-950/60 p-4 font-mono text-xs text-slate-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              <span className="text-cyan-400">&gt;</span> Mera bill paid hai lekin
              connection 8 din se cut hai...
              <motion.span
                className="inline-block w-2 h-4 bg-cyan-400 ml-1 align-middle"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
