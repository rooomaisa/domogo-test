export const dynamic = "force-dynamic";

import { Plus } from "lucide-react";

import { PageHeading } from "@/components/layout/page-heading";
import { MeldingList } from "@/components/meldingen/melding-list";
import { MeldingPagination } from "@/components/meldingen/melding-pagination";
import { MeldingStatusSummary } from "@/components/meldingen/melding-status-summary";
import { MeldingUrgencyFilter } from "@/components/meldingen/melding-urgency-filter";
import { DomogoPrimaryButton } from "@/components/ui/domogo-button";
import { getUrgencyOption } from "@/lib/meldingen/display";
import {
  buildMeldingenOverviewHref,
  paginateMeldingen,
  parsePageParam,
  parseUrgencyFilter,
} from "@/lib/meldingen/overview-params";
import { listMeldingen } from "@/lib/meldingen/store";

interface MeldingenPageProps {
  searchParams: Promise<{
    urgentie?: string;
    pagina?: string;
  }>;
}

export default async function MeldingenPage({ searchParams }: MeldingenPageProps) {
  const params = await searchParams;
  const urgencyFilter = parseUrgencyFilter(params.urgentie);
  const requestedPage = parsePageParam(params.pagina);

  const allMeldingen = listMeldingen();
  const filteredMeldingen = urgencyFilter
    ? allMeldingen.filter((melding) => melding.reporterUrgency === urgencyFilter)
    : allMeldingen;

  const pagination = paginateMeldingen(filteredMeldingen, requestedPage);
  const urgencyLabel = urgencyFilter ? getUrgencyOption(urgencyFilter)?.label : undefined;

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      <PageHeading
        title="Meldingen"
        description="Overzicht van ingediende meldingen voor triage."
        action={
          <DomogoPrimaryButton href="/taken/meldingen/nieuw" icon={Plus}>
            Nieuwe melding
          </DomogoPrimaryButton>
        }
      />

      <MeldingUrgencyFilter activeUrgency={urgencyFilter} />

      {allMeldingen.length > 0 ? (
        <MeldingStatusSummary meldingen={allMeldingen} />
      ) : null}

      <p className="text-sm text-[var(--domogo-text-muted)]">
        {pagination.totalItems} melding{pagination.totalItems === 1 ? "" : "en"}
        {urgencyLabel ? ` · filter: ${urgencyLabel}` : ""}
        {pagination.totalPages > 1
          ? ` · pagina ${pagination.currentPage} van ${pagination.totalPages}`
          : ""}
        {" · klik voor details"}
      </p>

      {allMeldingen.length === 0 ? (
        <div className="domogo-panel p-6 md:p-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-base font-semibold text-black">
                Nog geen meldingen
              </h2>
              <p className="text-[15px] leading-relaxed text-[var(--domogo-text-muted)]">
                Dien je eerste melding in. Na het invullen verschijnt deze hier
                voor triage.
              </p>
            </div>
            <DomogoPrimaryButton href="/taken/meldingen/nieuw" icon={Plus}>
              Nieuwe melding
            </DomogoPrimaryButton>
          </div>
        </div>
      ) : filteredMeldingen.length === 0 ? (
        <div className="domogo-panel p-6 md:p-8">
          <div className="space-y-4">
            <div className="space-y-2">
              <h2 className="text-base font-semibold text-black">
                Geen meldingen met deze urgentie
              </h2>
              <p className="text-[15px] leading-relaxed text-[var(--domogo-text-muted)]">
                Er zijn geen meldingen gevonden voor urgentie{" "}
                <span className="font-medium text-black">{urgencyLabel}</span>.
              </p>
            </div>
            <DomogoPrimaryButton href={buildMeldingenOverviewHref()}>
              Filter wissen
            </DomogoPrimaryButton>
          </div>
        </div>
      ) : (
        <>
          <MeldingList meldingen={pagination.items} />
          <MeldingPagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            totalItems={pagination.totalItems}
            urgentie={urgencyFilter}
          />
        </>
      )}
    </div>
  );
}
