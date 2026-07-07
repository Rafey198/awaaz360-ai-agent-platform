"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Presentation } from "lucide-react";
import {
  buildAccountabilityPassport,
  getDemoPassport,
  loadCaseForPitch,
} from "@/lib/civic/accountabilityPassport";
import type { CaseState } from "@/lib/schemas/agentSchemas";
import { AccountabilityPassportCard } from "@/components/pitch/AccountabilityPassportCard";
import { JudgePitchStudio } from "@/components/pitch/JudgePitchStudio";
import { CaseConnectionMap } from "@/components/case/CaseConnectionMap";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useClientReady } from "@/lib/hooks/useClientReady";

export default function PitchPage() {
  const mounted = useClientReady();
  const caseState = useMemo<CaseState | null>(
    () => (mounted ? loadCaseForPitch() : null),
    [mounted]
  );

  const passport = useMemo(
    () => (caseState ? buildAccountabilityPassport(caseState) : getDemoPassport()),
    [caseState]
  );

  return (
    <div className="p-4 lg:p-8 max-w-6xl mx-auto space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Badge className="mb-3 bg-purple-500/20 text-purple-300 border-purple-500/30">
            NEW · Hackathon Pitch Feature
          </Badge>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Presentation className="h-8 w-8 text-amber-400" />
            Civic Accountability Passport
          </h1>
          <p className="text-slate-400 mt-2 max-w-2xl">
            The world&apos;s first AI civic case builder that issues a{" "}
            <strong className="text-cyan-300">Proof-of-Attempt Seal</strong> — so citizens can
            prove they formally tried before escalation, media, or ombudsman.
          </p>
        </div>
        <Button asChild variant="secondary">
          <Link href="/case">
            Build Live Case <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>

      {mounted && !caseState && (
        <p className="text-sm text-amber-400/90 border border-amber-500/20 rounded-lg p-3">
          Showing demo passport. Build a case in Case Builder — it auto-syncs here for your live
          pitch.
        </p>
      )}

      {mounted && caseState && (
        <p className="text-sm text-emerald-400/90 border border-emerald-500/20 rounded-lg p-3">
          Live case loaded from your last run. Present this to judges with real data.
        </p>
      )}

      {mounted && (
        <>
          <CaseConnectionMap caseState={caseState} />
          <AccountabilityPassportCard passport={passport} />
          <JudgePitchStudio passport={passport} />
        </>
      )}

      <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-6">
        <h3 className="text-lg font-semibold text-white mb-2">Why judges will remember this</h3>
        <ul className="grid gap-2 sm:grid-cols-2 text-sm text-slate-400">
          <li>• Not another chatbot — 12-agent verified case pipeline</li>
          <li>• Evidence wizard maps uploads to legal requirements</li>
          <li>• Risk Radar predicts rejection before you submit</li>
          <li>• Counter-argument agent prepares you for department pushback</li>
          <li>• Privacy redaction for safe public sharing</li>
          <li>• Proof-of-Attempt Passport — accountability layer no competitor has</li>
        </ul>
      </div>
    </div>
  );
}
