import Link from "next/link";

import { AppShell } from "@/components/layout/app-shell";

export default function NieuweMeldingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AppShell
      headerRightSlot={
        <Link href="/taken/meldingen" className="domogo-btn-outline">
          ← Terug naar meldingen
        </Link>
      }
    >
      <div className="mx-auto w-full max-w-3xl">{children}</div>
    </AppShell>
  );
}
