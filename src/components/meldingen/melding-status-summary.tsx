import { MeldingStatusBadge } from "@/components/meldingen/melding-status-badge";
import { STATUS_OPTIONS, type MeldingStatus } from "@/lib/meldingen/constants";
import type { Melding } from "@/lib/meldingen/store";

interface MeldingStatusSummaryProps {
  meldingen: Melding[];
}

export function MeldingStatusSummary({ meldingen }: MeldingStatusSummaryProps) {
  const counts = STATUS_OPTIONS.reduce<Record<MeldingStatus, number>>(
    (accumulator, option) => {
      accumulator[option.value] = meldingen.filter(
        (melding) => melding.status === option.value,
      ).length;
      return accumulator;
    },
    {
      nieuw: 0,
      in_behandeling: 0,
      wacht_op_klant: 0,
      opgelost: 0,
      gesloten: 0,
    },
  );

  return (
    <div className="domogo-panel p-4 md:p-5">
      <p className="mb-3 text-sm font-semibold text-black">Statusoverzicht</p>
      <div className="flex flex-wrap gap-2">
        {STATUS_OPTIONS.map((option) => (
          <div
            key={option.value}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--domogo-border)] bg-white px-3 py-2"
          >
            <MeldingStatusBadge status={option.value} size="sm" />
            <span className="text-sm font-semibold tabular-nums text-black">
              {counts[option.value]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
