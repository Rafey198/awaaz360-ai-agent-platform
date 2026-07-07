export interface DocumentChunk {
  chunk_id: string;
  source: string;
  category: string;
  content: string;
  keywords: string[];
}

const CHUNK_SIZE = 800;
const OVERLAP = 180;

function extractKeywords(text: string): string[] {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 3);

  const freq = new Map<string, number>();
  for (const w of words) {
    freq.set(w, (freq.get(w) || 0) + 1);
  }

  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([w]) => w);
}

export function chunkDocument(
  source: string,
  text: string,
  prefix = "chunk",
  category = "general"
): DocumentChunk[] {
  const chunks: DocumentChunk[] = [];
  const clean = text.replace(/\r\n/g, "\n").trim();

  if (clean.length <= CHUNK_SIZE) {
    return [
      {
        chunk_id: `${prefix}_001`,
        source,
        category,
        content: clean,
        keywords: extractKeywords(clean),
      },
    ];
  }

  let start = 0;
  let index = 1;

  while (start < clean.length) {
    const end = Math.min(start + CHUNK_SIZE, clean.length);
    const slice = clean.slice(start, end).trim();

    if (slice.length > 0) {
      chunks.push({
        chunk_id: `${prefix}_${String(index).padStart(3, "0")}`,
        source,
        category,
        content: slice,
        keywords: extractKeywords(slice),
      });
      index++;
    }

    if (end >= clean.length) break;
    start = end - OVERLAP;
  }

  return chunks;
}
