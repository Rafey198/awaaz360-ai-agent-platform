"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Network, ZoomIn, ZoomOut } from "lucide-react";
import type { CaseState, UploadedDocument } from "@/lib/schemas/agentSchemas";
import type { IssueCategory } from "@/lib/schemas/agentSchemas";
import {
  buildCaseConnectionMap,
  buildPreviewConnectionMap,
  type ConnectionMapNode,
  type CaseConnectionMapData,
} from "@/lib/civic/caseConnectionMap";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface CaseConnectionMapProps {
  caseState?: CaseState | null;
  complaint?: string;
  uploadedFiles?: UploadedDocument[];
  category?: IssueCategory;
}

const STATUS_COLORS: Record<ConnectionMapNode["status"], string> = {
  done: "#34d399",
  active: "#22d3ee",
  pending: "#64748b",
  missing: "#f87171",
  warning: "#fbbf24",
};

const TYPE_RING: Record<ConnectionMapNode["type"], string> = {
  input: "#a78bfa",
  agent: "#22d3ee",
  evidence: "#fbbf24",
  policy: "#34d399",
  output: "#60a5fa",
  risk: "#f87171",
  passport: "#c084fc",
};

function MapCanvas({ data, scale }: { data: CaseConnectionMapData; scale: number }) {
  const [hovered, setHovered] = useState<string | null>(null);

  const connected = useMemo(() => {
    if (!hovered) return new Set<string>();
    const set = new Set<string>([hovered]);
    for (const e of data.edges) {
      if (e.from === hovered) set.add(e.to);
      if (e.to === hovered) set.add(e.from);
    }
    return set;
  }, [hovered, data.edges]);

  const nodeMap = useMemo(
    () => new Map(data.nodes.map((n) => [n.id, n])),
    [data.nodes]
  );

  return (
    <svg
      viewBox="0 0 700 820"
      className="w-full h-auto min-h-[420px]"
      style={{ transform: `scale(${scale})`, transformOrigin: "top center" }}
    >
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {data.edges.map((e) => {
        const from = nodeMap.get(e.from);
        const to = nodeMap.get(e.to);
        if (!from || !to) return null;
        const lit =
          !hovered || connected.has(e.from) || connected.has(e.to);
        const mx = (from.x + to.x) / 2;
        const my = (from.y + to.y) / 2 - 20;
        return (
          <g key={e.id}>
            <motion.path
              d={`M ${from.x} ${from.y + 18} Q ${mx} ${my} ${to.x} ${to.y - 18}`}
              fill="none"
              stroke={lit ? (e.animated ? "#22d3ee" : "#334155") : "#1e293b"}
              strokeWidth={lit ? 1.5 : 0.5}
              strokeDasharray={e.animated ? "4 4" : undefined}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: lit ? 0.9 : 0.25 }}
              transition={{ duration: 0.8 }}
            />
            {e.label && lit && (
              <text
                x={mx}
                y={my}
                textAnchor="middle"
                className="fill-slate-500 text-[8px]"
              >
                {e.label}
              </text>
            )}
          </g>
        );
      })}

      {data.nodes.map((n) => (
        <MapNodeCircle
          key={n.id}
          node={n}
          dimmed={!!hovered && !connected.has(n.id)}
          onHover={setHovered}
        />
      ))}
    </svg>
  );
}

function MapNodeCircle({
  node,
  dimmed,
  onHover,
}: {
  node: ConnectionMapNode;
  dimmed: boolean;
  onHover: (id: string | null) => void;
}) {
  const color = STATUS_COLORS[node.status];
  const ring = TYPE_RING[node.type];

  return (
    <g
      opacity={dimmed ? 0.25 : 1}
      onMouseEnter={() => onHover(node.id)}
      onMouseLeave={() => onHover(null)}
      style={{ cursor: "pointer" }}
    >
      <circle
        cx={node.x}
        cy={node.y}
        r={22}
        fill="#0f172a"
        stroke={ring}
        strokeWidth={2}
        filter={node.status === "active" ? "url(#glow)" : undefined}
      />
      <circle cx={node.x} cy={node.y} r={6} fill={color} />
      <text
        x={node.x}
        y={node.y + 36}
        textAnchor="middle"
        className="fill-slate-200 text-[9px] font-medium"
      >
        {node.label.length > 20 ? node.label.slice(0, 18) + "…" : node.label}
      </text>
      {node.sublabel && (
        <text
          x={node.x}
          y={node.y + 48}
          textAnchor="middle"
          className="fill-slate-500 text-[7px]"
        >
          {node.sublabel}
        </text>
      )}
    </g>
  );
}

export function CaseConnectionMap({
  caseState,
  complaint = "",
  uploadedFiles = [],
  category = "other",
}: CaseConnectionMapProps) {
  const [scale, setScale] = useState(1);

  const data = useMemo(
    () =>
      caseState
        ? buildCaseConnectionMap(caseState)
        : buildPreviewConnectionMap(complaint, uploadedFiles, category),
    [caseState, complaint, uploadedFiles, category]
  );

  return (
    <Card className="border-cyan-500/20 overflow-hidden">
      <CardHeader className="pb-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-base flex items-center gap-2">
            <Network className="h-5 w-5 text-cyan-400" />
            Case Connection Map
          </CardTitle>
          <div className="flex items-center gap-2">
            {data.category && <Badge variant="muted">{data.category}</Badge>}
            <Badge variant={caseState ? "success" : "warning"}>
              {caseState ? "Live" : "Preview"}
            </Badge>
            <Button variant="ghost" size="sm" onClick={() => setScale((s) => Math.min(s + 0.1, 1.4))}>
              <ZoomIn className="h-3 w-3" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setScale((s) => Math.max(s - 0.1, 0.7))}>
              <ZoomOut className="h-3 w-3" />
            </Button>
          </div>
        </div>
        <p className="text-xs text-slate-500 mt-1">{data.summary}</p>
      </CardHeader>
      <CardContent>
        <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-2 overflow-auto">
          <MapCanvas data={data} scale={scale} />
        </div>
        <div className="mt-3 flex flex-wrap gap-3 text-[10px] text-slate-500">
          {(
            [
              ["done", "Complete"],
              ["active", "Active"],
              ["warning", "Gap"],
              ["missing", "Missing"],
              ["pending", "Pending"],
            ] as const
          ).map(([s, label]) => (
            <span key={s} className="flex items-center gap-1">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ background: STATUS_COLORS[s] }}
              />
              {label}
            </span>
          ))}
          <span className="text-slate-600">· Hover a node to highlight connections</span>
        </div>
      </CardContent>
    </Card>
  );
}
