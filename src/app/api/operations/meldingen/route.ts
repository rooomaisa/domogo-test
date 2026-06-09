import { NextResponse } from "next/server";

import {
  DEFAULT_REPORTER_URGENCY,
  DEFAULT_SOURCE,
  TYPE_OPTIONS,
} from "@/lib/meldingen/constants";
import { getKlantOption } from "@/lib/meldingen/klanten";
import { createMelding, listMeldingen } from "@/lib/meldingen/store";

export async function GET() {
  return NextResponse.json({ meldingen: listMeldingen() });
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Ongeldige JSON" }, { status: 400 });
  }

  const title = typeof body.title === "string" ? body.title.trim() : "";
  const description =
    typeof body.description === "string" ? body.description.trim() : "";

  const fieldErrors: Record<string, string> = {};

  if (!title) {
    fieldErrors.title = "Titel is verplicht";
  }

  if (!description) {
    fieldErrors.description = "Beschrijving is verplicht";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json({ fieldErrors }, { status: 400 });
  }

  const meldingType =
    typeof body.meldingType === "string" &&
    TYPE_OPTIONS.some((option) => option.value === body.meldingType)
      ? body.meldingType
      : undefined;

  const klantId =
    typeof body.klantId === "string" && body.klantId.trim()
      ? body.klantId.trim()
      : undefined;

  const klant = getKlantOption(klantId);

  const screenshot =
    typeof body.screenshot === "object" &&
    body.screenshot !== null &&
    typeof (body.screenshot as { dataUrl?: unknown }).dataUrl === "string" &&
    typeof (body.screenshot as { name?: unknown }).name === "string"
      ? {
          dataUrl: (body.screenshot as { dataUrl: string }).dataUrl,
          name: (body.screenshot as { name: string }).name,
        }
      : undefined;

  const source =
    typeof body.source === "string" && body.source.trim()
      ? body.source.trim()
      : DEFAULT_SOURCE;

  const melding = createMelding({
    title,
    description,
    source,
    reporterUrgency: DEFAULT_REPORTER_URGENCY,
    meldingType: meldingType as Parameters<typeof createMelding>[0]["meldingType"],
    domainId: klant ? "klant" : undefined,
    klantId: klant?.id,
    klantNaam: klant?.naam,
    klantReferentie: klant?.referentie,
    screenshot,
  });

  return NextResponse.json(melding, { status: 201 });
}
