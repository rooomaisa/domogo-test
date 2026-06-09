import Link from "next/link";

import { cn } from "@/lib/utils";
import { URGENCY_OPTIONS, type ReporterUrgency } from "@/lib/meldingen/constants";
import { buildMeldingenOverviewHref } from "@/lib/meldingen/overview-params";

interface MeldingUrgencyFilterProps {
  activeUrgency?: ReporterUrgency;
}

export function MeldingUrgencyFilter({ activeUrgency }: MeldingUrgencyFilterProps) {
  return (
    <div className="domogo-panel p-4 md:p-5">
      <div className="space-y-3">
        <div>
          <p className="text-sm font-semibold text-black">Filter op urgentie</p>
          <p className="text-sm text-[var(--domogo-text-muted)]">
            Toon alleen meldingen met de gekozen urgentie
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href={buildMeldingenOverviewHref()}
            className={cn(
              "inline-flex min-h-10 items-center rounded-xl border px-4 py-2 text-sm font-semibold transition-colors",
              !activeUrgency
                ? "border-[var(--domogo-green)] bg-[var(--domogo-green)] text-white"
                : "border-[var(--domogo-border)] bg-white text-black hover:bg-[#fafafa]",
            )}
          >
            Alle
          </Link>

          {URGENCY_OPTIONS.map((option) => {
            const selected = activeUrgency === option.value;

            return (
              <Link
                key={option.value}
                href={buildMeldingenOverviewHref({ urgentie: option.value })}
                className={cn(
                  "inline-flex min-h-10 items-center rounded-xl border px-4 py-2 text-sm font-semibold transition-colors",
                  selected ? option.selectedClass : option.idleClass,
                )}
              >
                {option.label}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
