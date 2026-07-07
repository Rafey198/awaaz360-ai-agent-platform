"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import type { FollowUpQuestionOutput, FollowUpAnswer } from "@/lib/schemas/agentSchemas";

interface FollowUpQuestionsProps {
  questions?: FollowUpQuestionOutput;
  answers: FollowUpAnswer[];
  onAnswerChange: (questionId: string, answer: string) => void;
}

export function FollowUpQuestions({
  questions,
  answers,
  onAnswerChange,
}: FollowUpQuestionsProps) {
  if (!questions?.should_ask || questions.questions.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Follow-Up Questions</CardTitle>
        <p className="text-xs text-slate-500">
          Optional — answers improve score and draft quality. You can continue without them.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {questions.questions.map((q) => (
          <div key={q.question_id} className="space-y-1">
            <div className="flex gap-2 items-center">
              <Badge variant={q.priority === "high" ? "error" : "warning"}>{q.priority}</Badge>
              <span className="text-sm text-slate-200">{q.question}</span>
            </div>
            <p className="text-xs text-slate-500">{q.why_needed}</p>
            <Input
              placeholder="Your answer (optional)"
              value={answers.find((a) => a.question_id === q.question_id)?.answer || ""}
              onChange={(e) => onAnswerChange(q.question_id, e.target.value)}
            />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
