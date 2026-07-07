"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Sparkles,
  X,
} from "lucide-react";
import type { AccountabilityPassport } from "@/lib/civic/accountabilityPassport";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface JudgePitchStudioProps {
  passport: AccountabilityPassport;
}

const SLIDE_COUNT = 6;

export function JudgePitchStudio({ passport }: JudgePitchStudioProps) {
  const [slide, setSlide] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  const next = useCallback(() => setSlide((s) => Math.min(s + 1, SLIDE_COUNT - 1)), []);
  const prev = useCallback(() => setSlide((s) => Math.max(s - 1, 0)), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        next();
      }
      if (e.key === "ArrowLeft") prev();
      if (e.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const slides = [
    {
      title: "The Hook",
      subtitle: "30-second opener for judges",
      content: (
        <div className="space-y-6">
          <p className="text-3xl lg:text-5xl font-bold text-white leading-tight">
            {passport.pitch_hook}
          </p>
          <p className="text-xl text-cyan-300/90">
            Awaaz360 turns that frustration into a{" "}
            <span className="text-emerald-400">verified, policy-backed case file</span> — with
            proof you tried.
          </p>
        </div>
      ),
    },
    {
      title: "The Problem",
      subtitle: "Why this matters in Pakistan",
      content: (
        <ul className="space-y-4 text-xl text-slate-300">
          <li className="flex gap-3">
            <span className="text-red-400">✗</span> Citizens write messy WhatsApp complaints
          </li>
          <li className="flex gap-3">
            <span className="text-red-400">✗</span> Missing evidence → instant rejection
          </li>
          <li className="flex gap-3">
            <span className="text-red-400">✗</span> Departments say: &quot;We never received it&quot;
          </li>
          <li className="flex gap-3">
            <span className="text-red-400">✗</span> No escalation path, no policy grounding
          </li>
        </ul>
      ),
    },
    {
      title: "Our Solution",
      subtitle: "12-agent civic case builder",
      content: (
        <div className="space-y-4">
          <p className="text-2xl text-slate-200">{passport.pitch_solution}</p>
          <div className="flex flex-wrap gap-2 mt-6">
            {passport.judge_talking_points.map((p) => (
              <Badge key={p} variant="default" className="text-xs py-1.5 px-3">
                {p}
              </Badge>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: "Live Demo Proof",
      subtitle: "Real case transformation",
      content: (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-6">
            <p className="text-xs text-red-400 mb-2">BEFORE</p>
            <p className="text-slate-400 italic">&quot;{passport.citizen_issue.slice(0, 120)}…&quot;</p>
          </div>
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-6">
            <p className="text-xs text-emerald-400 mb-2">AFTER</p>
            <p className="text-slate-200">{passport.pitch_impact}</p>
            <p className="text-sm text-cyan-300 mt-2">Seal: {passport.case_hash}</p>
          </div>
        </div>
      ),
    },
    {
      title: "Unique Differentiator",
      subtitle: "Proof-of-Attempt Passport",
      content: (
        <div className="space-y-6">
          <div className="rounded-2xl border border-purple-500/30 bg-purple-500/10 p-8 text-center">
            <Sparkles className="h-10 w-10 text-purple-400 mx-auto mb-4" />
            <p className="text-2xl font-bold text-white mb-2">
              Civic Accountability Passport
            </p>
            <p className="text-slate-300 max-w-lg mx-auto">
              Every case gets a tamper-evident seal, response deadline, and escalation ledger.
              Citizens can prove they formally attempted resolution — before going to media or
              ombudsman.
            </p>
            <p className="font-mono text-emerald-400 mt-4 text-lg">{passport.case_hash}</p>
          </div>
        </div>
      ),
    },
    {
      title: "Close",
      subtitle: "Ask for the win",
      content: (
        <div className="text-center space-y-6">
          <p className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            Awaaz360
          </p>
          <p className="text-2xl text-slate-300">{passport.pitch_closer}</p>
          <p className="text-lg text-cyan-400/80">
            National AI Hackathon 2026 · Agentic · RAG · Accountability
          </p>
        </div>
      ),
    },
  ];

  const current = slides[slide];

  const studio = (
    <div
      className={`relative rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden ${
        fullscreen ? "fixed inset-0 z-50 rounded-none border-0" : ""
      }`}
    >
      <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3 bg-slate-900/80">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-amber-400" />
          <span className="text-sm font-medium text-white">Judge Pitch Studio</span>
          <Badge variant="muted">
            {slide + 1} / {SLIDE_COUNT}
          </Badge>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => setFullscreen(!fullscreen)}>
            {fullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </Button>
          {fullscreen && (
            <Button variant="ghost" size="sm" onClick={() => setFullscreen(false)}>
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      <div className={`p-8 lg:p-16 ${fullscreen ? "min-h-[calc(100vh-56px)] flex flex-col justify-center" : "min-h-[420px]"}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={slide}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-xs uppercase tracking-widest text-cyan-500 mb-1">{current.subtitle}</p>
            <h2 className="text-2xl font-bold text-white mb-8">{current.title}</h2>
            {current.content}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between border-t border-slate-800 px-4 py-3">
        <Button variant="outline" size="sm" onClick={prev} disabled={slide === 0}>
          <ChevronLeft className="h-4 w-4" /> Prev
        </Button>
        <div className="flex gap-1">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              className={`h-2 rounded-full transition-all ${
                i === slide ? "w-6 bg-cyan-400" : "w-2 bg-slate-700"
              }`}
            />
          ))}
        </div>
        <Button variant="secondary" size="sm" onClick={next} disabled={slide === SLIDE_COUNT - 1}>
          Next <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <p className="text-center text-[10px] text-slate-600 pb-3">
        Arrow keys / Space to navigate · Esc to exit fullscreen
      </p>
    </div>
  );

  return studio;
}
