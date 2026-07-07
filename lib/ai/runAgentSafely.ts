import type { AgentTraceEntry } from "@/lib/schemas/agentSchemas";

export async function runAgentSafely<T>(
  agentName: string,
  fn: () => Promise<T>,
  fallback: T,
  onTrace?: (entry: AgentTraceEntry) => void,
  onError?: (msg: string) => void
): Promise<T> {
  const start = Date.now();
  try {
    const result = await fn();
    onTrace?.({
      agent: agentName,
      status: "done",
      summary: `${agentName} completed`,
      timestamp: new Date().toISOString(),
      duration_ms: Date.now() - start,
      raw: result,
    });
    return result;
  } catch (error) {
    const msg = error instanceof Error ? error.message : `${agentName} failed`;
    onError?.(msg);
    onTrace?.({
      agent: agentName,
      status: "error",
      summary: `${msg} — using fallback`,
      timestamp: new Date().toISOString(),
      duration_ms: Date.now() - start,
      raw: fallback,
    });
    return fallback;
  }
}
