import type { Metadata } from "next";
import Link from "next/link";
import {
  arrears,
  getStatement,
  getTenancy,
  landlord,
  lastRent,
  maintenanceFor,
  openMaintenance,
  portfolioProperties,
} from "@/lib/data";
import { formatDate, formatZmw } from "@/lib/format";

export const metadata: Metadata = {
  title: "Overview",
};

export default function PortalHomePage() {
  const statement = getStatement();
  const portfolio = portfolioProperties();
  const occupied = portfolio.filter((property) => getTenancy(property.id)?.status === "Occupied").length;
  const roll = portfolio.reduce((sum, property) => sum + property.price, 0);
  const waiting = openMaintenance();

  return (
    <div>
      <p className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-muted">{statement.label}</p>
      <h1 className="mt-2 font-serif text-4xl">{landlord.name}</h1>
      <p className="mt-2 text-sm text-muted">
        {occupied} of {portfolio.length} occupied. One flat is vacant, and no rent is overdue.
      </p>

      <dl className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        <Figure label="Collected" value={formatZmw(statement.rentIn)} hint={`of ${formatZmw(roll)} on the roll`} />
        <Figure label="Commission" value={formatZmw(statement.commission)} hint="sample rate of 10%" />
        <Figure label="Repairs" value={formatZmw(statement.repairs)} hint="geyser at Kabulonga" />
        <Figure label="Paid to you" value={formatZmw(statement.netTransferred)} hint={formatDate(statement.transferDate)} />
      </dl>

      <div className="mt-4 grid gap-px border border-line bg-line sm:grid-cols-2">
        <Figure label="Arrears" value={formatZmw(arrears)} hint="No overdue rent" />
        <Figure label="Vacant" value="1 flat" hint="Roma, from 1 November" />
      </div>

      <div className="mt-8 flex items-end justify-between gap-4">
        <h2 className="font-serif text-2xl">Properties</h2>
        <Link href="/portal/statements" className="text-sm underline decoration-copper underline-offset-4">
          Open the statement
        </Link>
      </div>
      <ul className="mt-4 divide-y divide-line border border-line bg-sheet">
        {portfolio.map((property) => {
          const tenancy = getTenancy(property.id);
          const payment = lastRent(property.id);
          const open = maintenanceFor(property.id).filter((item) => item.status === "Open");
          return (
            <li key={property.id}>
              <Link href={`/portal/properties/${property.id}`} className="block px-4 py-4 hover:bg-sand">
                <span className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-medium">
                    {property.title}
                    <span className="mt-1 block text-sm font-normal text-muted">{property.address}</span>
                  </span>
                  <span className="text-sm tabular-nums">{formatZmw(property.price)} / month</span>
                </span>
                <span className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                  <span>{tenancy?.status}</span>
                  <span>{tenancy?.tenant ?? "No tenant"}</span>
                  <span>
                    {payment ? `Last rent ${formatDate(payment.date)}` : "No rent recorded"}
                  </span>
                  {open.length > 0 ? <span>{open.length} open</span> : null}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <h2 className="mt-8 font-serif text-2xl">Waiting on you</h2>
      <ul className="mt-4 space-y-3">
        {waiting.map((item) => {
          const property = portfolio.find((entry) => entry.id === item.propertyId);
          return (
            <li key={item.id} className="border border-line bg-sheet px-4 py-4">
              <p className="text-sm text-muted">
                {property?.area} · reported {formatDate(item.reported)}
              </p>
              <p className="mt-1 font-medium">{item.title}</p>
              <p className="mt-1 text-sm leading-6">{item.detail}</p>
              <Link
                href={`/portal/properties/${item.propertyId}`}
                className="mt-2 inline-block text-sm underline decoration-copper underline-offset-4"
              >
                Open the property
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Figure({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="bg-sheet px-4 py-4">
      <dt className="text-xs uppercase tracking-[0.14em] text-muted">{label}</dt>
      <dd className="mt-1 text-xl tabular-nums">{value}</dd>
      <dd className="mt-1 text-xs text-muted">{hint}</dd>
    </div>
  );
}
