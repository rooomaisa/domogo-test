import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

interface OperationsHeaderProps {
  rightSlot?: ReactNode;
}

function DomogoLogo() {
  return (
    <Link href="/" className="inline-flex shrink-0 items-center">
      <Image
        src="/domogo-logo.png"
        alt="domogo"
        width={146}
        height={53}
        priority
        className="h-[60px] w-auto"
      />
    </Link>
  );
}

function UserProfile() {
  return (
    <div className="flex items-center gap-2">
      <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--domogo-green)] text-[11px] font-bold leading-none tracking-wide text-white">
        YT
      </div>
      <span className="text-[15px] font-normal leading-none text-black">
        Yassine test
      </span>
    </div>
  );
}

export function OperationsHeader({ rightSlot }: OperationsHeaderProps) {
  return (
    <header className="border-b border-zinc-100 bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-5 sm:px-10 lg:px-14">
        <DomogoLogo />
        {rightSlot ?? <UserProfile />}
      </div>
    </header>
  );
}
