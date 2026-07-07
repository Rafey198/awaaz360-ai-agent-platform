import { NextRequest, NextResponse } from "next/server";
import { initializeDemoDocuments, getDemoDocumentList, rebuildChunksFromStore } from "@/lib/rag/demoDocuments";
import { vectorStore } from "@/lib/rag/vectorStore";

export async function GET() {
  initializeDemoDocuments();

  return NextResponse.json({
    documents: getDemoDocumentList(),
    chunks: vectorStore.getAll().map((c) => ({
      chunk_id: c.chunk_id,
      source: c.source,
      category: c.category,
      content: c.content,
      keywords: c.keywords,
    })),
    count: vectorStore.count(),
  });
}

export async function DELETE() {
  vectorStore.clear();
  initializeDemoDocuments();

  return NextResponse.json({
    success: true,
    message: "Store cleared and demo documents reloaded",
    count: vectorStore.count(),
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json();

  if (body.action === "rebuild") {
    const chunks = rebuildChunksFromStore();
    return NextResponse.json({
      success: true,
      count: chunks.length,
      chunks: chunks.map((c) => c.chunk_id),
    });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
