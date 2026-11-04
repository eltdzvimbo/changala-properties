import { Suspense, type ReactNode } from "react";
import { ContactBar } from "@/components/ContactBar";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Suspense fallback={<div className="h-16 border-b border-line bg-sand" />}>
        <SiteHeader />
      </Suspense>
      <main className="flex-1 pb-16 md:pb-0">{children}</main>
      <SiteFooter />
      <ContactBar />
    </>
  );
}
