"use client";

import { cn } from "@/lib/utils";
import {
  DEFAULT_REPORTER_URGENCY,
  URGENCY_OPTIONS,
  type ReporterUrgency,
} from "@/lib/meldingen/constants";

interface UrgencySelectorProps {
  value: ReporterUrgency;
  onChange: (value: ReporterUrgency) => void;
}

export function UrgencySelector({ value, onChange }: UrgencySelectorProps) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
      {URGENCY_OPTIONS.map((option) => {
        const selected = value === option.value;

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={cn(
              "min-h-12 rounded-xl border px-3 py-3 text-sm font-semibold transition-all",
              selected ? option.selectedClass : option.idleClass,
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export { DEFAULT_REPORTER_URGENCY };
