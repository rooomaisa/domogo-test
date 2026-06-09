import {
  DOMAIN_OPTIONS,
  TYPE_OPTIONS,
  URGENCY_OPTIONS,
  type MeldingStatus,
  type MeldingType,
  type ReporterUrgency,
} from "./constants";
import type { Melding } from "./store";

const DEMO_TITLES = [
  "Klant heeft verkeerde meter ontvangen",
  "Portaal laadt niet na inloggen",
  "Offerte PDF wordt niet gegenereerd",
  "Verkeerd adres in klantdossier",
  "Meterstand komt niet door in systeem",
  "Dubbele factuur verstuurd naar klant",
  "SMS-bevestiging niet ontvangen",
  "Schouwafspraak dubbel ingepland",
  "Vergroeningsvoorstel toont oude tarieven",
  "Partner krijgt geen API-toegang",
  "Dashboard toont verkeerde omzet",
  "Klacht over wachttijd adviseur",
  "Contract ontbreekt in dossier",
  "Foutmelding bij upload foto's",
  "Verkeerde adviseur gekoppeld aan lead",
  "Rapportage export stopt halverwege",
  "Klant kan afspraak niet wijzigen",
  "E-mail template toont placeholder tekst",
  "Meterwissel niet gesynchroniseerd",
  "Interne melding: processtap ontbreekt",
];

const DEMO_DESCRIPTIONS = [
  "Gemeld door adviseur via telefoon. Klant wacht op terugkoppeling.",
  "Sinds vanochtend zichtbaar bij meerdere collega's in de regio.",
  "Impact op doorlooptijd triage en klanttevredenheid.",
  "Probleem trad op na laatste release van het portaal.",
  "Herproduceerbaar in Chrome op desktop.",
];

function pick<T>(items: readonly T[], index: number): T {
  return items[index % items.length]!;
}

const DEMO_STATUSES: MeldingStatus[] = [
  "nieuw",
  "nieuw",
  "in_behandeling",
  "in_behandeling",
  "wacht_op_klant",
  "opgelost",
  "gesloten",
];

function pickStatus(index: number): MeldingStatus {
  if (index < 8) {
    return "nieuw";
  }

  return pick(DEMO_STATUSES, index);
}

export function ensureDemoMeldingen(
  meldingen: Map<string, Melding>,
  getCounter: () => number,
  setCounter: (value: number) => void,
  targetCount = 50,
) {
  if (meldingen.size >= targetCount) {
    ensureDemoStatuses(meldingen);
    return;
  }

  const toCreate = targetCount - meldingen.size;
  let counter = getCounter();
  const now = Date.now();

  for (let index = 0; index < toCreate; index++) {
    const id = crypto.randomUUID();
    const code = `M-${String(counter++).padStart(4, "0")}`;
    const urgency = pick(URGENCY_OPTIONS, index).value as ReporterUrgency;
    const domain = pick(DOMAIN_OPTIONS, index + 2);
    const type = pick(TYPE_OPTIONS, index + 1);

    const melding: Melding = {
      id,
      code,
      title: pick(DEMO_TITLES, index),
      description: pick(DEMO_DESCRIPTIONS, index),
      source: "intern",
      reporterUrgency: urgency,
      meldingType: index % 4 === 0 ? undefined : (type.value as MeldingType),
      domainId: index % 5 === 0 ? undefined : domain.id,
      status: pickStatus(index),
      createdAt: new Date(now - index * 1000 * 60 * 47).toISOString(),
    };

    meldingen.set(id, melding);
  }

  setCounter(counter);
  ensureDemoStatuses(meldingen);
}

function ensureDemoStatuses(meldingen: Map<string, Melding>) {
  const demoItems = Array.from(meldingen.values())
    .filter((melding) => DEMO_TITLES.includes(melding.title))
    .sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );

  demoItems.forEach((melding, index) => {
    meldingen.set(melding.id, {
      ...melding,
      status: pickStatus(index),
    });
  });
}

export function formatMeldingListDate(isoDate: string) {
  return new Intl.DateTimeFormat("nl-NL", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(isoDate));
}
