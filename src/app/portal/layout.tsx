import type { Metadata } from "next";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { PortalNav } from "@/components/PortalNav";
import { landlord } from "@/lib/data";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    default: "Landlord account",
    template: "%s · Changala Properties",
  },
};

export default function PortalLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-[#f6f4f0]">
      <header className="border-b border-line bg-sheet">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5">
          <div className="min-w-0">
            <Link href="/" className="font-serif text-lg leading-none">
              Changala
            </Link>
            <p className="truncate text-xs text-muted">
              {landlord.name} · sample account
            </p>
          </div>
          <Suspense fallback={null}>
            <PortalNav />
          </Suspense>
        </div>
        <p className="border-t border-line px-5 py-2 text-center text-xs text-muted">
          Sample figures. Commission is a {site.commissionLabel}.
        </p>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-8 pb-24 md:pb-10">{children}</main>
    </div>
  );
}
