import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  getProperty,
  getTenancy,
  lastRent,
  maintenanceFor,
  portfolioProperties,
  propertyTransactions,
} from "@/lib/data";
import { formatDate, formatZmw } from "@/lib/format";

export function generateStaticParams() {
  return portfolioProperties().map((property) => ({ id: property.id }));
}

export async function generateMetadata(props: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await props.params;
  const property = getProperty(id);
  return { title: property ? property.address : "Property" };
}

export default function PortalPropertyPage(props: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p className="py-10">Loading the property…</p>}>
      <PortalPropertyDetails params={props.params} />
    </Suspense>
  );
}

async function PortalPropertyDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const property = getProperty(id);
  const tenancy = property ? getTenancy(property.id) : undefined;
  if (!property || !property.portfolio || !tenancy) notFound();

  const payment = lastRent(property.id);
  const items = maintenanceFor(property.id);
  const openItems = items.filter((item) => item.status === "Open");
  const closedItems = items.filter((item) => item.status === "Closed");
  const history = [...propertyTransactions(property.id)].reverse().slice(0, 6);

  return (
    <article>
      <Link href="/portal" className="text-sm underline decoration-copper underline-offset-4">
        Back to overview
      </Link>
      <div className="mt-4 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative aspect-[4/3] bg-sand-deep">
          <Image
            src={property.image}
            alt={property.imageAlt}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
            style={{ objectPosition: property.imagePosition }}
          />
        </div>
        <div>
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-muted">{tenancy.status}</p>
          <h1 className="mt-2 font-serif text-4xl leading-tight">{property.title}</h1>
          <p className="mt-2 text-muted">{property.address}</p>
          <dl className="mt-5 divide-y divide-line border-y border-line">
            <Fact label="Tenant" value={tenancy.tenant ?? "None"} />
            <Fact
              label="Lease end"
              value={tenancy.leaseEnd ? formatDate(tenancy.leaseEnd) : "No current lease"}
            />
            <Fact label="Monthly rent" value={formatZmw(property.price)} />
            <Fact
              label="Last payment"
              value={payment ? `${formatZmw(payment.moneyIn)} on ${formatDate(payment.date)}` : "None"}
            />
          </dl>
          {tenancy.status === "Vacant" && tenancy.previousTenant && tenancy.movedOut ? (
            <p className="mt-4 text-sm leading-6 text-muted">
              {tenancy.previousTenant} moved out on {formatDate(tenancy.movedOut)}.
            </p>
          ) : null}
          <p className="mt-4 text-sm">
            <Link href={`/properties/${property.id}`} className="underline decoration-copper underline-offset-4">
              View the public listing
            </Link>
          </p>
        </div>
      </div>

      <section className="mt-8">
        <h2 className="font-serif text-2xl">Open maintenance</h2>
        {openItems.length === 0 ? (
          <p className="mt-3 text-sm text-muted">Nothing open.</p>
        ) : (
          <ul className="mt-3 space-y-3">
            {openItems.map((item) => (
              <li key={item.id} className="border border-line bg-sheet px-4 py-4">
                <p className="text-sm text-muted">Reported {formatDate(item.reported)}</p>
                <p className="mt-1 font-medium">{item.title}</p>
                <p className="mt-1 text-sm leading-6">{item.detail}</p>
              </li>
            ))}
          </ul>
        )}
        {closedItems.length > 0 ? (
          <div className="mt-4">
            <h3 className="text-sm font-medium uppercase tracking-[0.14em] text-muted">Settled</h3>
            <ul className="mt-2 space-y-2 text-sm leading-6">
              {closedItems.map((item) => (
                <li key={item.id}>
                  {item.title}
                  {item.cost ? ` · ${formatZmw(item.cost)}` : ""} · {item.detail}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      <section className="mt-8">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-serif text-2xl">Recent transactions</h2>
          <Link
            href={`/portal/transactions?property=${property.id}`}
            className="text-sm underline decoration-copper underline-offset-4"
          >
            Full history
          </Link>
        </div>
        <ul className="mt-3 divide-y divide-line border border-line bg-sheet">
          {history.map((row) => (
            <li key={row.id} className="grid gap-1 px-4 py-3 text-sm sm:grid-cols-[9rem_1fr_auto]">
              <span className="text-muted">{formatDate(row.date)}</span>
              <span>{row.description}</span>
              <span className={`tabular-nums sm:text-right ${row.moneyOut ? "text-out" : ""}`}>
                {row.moneyIn ? formatZmw(row.moneyIn) : `− ${formatZmw(row.moneyOut)}`}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[9rem_1fr] gap-3 py-3 text-sm">
      <dt className="text-muted">{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}
