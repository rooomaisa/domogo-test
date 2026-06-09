"use client";

import { cn } from "@/lib/utils";
import { TYPE_OPTIONS, type MeldingType } from "@/lib/meldingen/constants";

interface TypeSelectorProps {
  value?: MeldingType;
  onChange: (value?: MeldingType) => void;
}

export function TypeSelector({ value, onChange }: TypeSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {TYPE_OPTIONS.map((option) => {
        const selected = value === option.value;

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(selected ? undefined : option.value)}
            className={cn(
              "min-h-10 rounded-full border px-4 py-2 text-sm font-medium transition-all",
              selected
                ? "border-[var(--domogo-green)] bg-[var(--domogo-green)] text-white"
                : "border-[#e5e7eb] bg-white text-black hover:border-[var(--domogo-green)]/40 hover:bg-[#fafafa]",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
