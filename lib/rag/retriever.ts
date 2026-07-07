import type { RagChunk } from "@/lib/schemas/agentSchemas";
import { vectorStore } from "@/lib/rag/vectorStore";

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 2);
}

function scoreChunk(
  queryTokens: string[],
  content: string,
  keywords: string[],
  categoryBoost: number
): number {
  const contentTokens = new Set(tokenize(content));
  const keywordSet = new Set(keywords);

  let score = categoryBoost;
  for (const token of queryTokens) {
    if (contentTokens.has(token)) score += 2;
    if (keywordSet.has(token)) score += 3;
  }

  const maxPossible = queryTokens.length * 5 + categoryBoost || 1;
  return Math.min(1, score / maxPossible);
}

export interface RetrieveOptions {
  query: string;
  category?: string;
  documentText?: string;
  topK?: number;
}

export function retrieveChunks(options: RetrieveOptions): RagChunk[] {
  const { query, category, documentText = "", topK = 5 } = options;
  const fullQuery = `${query} ${documentText}`.trim();
  const queryTokens = tokenize(fullQuery);
  const all = vectorStore.getAll();

  if (all.length === 0) return [];

  const scored = all
    .map((chunk) => {
      const categoryBoost =
        category && chunk.category === category
          ? 0.35
          : chunk.category === "general"
          ? 0.1
          : category && chunk.category !== category
          ? -0.15
          : 0;

      return {
        chunk_id: chunk.chunk_id,
        source: chunk.source,
        category: chunk.category,
        content: chunk.content,
        relevance_score: Math.max(
          0,
          scoreChunk(queryTokens, chunk.content, chunk.keywords, categoryBoost)
        ),
        used_in_draft: false,
      };
    })
    .filter((c) => c.relevance_score > 0.05)
    .sort((a, b) => b.relevance_score - a.relevance_score);

  let results = scored.slice(0, topK);

  // Prefer category-specific chunks; exclude wrong categories when we have matches
  if (category) {
    const categoryMatches = results.filter((c) => c.category === category);
    if (categoryMatches.length >= 2) {
      results = categoryMatches.slice(0, topK);
    } else if (categoryMatches.length === 1) {
      results = [
        ...categoryMatches,
        ...results.filter((c) => c.category !== category).slice(0, topK - 1),
      ];
    }
  }

  // Do NOT fall back to arbitrary electricity chunks for wrong category
  if (results.length === 0 && category) {
    const categoryOnly = all
      .filter((c) => c.category === category)
      .slice(0, topK)
      .map((chunk, i) => ({
        chunk_id: chunk.chunk_id,
        source: chunk.source,
        category: chunk.category,
        content: chunk.content,
        relevance_score: Math.max(0.25, 0.5 - i * 0.08),
        used_in_draft: false,
      }));
    if (categoryOnly.length > 0) return categoryOnly;
  }

  if (results.length === 0) {
    return [];
  }

  return results;
}
