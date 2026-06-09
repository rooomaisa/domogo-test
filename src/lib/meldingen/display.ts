import {
  DOMAIN_OPTIONS,
  STATUS_OPTIONS,
  TYPE_OPTIONS,
  URGENCY_OPTIONS,
  type MeldingStatus,
  type MeldingType,
  type ReporterUrgency,
} from "./constants";

export function getUrgencyOption(value: ReporterUrgency) {
  return URGENCY_OPTIONS.find((option) => option.value === value);
}

export function getDomainOption(domainId?: string) {
  if (!domainId) {
    return undefined;
  }

  return DOMAIN_OPTIONS.find((option) => option.id === domainId);
}

export function getTypeOption(meldingType?: MeldingType) {
  if (!meldingType) {
    return undefined;
  }

  return TYPE_OPTIONS.find((option) => option.value === meldingType);
}

export function getStatusOption(status: MeldingStatus) {
  return STATUS_OPTIONS.find((option) => option.value === status);
}

export function formatMeldingDate(isoDate: string) {
  return new Intl.DateTimeFormat("nl-NL", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(isoDate));
}

export function formatStatusLabel(status: MeldingStatus) {
  return getStatusOption(status)?.label ?? status;
}
