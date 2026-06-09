import {
  MELDINGEN_PAGE_SIZE,
  URGENCY_OPTIONS,
  type ReporterUrgency,
} from "./constants";

export function parseUrgencyFilter(value?: string): ReporterUrgency | undefined {
  if (!value) {
    return undefined;
  }

  return URGENCY_OPTIONS.some((option) => option.value === value)
    ? (value as ReporterUrgency)
    : undefined;
}

export function parsePageParam(value?: string): number {
  const parsed = Number.parseInt(value ?? "1", 10);

  if (!Number.isFinite(parsed) || parsed < 1) {
    return 1;
  }

  return parsed;
}

export function buildMeldingenOverviewHref(options?: {
  urgentie?: ReporterUrgency;
  pagina?: number;
}) {
  const params = new URLSearchParams();

  if (options?.urgentie) {
    params.set("urgentie", options.urgentie);
  }

  if (options?.pagina && options.pagina > 1) {
    params.set("pagina", String(options.pagina));
  }

  const query = params.toString();

  return `/taken/meldingen${query ? `?${query}` : ""}`;
}

export function paginateMeldingen<T>(items: T[], page: number) {
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / MELDINGEN_PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * MELDINGEN_PAGE_SIZE;
  const itemsOnPage = items.slice(start, start + MELDINGEN_PAGE_SIZE);

  return {
    items: itemsOnPage,
    totalItems,
    totalPages,
    currentPage,
    pageSize: MELDINGEN_PAGE_SIZE,
  };
}
