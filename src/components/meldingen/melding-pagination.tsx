import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { buildMeldingenOverviewHref } from "@/lib/meldingen/overview-params";
import { MELDINGEN_PAGE_SIZE, type ReporterUrgency } from "@/lib/meldingen/constants";

interface MeldingPaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  urgentie?: ReporterUrgency;
}

function getVisiblePages(currentPage: number, totalPages: number) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = new Set<number>([1, totalPages, currentPage]);

  if (currentPage > 1) {
    pages.add(currentPage - 1);
  }

  if (currentPage < totalPages) {
    pages.add(currentPage + 1);
  }

  return Array.from(pages).sort((a, b) => a - b);
}

export function MeldingPagination({
  currentPage,
  totalPages,
  totalItems,
  urgentie,
}: MeldingPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const visiblePages = getVisiblePages(currentPage, totalPages);
  const startItem = (currentPage - 1) * MELDINGEN_PAGE_SIZE + 1;
  const endItem = Math.min(currentPage * MELDINGEN_PAGE_SIZE, totalItems);

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-[var(--domogo-text-muted)]">
        {startItem}–{endItem} van {totalItems} melding
        {totalItems === 1 ? "" : "en"}
      </p>

      <nav aria-label="Paginering meldingen" className="flex items-center gap-1">
        <Link
          href={buildMeldingenOverviewHref({
            urgentie,
            pagina: currentPage > 1 ? currentPage - 1 : 1,
          })}
          aria-disabled={currentPage <= 1}
          className={cn(
            "inline-flex size-9 items-center justify-center rounded-lg border border-[var(--domogo-border)] bg-white text-black transition-colors hover:bg-[#fafafa]",
            currentPage <= 1 && "pointer-events-none opacity-40",
          )}
          aria-label="Vorige pagina"
        >
          <ChevronLeft className="size-4" />
        </Link>

        {visiblePages.map((page, index) => {
          const previousPage = visiblePages[index - 1];
          const showEllipsis = previousPage !== undefined && page - previousPage > 1;

          return (
            <span key={page} className="flex items-center gap-1">
              {showEllipsis ? (
                <span className="px-1 text-sm text-[var(--domogo-text-muted)]">…</span>
              ) : null}
              <Link
                href={buildMeldingenOverviewHref({ urgentie, pagina: page })}
                aria-current={page === currentPage ? "page" : undefined}
                className={cn(
                  "inline-flex min-w-9 items-center justify-center rounded-lg border px-3 py-2 text-sm font-semibold transition-colors",
                  page === currentPage
                    ? "border-[var(--domogo-green)] bg-[var(--domogo-green)] text-white"
                    : "border-[var(--domogo-border)] bg-white text-black hover:bg-[#fafafa]",
                )}
              >
                {page}
              </Link>
            </span>
          );
        })}

        <Link
          href={buildMeldingenOverviewHref({
            urgentie,
            pagina: currentPage < totalPages ? currentPage + 1 : totalPages,
          })}
          aria-disabled={currentPage >= totalPages}
          className={cn(
            "inline-flex size-9 items-center justify-center rounded-lg border border-[var(--domogo-border)] bg-white text-black transition-colors hover:bg-[#fafafa]",
            currentPage >= totalPages && "pointer-events-none opacity-40",
          )}
          aria-label="Volgende pagina"
        >
          <ChevronRight className="size-4" />
        </Link>
      </nav>
    </div>
  );
}
