import { cn } from "@/lib/utils";
import { getStatusOption } from "@/lib/meldingen/display";
import type { MeldingStatus } from "@/lib/meldingen/constants";

interface MeldingStatusBadgeProps {
  status: MeldingStatus;
  size?: "sm" | "md";
  className?: string;
}

export function MeldingStatusBadge({
  status,
  size = "md",
  className,
}: MeldingStatusBadgeProps) {
  const option = getStatusOption(status);

  if (!option) {
    return null;
  }

  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center gap-1.5 rounded-lg border font-semibold leading-none",
        size === "sm" && "px-2 py-1 text-[11px]",
        size === "md" && "px-2.5 py-1.5 text-xs",
        option.badgeClass,
        className,
      )}
    >
      <span
        className={cn("shrink-0 rounded-full", size === "sm" ? "size-1.5" : "size-2", option.dotClass)}
        aria-hidden
      />
      <span className="truncate">{option.label}</span>
    </span>
  );
}
