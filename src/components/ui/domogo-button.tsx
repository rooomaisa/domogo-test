import Link from "next/link";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

export function DomogoPrimaryButton({
  href,
  children,
  icon: Icon,
  className,
  type = "button",
  disabled,
  onClick,
}: {
  href?: string;
  children: React.ReactNode;
  icon?: LucideIcon;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
}) {
  const styles = cn("domogo-btn-primary", disabled && "pointer-events-none opacity-50", className);

  const content = (
    <>
      {Icon ? <Icon className="size-4" strokeWidth={2.5} /> : null}
      {children}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={styles}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} onClick={onClick} className={styles}>
      {content}
    </button>
  );
}

export function DomogoOutlineButton({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={cn("domogo-btn-outline", className)}>
      {children}
    </Link>
  );
}
