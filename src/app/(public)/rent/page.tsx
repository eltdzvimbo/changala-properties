import { Suspense } from "react";
import { ListingBrowser } from "@/components/ListingBrowser";
import { PageIntro } from "@/components/PageIntro";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Homes to let",
};

export default function RentPage() {
  return (
    <>
      <PageIntro kicker="To let" title="Homes to let in Lusaka">
        <p>Monthly rent in kwacha. Managed homes carry a note on the property page.</p>
      </PageIntro>
      <Suspense fallback={<p className="px-5 py-10">Loading listings…</p>}>
        <ListingBrowser purpose="rent" />
      </Suspense>
    </>
  );
}
