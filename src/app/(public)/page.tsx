import Image from "next/image";
import Link from "next/link";
import { HomeSearch } from "@/components/HomeSearch";
import { PropertyCard } from "@/components/PropertyCard";
import { areas, getStatement, properties } from "@/lib/data";
import { formatZmw } from "@/lib/format";
import { site } from "@/lib/site";

export default function HomePage() {
  const featured = properties.filter((property) => property.featured);
  const statement = getStatement();
  const deductions = statement.commission + statement.repairs;

  return (
    <>
      <section className="mx-auto grid max-w-[1700px] gap-8 px-5 pb-8 pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-muted">
            Lusaka · Rentals and sales
          </p>
          <h1 className="mt-3 font-serif text-5xl leading-[0.95] sm:text-6xl">
            Your rent, accounted for.
          </h1>
          <p className="mt-5 max-w-md text-lg leading-8 text-muted">
            Changala Properties lets and sells homes in Lusaka. Landlords receive a monthly statement of rent,
            deductions, and the balance paid to their bank.
          </p>
        </div>
        <div className="relative aspect-[16/10] w-full bg-sand-deep">
          <Image
            src="/photos/suburbs.jpg"
            alt="A Lusaka suburban road lined with boundary walls"
            fill
            priority
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
            style={{ objectPosition: "center 45%" }}
          />
        </div>
      </section>

      <section className="mx-auto max-w-[1700px] px-5 pb-14">
        <HomeSearch />
      </section>

      <section className="mx-auto max-w-[1700px] px-5 pb-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-serif text-3xl">A few of the homes</h2>
          <Link href="/rent" className="text-sm underline decoration-copper underline-offset-4">
            All to let
          </Link>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {featured.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      <section className="bg-ink text-sand">
        <div className="mx-auto max-w-[1700px] px-5 py-12">
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-sand/70">
            Sample statement · Mrs Banda · {statement.label}
          </p>
          <h2 className="mt-3 max-w-xl font-serif text-4xl leading-tight">
            Rent in, repairs explained, balance paid.
          </h2>
          <dl className="mt-8 grid gap-6 sm:grid-cols-3">
            <div>
              <dt className="text-sm text-sand/70">Rent received</dt>
              <dd className="mt-1 font-serif text-3xl tabular-nums">{formatZmw(statement.rentIn)}</dd>
            </div>
            <div>
              <dt className="text-sm text-sand/70">Deductions</dt>
              <dd className="mt-1 font-serif text-3xl tabular-nums">{formatZmw(deductions)}</dd>
            </div>
            <div>
              <dt className="text-sm text-sand/70">Paid to her bank</dt>
              <dd className="mt-1 font-serif text-3xl tabular-nums text-copper-soft">
                {formatZmw(statement.netTransferred)}
              </dd>
            </div>
          </dl>
          <p className="mt-6 max-w-xl text-sm leading-6 text-sand/75">
            Commission in this sample is a {site.commissionLabel}. The geyser repair at the Kabulonga townhouse is
            the other deduction.
          </p>
          <Link
            href="/landlords"
            className="mt-6 inline-block border border-sand/40 px-4 py-2 text-sm hover:bg-sand hover:text-ink"
          >
            How the landlord account works
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-[1700px] px-5 py-14">
        <h2 className="font-serif text-3xl">How a managed rental works</h2>
        <ol className="mt-6 grid gap-6 md:grid-cols-3">
          <li className="border-t-2 border-copper pt-4">
            <p className="text-sm text-muted">01</p>
            <p className="mt-2 leading-7">We let the property and name the tenant on the account.</p>
          </li>
          <li className="border-t-2 border-copper pt-4">
            <p className="text-sm text-muted">02</p>
            <p className="mt-2 leading-7">Rent arrives by bank transfer, Airtel Money, or MTN MoMo.</p>
          </li>
          <li className="border-t-2 border-copper pt-4">
            <p className="text-sm text-muted">03</p>
            <p className="mt-2 leading-7">The statement ends with the amount paid to the owner&apos;s bank.</p>
          </li>
        </ol>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-[1700px] px-5 py-12">
          <h2 className="font-serif text-3xl">Areas</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {areas.map((area) => (
              <li key={area}>
                <Link href={`/rent?area=${encodeURIComponent(area)}`} className="inline-block border border-line bg-paper px-3 py-2 text-sm">
                  {area}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">Lusaka today. Kitwe and Ndola when an owner asks.</p>
        </div>
      </section>
    </>
  );
}
