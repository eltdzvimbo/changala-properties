"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getProperty, landlord, portfolioProperties, statements, transactions } from "@/lib/data";
import { formatDate, formatZmw } from "@/lib/format";

export function Ledger() {
  const params = useSearchParams();
  const properties = portfolioProperties();
  const initialProperty = params.get("property") ?? "all";
  const initialMonth = params.get("month") ?? "all";
  const [propertyId, setPropertyId] = useState(
    properties.some((property) => property.id === initialProperty) ? initialProperty : "all",
  );
  const [month, setMonth] = useState(statements.some((item) => item.month === initialMonth) ? initialMonth : "all");

  const rows = useMemo(() => {
    return [...transactions]
      .reverse()
      .filter((row) => (propertyId === "all" ? true : row.propertyId === propertyId))
      .filter((row) => (month === "all" ? true : row.date.startsWith(month)));
  }, [month, propertyId]);

  return (
    <div>
      <form className="grid gap-3 border border-line bg-sheet p-4 sm:grid-cols-2" aria-label="Filter transactions">
        <label className="block text-sm">
          <span className="text-muted">Property</span>
          <select
            value={propertyId}
            onChange={(event) => setPropertyId(event.target.value)}
            className="mt-1 w-full border border-line bg-sand px-3 py-2"
          >
            <option value="all">All properties</option>
            {properties.map((property) => (
              <option key={property.id} value={property.id}>
                {property.area} · {property.title}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="text-muted">Month</span>
          <select
            value={month}
            onChange={(event) => setMonth(event.target.value)}
            className="mt-1 w-full border border-line bg-sand px-3 py-2"
          >
            <option value="all">All months</option>
            {statements.map((statement) => (
              <option key={statement.month} value={statement.month}>
                {statement.label}
              </option>
            ))}
          </select>
        </label>
      </form>
      <p className="mt-3 text-sm text-muted">
        {rows.length} {rows.length === 1 ? "line" : "lines"}
        {propertyId !== "all"
          ? `. Transfers to ${landlord.name}'s bank are shown on the full account, because they cover every property together.`
          : "."}
      </p>

      <div className="mt-4 space-y-3 md:hidden">
        {rows.map((row) => {
          const property = row.propertyId ? getProperty(row.propertyId) : undefined;
          return (
            <article key={row.id} className="border border-line bg-sheet px-4 py-3">
              <p className="text-sm text-muted">{formatDate(row.date)}</p>
              <p className="mt-1 font-medium">{row.description}</p>
              <p className="text-sm text-muted">
                {property ? `${property.area} · ${property.title}` : "Whole account"}
                {row.method ? ` · ${row.method}` : ""}
              </p>
              <p className="mt-2 flex justify-between gap-4 text-sm tabular-nums">
                <span className={row.moneyOut ? "text-out" : ""}>
                  {row.moneyIn ? formatZmw(row.moneyIn) : `− ${formatZmw(row.moneyOut)}`}
                </span>
                <span>Balance {formatZmw(row.balance)}</span>
              </p>
            </article>
          );
        })}
      </div>

      <div className="mt-4 hidden overflow-x-auto border border-line bg-sheet md:block">
        <table className="w-full min-w-[720px] text-left text-sm">
          <caption className="sr-only">Transaction history for {landlord.name}</caption>
          <thead className="text-xs uppercase tracking-[0.14em] text-muted">
            <tr>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Property</th>
              <th className="px-4 py-3 font-medium">Description</th>
              <th className="px-4 py-3 text-right font-medium">In</th>
              <th className="px-4 py-3 text-right font-medium">Out</th>
              <th className="px-4 py-3 text-right font-medium">Balance</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const property = row.propertyId ? getProperty(row.propertyId) : undefined;
              return (
                <tr key={row.id} className="border-t border-line">
                  <td className="px-4 py-3 whitespace-nowrap">{formatDate(row.date)}</td>
                  <td className="px-4 py-3">{property ? property.area : "Account"}</td>
                  <td className="px-4 py-3">
                    {row.description}
                    {row.method ? <span className="block text-muted">{row.method}</span> : null}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">{row.moneyIn ? formatZmw(row.moneyIn) : "—"}</td>
                  <td className="px-4 py-3 text-right tabular-nums text-out">
                    {row.moneyOut ? formatZmw(row.moneyOut) : "—"}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums">{formatZmw(row.balance)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
