import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro kicker="Contact" title="Call, or send a WhatsApp.">
        <p>WhatsApp is the direct line. The number below is a sample for this mockup.</p>
      </PageIntro>
      <div className="mx-auto grid max-w-[1700px] gap-8 px-5 py-8 md:grid-cols-2">
        <div className="border border-line bg-paper p-5">
          <p className="font-serif text-2xl">{site.office}</p>
          <p className="mt-3 text-sm leading-6 text-muted">{site.hours}</p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            <a href={`tel:${site.phoneTel}`} className="bg-ink px-4 py-3 text-center text-sm text-sand">
              Call {site.phoneDisplay}
            </a>
            <a href={site.whatsapp} className="border border-ink px-4 py-3 text-center text-sm">
              Open WhatsApp
            </a>
          </div>
        </div>
        <div className="leading-7">
          <p>Ask about a home that is listed, or about placing a property under management.</p>
          <p className="mt-4">
            Coverage in this prototype is Lusaka, with Kitwe and Ndola named for later.
          </p>
        </div>
      </div>
    </>
  );
}
