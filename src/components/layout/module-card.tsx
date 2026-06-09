import type { LucideIcon } from "lucide-react";
import Link from "next/link";

interface ModuleCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href?: string;
}

export function ModuleCard({
  title,
  description,
  icon: Icon,
  href,
}: ModuleCardProps) {
  const content = (
    <>
      <div className="mb-3 flex shrink-0 items-start gap-3 sm:mb-4 sm:flex-col sm:gap-0">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[var(--domogo-green-soft)] text-[var(--domogo-green-icon)] sm:size-12">
          <Icon className="size-5 sm:size-6" strokeWidth={1.75} />
        </span>
        <h2 className="text-base font-semibold leading-snug text-zinc-900 sm:mt-3 sm:text-lg">
          {title}
        </h2>
      </div>
      <p className="text-sm leading-relaxed text-zinc-500">{description}</p>
    </>
  );

  const className =
    "group flex min-h-[5.75rem] flex-col rounded-xl border border-zinc-100 bg-white p-4 transition-[border-color] duration-200 hover:border-zinc-200 focus-visible:border-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--domogo-green)] focus-visible:ring-offset-2 sm:min-h-0 sm:p-5";

  if (href) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }

  return <div className={className}>{content}</div>;
}
