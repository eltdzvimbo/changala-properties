"use client";

import Link from "next/link";
import { useState } from "react";
import {
  getProperty,
  getTenancy,
  landlord,
  statements,
  type StatementProperty,
} from "@/lib/data";
import { formatDate, formatZmw } from "@/lib/format";
import { site } from "@/lib/site";

export function StatementBook() {
  const [month, setMonth] = useState("2026-11");
  const [openId, setOpenId] = useState<string | null>(null);
  const statement = statements.find((item) => item.month === month) ?? statements[0];

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Statement month">
        {statements.map((item) => (
          <button
            key={item.month}
            type="button"
            aria-pressed={item.month === statement.month}
            onClick={() => {
              setMonth(item.month);
              setOpenId(null);
            }}
            className={
              item.month === statement.month
                ? "bg-ink px-3 py-2 text-sm text-sand"
                : "border border-line bg-sheet px-3 py-2 text-sm"
            }
          >
            {item.label}
          </button>
        ))}
      </div>

      <article className="mt-5 border border-line bg-sheet">
        <header className="border-b border-line px-5 py-6 sm:px-8">
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-muted">Landlord statement</p>
          <h1 className="mt-2 font-serif text-4xl leading-none">{statement.label}</h1>
          <p className="mt-3 text-sm">
            {landlord.name} · Changala Properties
          </p>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
            Commission is a {site.commissionLabel}, shown so this layout can be discussed. It is not a fee quote.
          </p>
        </header>

        <dl className="px-5 py-2 sm:px-8">
          <SummaryRow label="Opening balance" amount={statement.openingBalance} />
          <SummaryRow label="Rent received" amount={statement.rentIn} />
          <SummaryRow
            label={`Management commission (${site.commissionLabel})`}
            amount={-statement.commission}
          />
          <SummaryRow label="Repairs" amount={-statement.repairs} />
          <SummaryRow
            label={`Transferred to ${landlord.bank} on ${formatDate(statement.transferDate)}`}
            amount={statement.netTransferred}
            strong
          />
        </dl>

        <div className="border-t border-line px-5 py-5 sm:px-8">
          <h2 className="font-serif text-2xl">By property</h2>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {statement.properties.map((row) => (
              <PropertyRow
                key={row.propertyId}
                row={row}
                open={openId === row.propertyId}
                onToggle={() => setOpenId((current) => (current === row.propertyId ? null : row.propertyId))}
                month={statement.month}
              />
            ))}
          </ul>
        </div>
      </article>
    </div>
  );
}

function SummaryRow({ label, amount, strong = false }: { label: string; amount: number; strong?: boolean }) {
  const negative = amount < 0;
  return (
    <div className={`grid grid-cols-[1fr_auto] gap-4 border-b border-line py-3 ${strong ? "font-medium" : ""}`}>
      <dt className="text-sm sm:text-base">{label}</dt>
      <dd className={`tabular-nums ${negative ? "text-out" : ""}`}>
        {negative ? `− ${formatZmw(Math.abs(amount))}` : formatZmw(amount)}
      </dd>
    </div>
  );
}

function PropertyRow({
  row,
  open,
  onToggle,
  month,
}: {
  row: StatementProperty;
  open: boolean;
  onToggle: () => void;
  month: string;
}) {
  const property = getProperty(row.propertyId);
  const tenancy = getTenancy(row.propertyId);
  if (!property || !tenancy) return null;

  return (
    <li>
      <button type="button" onClick={onToggle} aria-expanded={open} className="w-full py-4 text-left">
        <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <span>
            <span className="block font-medium">{property.title}</span>
            <span className="text-sm text-muted">
              {property.area} · {row.rent > 0 ? "Occupied" : "Vacant"}
              {row.repairs > 0 ? ` · Repair ${formatZmw(row.repairs)}` : ""}
            </span>
          </span>
          <span className="text-right">
            <span className="block tabular-nums">{formatZmw(row.net)}</span>
            <span className="text-xs uppercase tracking-[0.14em] text-muted">{open ? "Hide" : "Details"}</span>
          </span>
        </span>
      </button>
      {open ? (
        <div className="pb-4">
          <p className="max-w-xl text-sm leading-6 text-muted">{row.note}</p>
          {row.lines.length === 0 ? (
            <p className="mt-3 text-sm">No transactions this month.</p>
          ) : (
            <table className="mt-3 w-full text-left text-sm">
              <thead className="text-xs uppercase tracking-[0.14em] text-muted">
                <tr>
                  <th className="py-2 font-medium">Date</th>
                  <th className="py-2 font-medium">Detail</th>
                  <th className="py-2 text-right font-medium">Amount</th>
                </tr>
              </thead>
              <tbody>
                {row.lines.map((line) => (
                  <tr key={line.id} className="border-t border-line">
                    <td className="py-2 pr-3 align-top whitespace-nowrap">{formatDate(line.date)}</td>
                    <td className="py-2 pr-3 align-top">
                      {line.description}
                      {line.method ? <span className="block text-muted">{line.method}</span> : null}
                    </td>
                    <td className={`py-2 text-right align-top tabular-nums ${line.moneyOut ? "text-out" : ""}`}>
                      {line.moneyIn ? formatZmw(line.moneyIn) : `− ${formatZmw(line.moneyOut)}`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <p className="mt-3 text-sm">
            <Link
              href={`/portal/transactions?property=${property.id}&month=${month}`}
              className="underline decoration-copper underline-offset-4"
            >
              See this property in the transaction history
            </Link>
          </p>
        </div>
      ) : null}
    </li>
  );
}
