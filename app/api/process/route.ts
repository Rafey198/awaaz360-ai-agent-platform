import { NextRequest, NextResponse } from "next/server";
import { runOrchestrator } from "@/lib/ai/agents/orchestrator";
import { isAIConfigured } from "@/lib/ai/aiClient";

const DEMO_MODE_NOTICE =
  "Demo mode: Add API keys in environment variables to enable live AI features.";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const complaint =
      (body.complaint as string) || (body.raw_input as string) || "";
    const voiceTranscript = body.voiceTranscript as string | undefined;
    const location = (body.location as string) || (body.area as string);
    const demoMode = body.demoMode === true;
    const uploadedDocuments = body.uploadedDocuments || body.uploaded_documents;

    if (!complaint.trim() && !voiceTranscript?.trim()) {
      return NextResponse.json(
        { error: "Complaint text or voice transcript is required" },
        { status: 400 }
      );
    }

    const raw_input = [complaint, voiceTranscript].filter(Boolean).join("\n").trim();
    const missingLiveProvider = !isAIConfigured();
    const useDemo =
      demoMode || process.env.DEMO_MODE === "true" || missingLiveProvider;

    const result = await runOrchestrator({
      raw_input,
      area: location,
      voiceTranscript,
      voiceLanguage: body.voiceLanguage,
      inputSource: body.inputSource,
      uploaded_documents: uploadedDocuments,
      followUpAnswers: body.followUpAnswers,
      demoMode: useDemo,
    });

    return NextResponse.json({
      success: true,
      processingMode: useDemo ? "demo" : "live",
      demoNotice: missingLiveProvider ? DEMO_MODE_NOTICE : undefined,
      data: result,
    });
  } catch (error) {
    console.error("Process route error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Processing failed. Do not use demo fallback in live mode.",
      },
      { status: 500 }
    );
  }
}
