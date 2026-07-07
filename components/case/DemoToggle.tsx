"use client";

import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";

interface DemoToggleProps {
  enabled: boolean;
  onChange: (v: boolean) => void;
}

export function DemoToggle({ enabled, onChange }: DemoToggleProps) {
  return (
    <div
      className={`flex items-center justify-between rounded-lg border px-4 py-3 ${
        enabled
          ? "border-amber-500/30 bg-amber-500/10"
          : "border-emerald-500/20 bg-emerald-500/5"
      }`}
    >
      <div>
        <p className="text-sm font-medium text-slate-200">
          {enabled ? "Demo Mode ON" : "Live Mode (Demo OFF)"}
        </p>
        <p className="text-xs text-slate-500">
          {enabled
            ? "Uses pre-saved electricity demo — no API calls"
            : "Processes your actual complaint and uploaded files via Gemini"}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <Badge variant={enabled ? "warning" : "success"}>
          {enabled ? "DEMO" : "LIVE"}
        </Badge>
        <Switch checked={enabled} onCheckedChange={onChange} />
      </div>
    </div>
  );
}
