"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";

export function MeldingCreatedToast() {
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const created = searchParams.get("created");

    if (!created) {
      return;
    }

    toast.success(`Melding ${created} is aangemaakt`);
    router.replace(window.location.pathname);
  }, [router, searchParams]);

  return null;
}
