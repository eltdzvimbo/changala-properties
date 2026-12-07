import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { getProperty, getStatement, landlord } from "@/lib/data";
import { formatDate, formatZmw } from "@/lib/format";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "For landlords",
};

export default function LandlordsPage() {
  const statement = getStatement();

  return (
    <>
      <PageIntro kicker="For owners" title="Your rent, line by line.">
        <p>
          Each month the account shows rent received, commission, any repair you approved, and the amount sent to
          your bank. You can also open the history of a single property.
        </p>
      </PageIntro>
      <div className="mx-auto grid max-w-[1700px] gap-10 px-5 py-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-5 leading-7">
          <p>
            Arrears sit on their own, separate from a vacant month. If a flat is empty, the statement says so, and
            it does not pretend the tenant still owes rent.
          </p>
          <p>
            A repair is deducted only after you have approved it. In the sample, Mrs Banda approved a geyser at the
            Kabulonga townhouse. A paint quote at the Roma flat is still waiting, so it is not on the statement.
          </p>
          <p>
            A page where a tenant pays rent and reports a repair can follow once this account feels right.
          </p>
          <p className="text-sm text-muted">
            The commission below is a {site.commissionLabel}, for the layout only.
          </p>
        </div>
        <article className="border border-line bg-sheet">
          <header className="border-b border-line px-5 py-5">
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-muted">Sample statement</p>
            <h2 className="mt-2 font-serif text-3xl">{statement.label}</h2>
            <p className="mt-1 text-sm text-muted">{landlord.name}</p>
          </header>
          <dl className="px-5">
            <Row label="Rent received" value={formatZmw(statement.rentIn)} />
            <Row label="Commission" value={`− ${formatZmw(statement.commission)}`} muted />
            <Row label="Repairs" value={`− ${formatZmw(statement.repairs)}`} muted />
            <Row
              label={`Paid on ${formatDate(statement.transferDate)}`}
              value={formatZmw(statement.netTransferred)}
            />
          </dl>
          <ul className="border-t border-line px-5 py-4 text-sm leading-6">
            {statement.properties.map((row) => {
              const property = getProperty(row.propertyId);
              return (
                <li key={row.propertyId} className="flex justify-between gap-4 py-1">
                  <span>{property?.area}</span>
                  <span className="tabular-nums">{formatZmw(row.net)}</span>
                </li>
              );
            })}
          </ul>
          <div className="border-t border-line px-5 py-4">
            <Link href="/portal" className="inline-block bg-ink px-4 py-3 text-sm text-sand">
              View sample landlord account
            </Link>
          </div>
        </article>
      </div>
    </>
  );
}

function Row({ label, value, muted = false }: { label: string; value: string; muted?: boolean }) {
  return (
    <div className="grid grid-cols-[1fr_auto] gap-4 border-b border-line py-3">
      <dt>{label}</dt>
      <dd className={`tabular-nums ${muted ? "text-out" : ""}`}>{value}</dd>
    </div>
  );
}
