"use client";

import { Button } from "@/components/ui/button";
import { TEST_SCENARIOS } from "@/lib/constants/testScenarios";
import type { TestScenario } from "@/lib/constants/testScenarios";

interface ScenarioButtonsProps {
  onSelect: (scenario: TestScenario) => void;
  disabled?: boolean;
}

export function ScenarioButtons({ onSelect, disabled }: ScenarioButtonsProps) {
  return (
    <div className="space-y-2">
      <p className="text-xs text-slate-500">
        Test scenarios (fills input only — does not force demo unless Demo Mode is ON)
      </p>
      <div className="flex flex-wrap gap-2">
        {TEST_SCENARIOS.map((s) => (
          <Button
            key={s.id}
            variant="outline"
            size="sm"
            disabled={disabled}
            onClick={() => onSelect(s)}
          >
            {s.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
