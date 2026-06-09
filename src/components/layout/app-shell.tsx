import type { ReactNode } from "react";

import { AppFooter } from "@/components/layout/app-footer";
import { OperationsHeader } from "@/components/layout/operations-header";
import { cn } from "@/lib/utils";

interface AppShellProps {
  children: React.ReactNode;
  headerRightSlot?: ReactNode;
  mainClassName?: string;
}

export function AppShell({
  children,
  headerRightSlot,
  mainClassName,
}: AppShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50">
      <OperationsHeader rightSlot={headerRightSlot} />
      <main
        className={cn(
          "mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-6 py-10 sm:px-10 sm:py-14 lg:px-14",
          mainClassName,
        )}
      >
        {children}
      </main>
      <AppFooter />
    </div>
  );
}
