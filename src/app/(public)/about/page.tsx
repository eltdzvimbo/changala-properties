import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro kicker="The agency" title="A managing agent for Lusaka.">
        <p>
          Changala Properties handles rentals and sales. The work that should set the agency apart is the
          landlord account: a record of what was collected, what was spent, and what was paid out.
        </p>
      </PageIntro>
      <div className="mx-auto max-w-[1700px] space-y-5 px-5 py-8 leading-7">
        <p className="max-w-2xl">
          The office in this prototype is in Rhodes Park. The homes on the site are in Kabulonga, Ibex Hill,
          Woodlands, Roma, Chalala, and Meanwood. Kitwe and Ndola can be added when there is stock there.
        </p>
        <p className="max-w-2xl">
          Rent is collected by bank transfer, Airtel Money, and MTN MoMo. Owners open the same figures on a phone
          that they would on a desk.
        </p>
        <p className="max-w-2xl text-sm text-muted">
          This website is a concept mockup. The phone number {site.phoneDisplay} is a sample, and the photographs
          are reference images of Zambian houses, not a live inventory.
        </p>
        <p>
          <Link href="/contact" className="underline decoration-copper underline-offset-4">
            Contact the sample office
          </Link>
        </p>
      </div>
    </>
  );
}
