"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface JsonCardProps {
  data: unknown;
  className?: string;
}

export function JsonCard({ data, className }: JsonCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={cn("mt-2", className)}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-300"
      >
        {open ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
        Raw JSON
      </button>
      {open && (
        <pre className="mt-1 max-h-40 overflow-auto rounded bg-slate-950/80 p-2 text-[10px] text-slate-400">
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </div>
  );
}
