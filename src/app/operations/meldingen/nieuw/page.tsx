import { redirect } from "next/navigation";

import { PageHeading } from "@/components/layout/page-heading";
import { NieuweMeldingForm } from "@/components/meldingen/nieuwe-melding-form";
import { requireMeldingenCreateAccess } from "@/lib/auth/operations-access";

export default async function NieuweMeldingPage() {
  const hasAccess = await requireMeldingenCreateAccess();

  if (!hasAccess) {
    redirect("/taken/meldingen");
  }

  return (
    <div className="space-y-8">
      <PageHeading
        title="Melding doorgeven"
        description="Beschrijf kort wat er mis is. Triage vult de rest aan."
      />
      <NieuweMeldingForm />
    </div>
  );
}
