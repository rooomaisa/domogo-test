"use client";

import { cn } from "@/lib/utils";
import { DOMAIN_OPTIONS } from "@/lib/meldingen/constants";

interface DomainSelectorProps {
  value?: string;
  onChange: (value?: string) => void;
}

export function DomainSelector({ value, onChange }: DomainSelectorProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {DOMAIN_OPTIONS.map((option) => {
        const selected = value === option.id;
        const Icon = option.icon;

        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(selected ? undefined : option.id)}
            className={cn(
              "flex min-h-[88px] flex-col items-center justify-center gap-2 rounded-xl border px-2 py-4 text-center text-sm font-medium transition-all",
              selected
                ? "border-[var(--domogo-green)] bg-[var(--domogo-green-soft)] text-black ring-2 ring-[var(--domogo-green)]/30"
                : "border-[#e5e7eb] bg-white text-black hover:border-[var(--domogo-green)]/40 hover:bg-[#fafafa]",
            )}
          >
            <span className="flex size-10 items-center justify-center rounded-lg bg-[var(--domogo-green-soft)] text-[var(--domogo-green-icon)]">
              <Icon className="size-5" />
            </span>
            <span className="leading-tight">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
