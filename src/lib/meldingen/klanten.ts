export interface KlantOption {
  id: string;
  naam: string;
  referentie: string;
  plaats: string;
}

export const KLANT_OPTIONS: KlantOption[] = [
  { id: "klant-001", naam: "Jan de Vries", referentie: "KD-1024", plaats: "Amsterdam" },
  { id: "klant-002", naam: "Maria Jansen", referentie: "KD-2048", plaats: "Utrecht" },
  { id: "klant-003", naam: "Pieter Bakker", referentie: "KD-3091", plaats: "Rotterdam" },
  { id: "klant-004", naam: "Sophie van Dijk", referentie: "KD-4112", plaats: "Den Haag" },
  { id: "klant-005", naam: "Ahmed El Amrani", referentie: "KD-5123", plaats: "Eindhoven" },
  { id: "klant-006", naam: "Lisa Vermeer", referentie: "KD-6140", plaats: "Groningen" },
  { id: "klant-007", naam: "Tom Hendriks", referentie: "KD-7155", plaats: "Breda" },
  { id: "klant-008", naam: "Eva Smit", referentie: "KD-8166", plaats: "Nijmegen" },
];

export function getKlantOption(klantId?: string) {
  if (!klantId) {
    return undefined;
  }

  return KLANT_OPTIONS.find((klant) => klant.id === klantId);
}

export const MAX_SCREENSHOT_SIZE_BYTES = 5 * 1024 * 1024;

export const ALLOWED_SCREENSHOT_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
] as const;
