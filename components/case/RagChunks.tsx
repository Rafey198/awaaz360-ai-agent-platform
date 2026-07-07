"use client";

import { motion } from "framer-motion";
import type { RagChunk, DraftingAgentOutput, RagPolicyAgentOutput } from "@/lib/schemas/agentSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface RagChunksProps {
  chunks: RagChunk[];
  draft?: DraftingAgentOutput;
  rag?: RagPolicyAgentOutput;
}

export function RagChunks({ chunks, draft, rag }: RagChunksProps) {
  const citedIds = new Set(draft?.citations.map((c) => c.chunk_id) || []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Policy Retrieval — RAG Chunks</CardTitle>
        <p className="text-xs text-slate-500">
          Industry-wise policy retrieval — category-filtered chunks only
        </p>
        {rag?.category_warning && (
          <p className="text-sm text-amber-400 mt-2">{rag.category_warning}</p>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        {chunks.length === 0 ? (
          <p className="text-sm text-amber-400">
            No policy chunks retrieved for this category. Upload relevant SOP documents.
          </p>
        ) : (
          chunks.map((chunk, i) => (
            <motion.div
              key={chunk.chunk_id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="rounded-lg border border-slate-800 bg-slate-900/40 p-4"
            >
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <Badge variant="muted">{chunk.chunk_id}</Badge>
                <Badge variant="default">{chunk.category || "general"}</Badge>
                <span className="text-xs text-slate-500">{chunk.source}</span>
                <Badge variant="default">
                  {Math.round(chunk.relevance_score * 100)}% relevant
                </Badge>
                {(citedIds.has(chunk.chunk_id) || chunk.used_in_draft) && (
                  <Badge variant="success">Used in Draft</Badge>
                )}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {chunk.content.length > 280
                  ? chunk.content.slice(0, 280) + "..."
                  : chunk.content}
              </p>
            </motion.div>
          ))
        )}
      </CardContent>
    </Card>
  );
}
