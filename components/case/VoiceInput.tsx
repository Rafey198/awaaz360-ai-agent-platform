"use client";

import { useState, useRef, useCallback } from "react";
import { Mic, Square, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useClientReady } from "@/lib/hooks/useClientReady";

type VoiceLanguage = "english" | "urdu" | "auto";

interface VoiceInputProps {
  onTranscript: (text: string, language: VoiceLanguage) => void;
  disabled?: boolean;
}

declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognitionInstance;
    webkitSpeechRecognition: new () => SpeechRecognitionInstance;
  }
}

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface SpeechRecognitionEvent {
  resultIndex: number;
  results: SpeechRecognitionResultList;
}

interface SpeechRecognitionResultList {
  length: number;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionResult {
  isFinal: boolean;
  [index: number]: { transcript: string };
}

interface SpeechRecognitionErrorEvent {
  error: string;
}

export function VoiceInput({ onTranscript, disabled }: VoiceInputProps) {
  const mounted = useClientReady();
  const [recording, setRecording] = useState(false);
  const [liveText, setLiveText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<VoiceLanguage>("auto");
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const finalRef = useRef("");

  const supported =
    mounted &&
    typeof window !== "undefined" &&
    !!(window.SpeechRecognition || window.webkitSpeechRecognition);

  const stopRecording = useCallback(() => {
    recognitionRef.current?.stop();
    setRecording(false);
  }, []);

  const startRecording = useCallback(() => {
    if (typeof window === "undefined") return;
    setError(null);
    finalRef.current = "";
    setLiveText("");

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      setError("Speech recognition not supported in this browser.");
      return;
    }

    const recognition = new SR();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang =
      language === "urdu" ? "ur-PK" : language === "english" ? "en-US" : "en-PK";

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const t = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalRef.current += t + " ";
        else interim += t;
      }
      setLiveText((finalRef.current + interim).trim());
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      setError(`Voice error: ${event.error}. Allow microphone access and try Chrome/Edge.`);
      setRecording(false);
    };

    recognition.onend = () => {
      setRecording(false);
      const text = finalRef.current.trim() || liveText.trim();
      if (text) onTranscript(text, language);
      setLiveText("");
    };

    try {
      recognition.start();
      recognitionRef.current = recognition;
      setRecording(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not start microphone");
    }
  }, [language, liveText, onTranscript]);

  if (!mounted) {
    return <div className="h-16" aria-hidden />;
  }

  if (!supported) {
    return (
      <p className="text-xs text-amber-400/80 flex items-center gap-1">
        <AlertCircle className="h-3 w-3" />
        Voice input is not supported in this browser. Please type your complaint.
        Works best in Chrome/Edge on localhost or HTTPS.
      </p>
    );
  }

  return (
    <div className="rounded-lg border border-slate-800 bg-slate-900/40 p-3 space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-slate-500">Voice language:</span>
        {(["auto", "english", "urdu"] as VoiceLanguage[]).map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => setLanguage(l)}
            className={`rounded-full px-2 py-0.5 text-xs capitalize ${
              language === l ? "bg-cyan-500/20 text-cyan-300" : "text-slate-500"
            }`}
          >
            {l === "auto" ? "Auto/Mixed" : l}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        {!recording ? (
          <Button type="button" variant="secondary" size="sm" disabled={disabled} onClick={startRecording}>
            <Mic className="h-4 w-4" /> Start Voice Input
          </Button>
        ) : (
          <Button type="button" variant="outline" size="sm" onClick={stopRecording}>
            <Square className="h-4 w-4" /> Stop Recording
          </Button>
        )}
        {recording && <Badge className="animate-pulse">Recording…</Badge>}
      </div>
      {liveText && (
        <p className="text-sm text-slate-400 italic border-l-2 border-cyan-500/40 pl-3">{liveText}</p>
      )}
      {error && <p className="text-xs text-red-400">{error}</p>}
      <p className="text-[10px] text-slate-600">
        Voice input works best in Chrome/Edge. Browser will request microphone permission.
      </p>
    </div>
  );
}
