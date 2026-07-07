import { NextResponse } from "next/server";
import { getDemoCaseState } from "@/lib/demo/demoResponse";
import { initializeDemoDocuments, getDemoDocumentList } from "@/lib/rag/demoDocuments";
import { vectorStore } from "@/lib/rag/vectorStore";

export async function GET() {
  initializeDemoDocuments();

  return NextResponse.json({
    success: true,
    demo: getDemoCaseState(),
    documents: getDemoDocumentList(),
    chunk_count: vectorStore.count(),
    chunks: vectorStore.getAll().map((c) => ({
      chunk_id: c.chunk_id,
      source: c.source,
      category: c.category,
      content: c.content.slice(0, 200) + "...",
      keywords: c.keywords,
    })),
  });
}
