"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, Presentation, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function UniquePitchSection() {
  return (
    <section className="px-6 py-16 lg:px-12 border-t border-slate-800/60">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-950/40 via-slate-950 to-cyan-950/40 p-8 lg:p-12"
        >
          <div className="absolute top-4 right-4">
            <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/30">
              Unique Pitch Angle
            </Badge>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div>
              <div className="flex items-center gap-2 text-purple-400 mb-3">
                <Shield className="h-5 w-5" />
                <span className="text-sm font-medium uppercase tracking-wider">
                  Civic Accountability Passport
                </span>
              </div>
              <h2 className="text-3xl font-bold text-white lg:text-4xl">
                Proof you tried — before they say you didn&apos;t
              </h2>
              <p className="mt-4 text-slate-400 leading-relaxed">
                Every Pakistani citizen has heard it: &quot;Humay complaint nahi mili.&quot; Awaaz360
                issues a tamper-evident <strong className="text-cyan-300">Proof-of-Attempt Seal</strong>{" "}
                with case hash, evidence count, policy citations, and response deadline — plus a
                fullscreen Judge Pitch Studio for hackathon demos.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild>
                  <Link href="/pitch">
                    <Presentation className="h-4 w-4" />
                    Open Pitch Studio
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/case">Build a case first</Link>
                </Button>
              </div>
            </div>

            <div className="rounded-xl border border-cyan-500/20 bg-slate-950/80 p-6 font-mono text-sm">
              <p className="text-xs text-slate-500 mb-3">SAMPLE SEAL</p>
              <p className="text-emerald-400">AWZ-7F3A2B1C-9E4D</p>
              <p className="text-slate-400 mt-3 text-xs leading-relaxed">
                I formally attempted resolution on 5 June 2026. Department: Medical Superintendent
                DHQ Rawalpindi. Response expected by 12 June 2026. 6/8 quality gates passed.
              </p>
              <div className="mt-4 flex gap-2">
                <Badge variant="success">VERIFIED</Badge>
                <Badge variant="muted">health</Badge>
                <Badge variant="default">74/100</Badge>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
