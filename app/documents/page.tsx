"use client";

import { useState, useEffect, useRef } from "react";
import { Upload, RefreshCw, Trash2, Search, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface ChunkInfo {
  chunk_id: string;
  source: string;
  content: string;
  keywords: string[];
}

interface DocInfo {
  filename: string;
  source: string;
  label: string;
}

export default function DocumentsPage() {
  const [chunks, setChunks] = useState<ChunkInfo[]>([]);
  const [documents, setDocuments] = useState<DocInfo[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const fileRef = useRef<HTMLInputElement>(null);

  const loadDocs = async () => {
    const res = await fetch("/api/documents");
    const data = await res.json();
    setChunks(data.chunks || []);
    setDocuments(data.documents || []);
    setLoading(false);
  };

  const fetchDocs = async () => {
    setLoading(true);
    await loadDocs();
  };

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadDocs();
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const handleUpload = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    await fetch("/api/upload", { method: "POST", body: formData });
    fetchDocs();
  };

  const handleClear = async () => {
    await fetch("/api/documents", { method: "DELETE" });
    fetchDocs();
  };

  const handleRebuild = async () => {
    await fetch("/api/documents", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "rebuild" }),
    });
    fetchDocs();
  };

  const filtered = chunks.filter(
    (c) =>
      c.content.toLowerCase().includes(search.toLowerCase()) ||
      c.source.toLowerCase().includes(search.toLowerCase()) ||
      c.chunk_id.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4 lg:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Policy Documents & RAG Library</h1>
        <p className="text-sm text-slate-400 mt-1">
          Demo policy excerpts — upload TXT/PDF to extend the knowledge base
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3 mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Preloaded Demo Documents</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {documents.map((d) => (
              <div
                key={d.filename}
                className="flex items-center gap-2 rounded-lg border border-slate-800 p-3"
              >
                <FileText className="h-4 w-4 text-cyan-400 shrink-0" />
                <div>
                  <p className="text-sm text-slate-200">{d.source}</p>
                  <Badge variant="muted" className="mt-1 text-[10px]">{d.label}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Manage RAG Store</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div
              className="flex cursor-pointer flex-col items-center rounded-lg border border-dashed border-slate-700 p-6 hover:border-cyan-500/40 transition-colors"
              onClick={() => fileRef.current?.click()}
            >
              <Upload className="h-8 w-8 text-slate-500 mb-2" />
              <p className="text-sm text-slate-400">Upload PDF or TXT policy document</p>
              <input
                ref={fileRef}
                type="file"
                className="hidden"
                accept=".txt,.pdf"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleUpload(f);
                }}
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="secondary" onClick={handleRebuild}>
                <RefreshCw className="h-4 w-4" /> Rebuild Chunks
              </Button>
              <Button variant="outline" onClick={handleClear}>
                <Trash2 className="h-4 w-4" /> Clear & Reload Demo
              </Button>
            </div>
            <p className="text-xs text-slate-500">
              {chunks.length} chunks in RAG store • Chunk size ~800 tokens • Overlap ~180 tokens
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Searchable RAG Library</CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <Input
                placeholder="Search chunks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-slate-400">Loading...</p>
          ) : filtered.length === 0 ? (
            <p className="text-amber-400 text-sm">No chunks found. Rebuild or upload documents.</p>
          ) : (
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {filtered.map((chunk) => (
                <div
                  key={chunk.chunk_id}
                  className="rounded-lg border border-slate-800 p-4"
                >
                  <div className="flex flex-wrap gap-2 mb-2">
                    <Badge>{chunk.chunk_id}</Badge>
                    <span className="text-xs text-slate-500">{chunk.source}</span>
                  </div>
                  <p className="text-sm text-slate-300">{chunk.content}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {chunk.keywords.slice(0, 6).map((k) => (
                      <Badge key={k} variant="muted" className="text-[10px]">{k}</Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
