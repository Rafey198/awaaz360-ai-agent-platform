import { NextRequest, NextResponse } from "next/server";
import { chunkDocument } from "@/lib/rag/chunker";
import { vectorStore } from "@/lib/rag/vectorStore";
import { initializeDemoDocuments } from "@/lib/rag/demoDocuments";

async function extractText(file: File): Promise<string> {
  const filename = file.name.toLowerCase();
  const ext = filename.split(".").pop();

  if (ext === "txt" || file.type === "text/plain") {
    return await file.text();
  }

  if (ext === "pdf") {
    return `[PDF: ${file.name}] — upload TXT for full text parsing. Filename available for simulation.`;
  }

  if (["png", "jpg", "jpeg", "webp"].includes(ext || "")) {
    return `[Image: ${file.name}] — OCR simulation uses filename heuristics.`;
  }

  return `[File: ${file.name}]`;
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const files = formData.getAll("files") as File[];
    const singleFile = formData.get("file") as File | null;
    const allFiles = files.length > 0 ? files : singleFile ? [singleFile] : [];

    if (allFiles.length === 0) {
      return NextResponse.json({ error: "No files provided" }, { status: 400 });
    }

    initializeDemoDocuments();

    const results = [];

    for (const file of allFiles) {
      const content = await extractText(file);
      const source = `Uploaded: ${file.name}`;
      const prefix = `upload_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      const chunks = chunkDocument(source, content, prefix, "general");
      vectorStore.addChunks(chunks);

      results.push({
        filename: file.name,
        mimeType: file.type,
        size: file.size,
        content: content.slice(0, 500),
        chunks_added: chunks.length,
        chunk_ids: chunks.map((c) => c.chunk_id),
      });
    }

    return NextResponse.json({
      success: true,
      files_processed: results.length,
      results,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Upload failed" },
      { status: 500 }
    );
  }
}
