import Link from "next/link";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto grid max-w-[1700px] gap-8 px-5 py-10 sm:grid-cols-3">
        <div>
          <p className="font-serif text-xl">Changala Properties</p>
          <p className="mt-2 text-sm leading-6 text-muted">
            Rentals and sales in Lusaka. Landlords get a statement of every kwacha.
          </p>
        </div>
        <div className="text-sm leading-6">
          <p>{site.office}</p>
          <p className="text-muted">{site.hours}</p>
          <p className="mt-2">
            <a href={`tel:${site.phoneTel}`} className="underline decoration-copper underline-offset-4">
              {site.phoneDisplay}
            </a>
          </p>
          <p className="text-xs text-muted">Sample phone number for this mockup.</p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <Link href="/landlords" className="underline decoration-copper underline-offset-4">
            For landlords
          </Link>
          <Link href="/portal" className="underline decoration-copper underline-offset-4">
            Sample landlord account
          </Link>
          <Link href="/contact" className="underline decoration-copper underline-offset-4">
            Contact
          </Link>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-[1700px] px-5 py-4 text-xs leading-5 text-muted">
          Concept mockup for discussion. Listings, names, the phone number, and the figures are samples.
          Commission is shown at a {site.commissionLabel}. Photographs are of Zambian houses and streets from
          Wikimedia Commons, including Wiki Loves Africa, and they are not this agency&apos;s stock.
        </p>
      </div>
    </footer>
  );
}
