"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { areas } from "@/lib/data";
import { rentCeilings, saleCeilings } from "@/lib/filters";
import { formatZmw } from "@/lib/format";

const rentTypes = ["House", "Flat", "Townhouse"];
const saleTypes = ["House", "Flat", "Townhouse", "Stand"];

export function HomeSearch() {
  const router = useRouter();
  const [purpose, setPurpose] = useState<"rent" | "sale">("rent");
  const [area, setArea] = useState("all");
  const [type, setType] = useState("all");
  const [max, setMax] = useState("any");

  const types = purpose === "rent" ? rentTypes : saleTypes;
  const ceilings = purpose === "rent" ? rentCeilings : saleCeilings;

  function switchPurpose(next: "rent" | "sale") {
    setPurpose(next);
    setMax("any");
    if (next === "rent" && type === "Stand") setType("all");
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (area !== "all") params.set("area", area);
    if (type !== "all") params.set("type", type);
    if (max !== "any") params.set("max", max);
    const query = params.toString();
    router.push(`${purpose === "rent" ? "/rent" : "/buy"}${query ? `?${query}` : ""}`);
  }

  return (
    <form onSubmit={onSubmit} className="border border-line bg-paper p-4 sm:p-5">
      <div className="flex gap-2" role="group" aria-label="Rent or buy">
        {(["rent", "sale"] as const).map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={purpose === value}
            onClick={() => switchPurpose(value)}
            className={
              purpose === value ? "bg-ink px-4 py-2 text-sm text-sand" : "border border-line px-4 py-2 text-sm"
            }
          >
            {value === "rent" ? "Rent" : "Buy"}
          </button>
        ))}
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-4">
        <label className="block text-sm">
          <span className="text-muted">Area</span>
          <select
            value={area}
            onChange={(event) => setArea(event.target.value)}
            className="mt-1 w-full border border-line bg-sand px-3 py-2"
          >
            <option value="all">All areas</option>
            {areas.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="text-muted">Type</span>
          <select
            value={type}
            onChange={(event) => setType(event.target.value)}
            className="mt-1 w-full border border-line bg-sand px-3 py-2"
          >
            <option value="all">Any type</option>
            {types.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="text-muted">Max price</span>
          <select
            value={max}
            onChange={(event) => setMax(event.target.value)}
            className="mt-1 w-full border border-line bg-sand px-3 py-2"
          >
            <option value="any">Any price</option>
            {ceilings.map((ceiling) => (
              <option key={ceiling} value={String(ceiling)}>
                Up to {formatZmw(ceiling)}
              </option>
            ))}
          </select>
        </label>
        <div className="flex items-end">
          <button type="submit" className="w-full bg-copper px-4 py-2 text-sm text-paper hover:bg-ink">
            Search
          </button>
        </div>
      </div>
    </form>
  );
}
