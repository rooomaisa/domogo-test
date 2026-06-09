import Link from "next/link";

import { MeldingStatusBadge } from "@/components/meldingen/melding-status-badge";
import { cn } from "@/lib/utils";
import { getDomainOption, getTypeOption, getUrgencyOption } from "@/lib/meldingen/display";
import { formatMeldingListDate } from "@/lib/meldingen/seed";
import type { Melding } from "@/lib/meldingen/store";

interface MeldingListProps {
  meldingen: Melding[];
}

const DESKTOP_GRID =
  "md:grid md:grid-cols-[8.5rem_4.5rem_minmax(0,1fr)_5rem_5.5rem_6.5rem_5.5rem] md:items-center md:gap-3";

function CompactChip({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center truncate rounded-md border px-2 py-0.5 text-[11px] font-semibold leading-none",
        className,
      )}
    >
      {label}
    </span>
  );
}

export function MeldingList({ meldingen }: MeldingListProps) {
  return (
    <div className="domogo-panel overflow-hidden">
      <div
        className={cn(
          "hidden border-b border-[var(--domogo-border)] bg-[#fafafa] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-[var(--domogo-text-muted)]",
          DESKTOP_GRID,
        )}
      >
        <span>Status</span>
        <span>Code</span>
        <span>Melding</span>
        <span>Urgentie</span>
        <span>Domein</span>
        <span>Type</span>
        <span className="text-right">Ingediend</span>
      </div>

      <ul className="divide-y divide-[var(--domogo-border)]">
        {meldingen.map((melding) => {
          const urgency = getUrgencyOption(melding.reporterUrgency);
          const domain = getDomainOption(melding.domainId);
          const type = getTypeOption(melding.meldingType);

          return (
            <li key={melding.id}>
              <Link
                href={`/taken/meldingen/${melding.id}`}
                className={cn(
                  "block px-4 py-3 transition-colors hover:bg-[#fafafa]",
                  DESKTOP_GRID,
                )}
              >
                <div className="flex items-start justify-between gap-3 md:block">
                  <MeldingStatusBadge status={melding.status} />
                  <span className="text-[11px] text-[var(--domogo-text-muted)] md:hidden">
                    {formatMeldingListDate(melding.createdAt)}
                  </span>
                </div>

                <div className="mt-2 flex items-center justify-between gap-3 md:mt-0">
                  <span className="text-sm font-semibold text-[var(--domogo-green-icon)]">
                    {melding.code}
                  </span>
                </div>

                <div className="mt-1 min-w-0 md:mt-0">
                  <p className="truncate text-sm font-medium text-black">
                    {melding.title}
                  </p>
                  {melding.klantNaam ? (
                    <p className="mt-0.5 truncate text-xs text-[var(--domogo-green-icon)]">
                      {melding.klantNaam}
                    </p>
                  ) : null}
                  <div className="mt-2 flex flex-wrap items-center gap-1.5 md:hidden">
                    {urgency ? (
                      <CompactChip
                        label={urgency.label}
                        className={cn(urgency.selectedClass, "ring-0")}
                      />
                    ) : null}
                    {domain ? (
                      <CompactChip
                        label={domain.label}
                        className="border-[var(--domogo-border)] bg-white text-black"
                      />
                    ) : null}
                    {type ? (
                      <CompactChip
                        label={type.label}
                        className="border-[var(--domogo-green)] bg-[var(--domogo-green-soft)] text-[var(--domogo-green-icon)]"
                      />
                    ) : null}
                  </div>
                  <p className="mt-1 truncate text-xs text-[var(--domogo-text-muted)] md:hidden">
                    {melding.description}
                  </p>
                </div>

                <div className="hidden md:block">
                  {urgency ? (
                    <CompactChip
                      label={urgency.label}
                      className={cn(urgency.selectedClass, "ring-0")}
                    />
                  ) : null}
                </div>

                <div className="hidden md:block">
                  {domain ? (
                    <CompactChip
                      label={domain.label}
                      className="border-[var(--domogo-border)] bg-white text-black"
                    />
                  ) : (
                    <span className="text-xs text-[var(--domogo-text-muted)]">—</span>
                  )}
                </div>

                <div className="hidden md:block">
                  {type ? (
                    <CompactChip
                      label={type.label}
                      className="border-[var(--domogo-green)] bg-[var(--domogo-green-soft)] text-[var(--domogo-green-icon)]"
                    />
                  ) : (
                    <span className="text-xs text-[var(--domogo-text-muted)]">—</span>
                  )}
                </div>

                <div className="hidden text-right text-xs text-[var(--domogo-text-muted)] md:block">
                  {formatMeldingListDate(melding.createdAt)}
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
