"use client";

import { motion } from "framer-motion";
import {
  Shield,
  Fingerprint,
  Calendar,
  Building2,
  FileCheck,
  Hash,
  Clock,
} from "lucide-react";
import type { AccountabilityPassport } from "@/lib/civic/accountabilityPassport";
import { formatDateTimeUtc } from "@/lib/utils/formatDate";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

interface AccountabilityPassportCardProps {
  passport: AccountabilityPassport;
  compact?: boolean;
}

export function AccountabilityPassportCard({
  passport,
  compact,
}: AccountabilityPassportCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative"
    >
      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-emerald-500/20 blur-lg" />
      <Card className="relative overflow-hidden border-cyan-500/30 bg-slate-950/90">
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <CardContent className={compact ? "p-5" : "p-8"}>
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Shield className="h-5 w-5 text-cyan-400" />
                <span className="text-xs uppercase tracking-widest text-cyan-400/80">
                  Civic Accountability Passport
                </span>
              </div>
              <h3 className="text-xl font-bold text-white">
                Proof-of-Attempt Seal
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Tamper-evident record — show this if they say &quot;we never received your complaint&quot;
              </p>
            </div>
            <Badge variant="success" className="shrink-0">
              VERIFIED
            </Badge>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 mb-6">
            <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                <Fingerprint className="h-3 w-3" /> Passport ID
              </div>
              <p className="font-mono text-sm text-cyan-300">{passport.passport_id}</p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                <Hash className="h-3 w-3" /> Case Seal
              </div>
              <p className="font-mono text-sm text-emerald-300">{passport.case_hash}</p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                <Building2 className="h-3 w-3" /> Department
              </div>
              <p className="text-sm text-slate-300 line-clamp-2">{passport.department}</p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                <Clock className="h-3 w-3" /> Response due by
              </div>
              <p className="text-sm text-amber-300">{passport.response_due_by}</p>
            </div>
          </div>

          {!compact && (
            <>
              <p className="text-sm text-slate-400 italic border-l-2 border-slate-700 pl-3 mb-4">
                &quot;{passport.citizen_issue}&quot;
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="muted">{passport.category}</Badge>
                <Badge variant="default">{passport.readiness_score}/100 ready</Badge>
                <Badge variant="success">
                  {passport.quality_gates_passed}/{passport.quality_gates_total} gates
                </Badge>
                <Badge variant="muted">{passport.evidence_count} evidence files</Badge>
              </div>
            </>
          )}

          <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-4">
            <div className="flex items-center gap-2 text-xs text-emerald-400 mb-2">
              <FileCheck className="h-4 w-4" /> Official Proof Statement
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{passport.proof_statement}</p>
          </div>

          <div className="mt-4 flex items-center gap-2 text-[10px] text-slate-600">
            <Calendar className="h-3 w-3" />
            Issued {formatDateTimeUtc(passport.issued_at)} · Next escalation Day{" "}
            {passport.escalation_day}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
