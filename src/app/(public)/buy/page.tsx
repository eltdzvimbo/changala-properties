import { Suspense } from "react";
import { ListingBrowser } from "@/components/ListingBrowser";
import { PageIntro } from "@/components/PageIntro";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Homes for sale",
};

export default function BuyPage() {
  return (
    <>
      <PageIntro kicker="For sale" title="Homes and stands for sale">
        <p>Asking prices in kwacha, for houses, townhouses, and residential stands.</p>
      </PageIntro>
      <Suspense fallback={<p className="px-5 py-10">Loading listings…</p>}>
        <ListingBrowser purpose="sale" />
      </Suspense>
    </>
  );
}
