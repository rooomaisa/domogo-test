import type { MeldingStatus, MeldingType, ReporterUrgency } from "./constants";
import { ensureDemoMeldingen } from "./seed";

export interface MeldingScreenshot {
  dataUrl: string;
  name: string;
}

export interface Melding {
  id: string;
  code: string;
  title: string;
  description: string;
  source: string;
  reporterUrgency: ReporterUrgency;
  meldingType?: MeldingType;
  domainId?: string;
  klantId?: string;
  klantNaam?: string;
  klantReferentie?: string;
  screenshot?: MeldingScreenshot;
  status: MeldingStatus;
  createdAt: string;
}

const globalStore = globalThis as typeof globalThis & {
  __domogoMeldingen?: Map<string, Melding>;
  __domogoMeldingCounter?: number;
};

const meldingen = globalStore.__domogoMeldingen ?? new Map<string, Melding>();
const getCounter = () => globalStore.__domogoMeldingCounter ?? 1;
const setCounter = (value: number) => {
  globalStore.__domogoMeldingCounter = value;
};

globalStore.__domogoMeldingen = meldingen;

export function createMelding(data: {
  title: string;
  description: string;
  source?: string;
  reporterUrgency?: ReporterUrgency;
  meldingType?: MeldingType;
  domainId?: string;
  klantId?: string;
  klantNaam?: string;
  klantReferentie?: string;
  screenshot?: MeldingScreenshot;
}): Melding {
  const id = crypto.randomUUID();
  const counter = getCounter();
  const code = `M-${String(counter).padStart(4, "0")}`;
  setCounter(counter + 1);

  const melding: Melding = {
    id,
    code,
    title: data.title,
    description: data.description,
    source: data.source ?? "intern",
    reporterUrgency: data.reporterUrgency ?? "normaal",
    meldingType: data.meldingType,
    domainId: data.domainId,
    klantId: data.klantId,
    klantNaam: data.klantNaam,
    klantReferentie: data.klantReferentie,
    screenshot: data.screenshot,
    status: "nieuw",
    createdAt: new Date().toISOString(),
  };

  meldingen.set(id, melding);
  return melding;
}

export function getMelding(id: string): Melding | undefined {
  return meldingen.get(id);
}

export function listMeldingen(): Melding[] {
  ensureDemoMeldingen(meldingen, getCounter, setCounter);

  return Array.from(meldingen.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}
