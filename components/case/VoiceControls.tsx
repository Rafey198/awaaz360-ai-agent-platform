"use client";

import { useState, useRef } from "react";
import { Volume2, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useClientReady } from "@/lib/hooks/useClientReady";

interface VoiceControlsProps {
  complaintText?: string;
  whatsappSummary?: string;
  actionPlanSummary?: string;
}

export function VoiceControls({
  complaintText,
  whatsappSummary,
  actionPlanSummary,
}: VoiceControlsProps) {
  const mounted = useClientReady();
  const [speaking, setSpeaking] = useState(false);
  const [voiceLang, setVoiceLang] = useState<"en" | "ur">("en");
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const supported = mounted && typeof window !== "undefined" && "speechSynthesis" in window;

  const speak = (text: string) => {
    if (!supported || !text) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = voiceLang === "ur" ? "ur-PK" : "en-US";
    u.rate = 0.95;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    utteranceRef.current = u;
    setSpeaking(true);
    window.speechSynthesis.speak(u);
  };

  const stop = () => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  if (!mounted) {
    return <div className="h-9" aria-hidden />;
  }

  if (!supported) {
    return (
      <p className="text-xs text-slate-500">
        Voice output is not supported in this browser.
      </p>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <select
        value={voiceLang}
        onChange={(e) => setVoiceLang(e.target.value as "en" | "ur")}
        className="rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-300"
      >
        <option value="en">English voice</option>
        <option value="ur">Urdu/Hindi voice</option>
      </select>
      {complaintText && (
        <Button variant="ghost" size="sm" onClick={() => speak(complaintText)} disabled={speaking}>
          <Volume2 className="h-3 w-3" /> Read Complaint
        </Button>
      )}
      {whatsappSummary && (
        <Button variant="ghost" size="sm" onClick={() => speak(whatsappSummary)} disabled={speaking}>
          <Volume2 className="h-3 w-3" /> Read WhatsApp Summary
        </Button>
      )}
      {actionPlanSummary && (
        <Button variant="ghost" size="sm" onClick={() => speak(actionPlanSummary)} disabled={speaking}>
          <Volume2 className="h-3 w-3" /> Read Action Plan
        </Button>
      )}
      {speaking && (
        <Button variant="outline" size="sm" onClick={stop}>
          <Square className="h-3 w-3" /> Stop Voice
        </Button>
      )}
    </div>
  );
}
