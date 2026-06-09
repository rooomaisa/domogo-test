import Image from "next/image";

import { MeldingStatusBadge } from "@/components/meldingen/melding-status-badge";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import {
  formatMeldingDate,
  getDomainOption,
  getTypeOption,
  getUrgencyOption,
} from "@/lib/meldingen/display";
import type { Melding } from "@/lib/meldingen/store";

interface MeldingDetailViewProps {
  melding: Melding;
}

function ReadOnlyField({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-lg border border-input bg-[#fafafa] px-3 py-3 text-base text-black",
        className,
      )}
    >
      {children}
    </div>
  );
}

function EmptyOptionalField({ label }: { label: string }) {
  return (
    <ReadOnlyField className="border-dashed bg-white text-sm text-[var(--domogo-text-muted)]">
      {label}
    </ReadOnlyField>
  );
}

export function MeldingDetailView({ melding }: MeldingDetailViewProps) {
  const urgency = getUrgencyOption(melding.reporterUrgency);
  const domain = getDomainOption(melding.domainId);
  const type = getTypeOption(melding.meldingType);

  return (
    <div className="domogo-panel p-6 md:p-8">
      <div className="space-y-8">
        <div className="flex flex-wrap items-center gap-2">
          <MeldingStatusBadge status={melding.status} />
          <span className="inline-flex items-center rounded-full bg-[var(--domogo-green-soft)] px-3 py-1 text-sm font-semibold text-[var(--domogo-green-icon)]">
            {melding.code}
          </span>
          {urgency ? (
            <span
              className={cn(
                "inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold ring-0",
                urgency.selectedClass,
              )}
            >
              {urgency.label}
            </span>
          ) : null}
          {domain ? (
            <span className="inline-flex items-center rounded-md border border-[var(--domogo-border)] bg-white px-2 py-0.5 text-[11px] font-medium text-black">
              {domain.label}
            </span>
          ) : null}
          <span className="text-sm text-[var(--domogo-text-muted)]">
            Ingediend {formatMeldingDate(melding.createdAt)}
          </span>
        </div>

        <div className="space-y-2">
          <Label className="text-black">Klant</Label>
          {melding.klantNaam ? (
            <ReadOnlyField>
              <p className="font-medium">{melding.klantNaam}</p>
              {melding.klantReferentie ? (
                <p className="mt-1 text-sm text-[var(--domogo-text-muted)]">
                  {melding.klantReferentie}
                </p>
              ) : null}
            </ReadOnlyField>
          ) : (
            <EmptyOptionalField label="Geen klant gekoppeld" />
          )}
        </div>

        <div className="space-y-2">
          <Label className="text-black">Wat is er mis?</Label>
          <ReadOnlyField className="flex min-h-12 items-center">
            {melding.title}
          </ReadOnlyField>
        </div>

        <div className="space-y-2">
          <Label className="text-black">Beschrijving</Label>
          <ReadOnlyField className="min-h-28 whitespace-pre-wrap leading-relaxed">
            {melding.description}
          </ReadOnlyField>
        </div>

        <div className="space-y-2">
          <Label className="text-black">Screenshot</Label>
          {melding.screenshot ? (
            <div className="overflow-hidden rounded-lg border border-[var(--domogo-border)] bg-white">
              <div className="relative aspect-video w-full bg-[#fafafa]">
                <Image
                  src={melding.screenshot.dataUrl}
                  alt={melding.screenshot.name}
                  fill
                  unoptimized
                  className="object-contain p-2"
                />
              </div>
              <p className="border-t border-[var(--domogo-border)] px-3 py-2 text-xs text-[var(--domogo-text-muted)]">
                {melding.screenshot.name}
              </p>
            </div>
          ) : (
            <EmptyOptionalField label="Geen screenshot toegevoegd" />
          )}
        </div>

        <div className="space-y-3">
          <div>
            <Label className="text-black">Type melding</Label>
            <p className="text-sm text-[var(--domogo-text-muted)]">Optioneel</p>
          </div>
          {type ? (
            <span className="inline-flex min-h-10 items-center rounded-full border border-[var(--domogo-green)] bg-[var(--domogo-green)] px-4 py-2 text-sm font-medium text-white">
              {type.label}
            </span>
          ) : (
            <EmptyOptionalField label="Nog niet ingevuld — triage vult dit aan" />
          )}
        </div>
      </div>
    </div>
  );
}
