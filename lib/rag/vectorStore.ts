import type { DocumentChunk } from "@/lib/rag/chunker";

export interface StoredChunk extends DocumentChunk {
  embedding?: number[];
}

class InMemoryVectorStore {
  private chunks: StoredChunk[] = [];

  addChunks(newChunks: StoredChunk[]) {
    this.chunks.push(...newChunks);
  }

  setChunks(newChunks: StoredChunk[]) {
    this.chunks = [...newChunks];
  }

  getAll(): StoredChunk[] {
    return [...this.chunks];
  }

  clear() {
    this.chunks = [];
  }

  count(): number {
    return this.chunks.length;
  }

  removeBySource(source: string) {
    this.chunks = this.chunks.filter((c) => c.source !== source);
  }
}

const globalStore = globalThis as typeof globalThis & {
  __awaaz360VectorStore?: InMemoryVectorStore;
};

if (!globalStore.__awaaz360VectorStore) {
  globalStore.__awaaz360VectorStore = new InMemoryVectorStore();
}

export const vectorStore = globalStore.__awaaz360VectorStore;
