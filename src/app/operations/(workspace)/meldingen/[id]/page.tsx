import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { MeldingCreatedToast } from "@/components/meldingen/melding-created-toast";
import { MeldingDetailView } from "@/components/meldingen/melding-detail-view";
import { getMelding } from "@/lib/meldingen/store";

interface MeldingDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function MeldingDetailPage({ params }: MeldingDetailPageProps) {
  const { id } = await params;
  const melding = getMelding(id);

  if (!melding) {
    notFound();
  }

  return (
    <div className="mx-auto w-full max-w-3xl space-y-8">
      <Suspense fallback={null}>
        <MeldingCreatedToast />
      </Suspense>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="domogo-page-title">Melding ingediend</h1>
          <p className="mt-2 text-[15px] leading-relaxed text-[var(--domogo-text-muted)]">
            Je melding staat klaar voor triage. Hieronder zie je wat je hebt
            doorgegeven.
          </p>
        </div>
        <Link href="/taken/meldingen" className="domogo-btn-outline shrink-0">
          ← Terug naar meldingen
        </Link>
      </div>

      <MeldingDetailView melding={melding} />
    </div>
  );
}
