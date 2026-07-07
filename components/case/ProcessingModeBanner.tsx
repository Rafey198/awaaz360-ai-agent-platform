"use client";

import { Badge } from "@/components/ui/badge";
import { FlaskConical, Zap } from "lucide-react";

interface ProcessingModeBannerProps {
  mode: "live" | "demo" | null;
  loading?: boolean;
  notice?: string | null;
}

export function ProcessingModeBanner({
  mode,
  loading,
  notice,
}: ProcessingModeBannerProps) {
  if (loading) {
    return (
      <div className="mb-4 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-4 py-3 flex items-center gap-2">
        <Zap className="h-4 w-4 text-cyan-400 animate-pulse" />
        <span className="text-sm text-cyan-200">Running agent pipeline...</span>
      </div>
    );
  }

  if (!mode) return null;

  if (mode === "demo") {
    return (
      <div className="mb-4 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FlaskConical className="h-4 w-4 text-amber-400" />
          <span className="text-sm font-medium text-amber-200">
            {notice ||
              "Demo mode: Add API keys in environment variables to enable live AI features."}
          </span>
        </div>
        <Badge variant="warning">Pre-saved electricity demo</Badge>
      </div>
    );
  }

  return (
    <div className="mb-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 flex items-center gap-2">
      <Zap className="h-4 w-4 text-emerald-400" />
      <span className="text-sm font-medium text-emerald-200">
        Live Mode — Processing your actual input
      </span>
    </div>
  );
}
