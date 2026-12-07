"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { areas, properties, type Purpose } from "@/lib/data";
import { rentCeilings, saleCeilings } from "@/lib/filters";
import { formatZmw } from "@/lib/format";
import { PropertyCard } from "@/components/PropertyCard";

const typeOptions: Record<Purpose, string[]> = {
  rent: ["House", "Flat", "Townhouse"],
  sale: ["House", "Flat", "Townhouse", "Stand"],
};

export function ListingBrowser({ purpose }: { purpose: Purpose }) {
  const params = useSearchParams();
  const ceilings = purpose === "rent" ? rentCeilings : saleCeilings;
  const [area, setArea] = useState(params.get("area") ?? "all");
  const [type, setType] = useState(params.get("type") ?? "all");
  const [beds, setBeds] = useState("any");
  const [max, setMax] = useState(params.get("max") ?? "any");

  const results = properties.filter((property) => {
    if (property.purpose !== purpose) return false;
    if (area !== "all" && property.area !== area) return false;
    if (type !== "all" && property.type !== type) return false;
    if (beds !== "any" && (property.beds === null || property.beds < Number(beds))) return false;
    if (max !== "any" && property.price > Number(max)) return false;
    return true;
  });

  const opposite: Purpose = purpose === "rent" ? "sale" : "rent";
  const oppositeCount =
    area === "all"
      ? 0
      : properties.filter((property) => property.purpose === opposite && property.area === area).length;

  function clearFilters() {
    setArea("all");
    setType("all");
    setBeds("any");
    setMax("any");
  }

  return (
    <div className="mx-auto max-w-[1700px] px-5 pb-16 pt-6">
      <form className="grid gap-3 border border-line bg-paper p-4 sm:grid-cols-4" aria-label="Filter listings">
        <Filter label="Area" value={area} onChange={setArea}>
          <option value="all">All areas</option>
          {areas.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </Filter>
        <Filter label="Type" value={type} onChange={setType}>
          <option value="all">Any type</option>
          {typeOptions[purpose].map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </Filter>
        <Filter label="Bedrooms" value={beds} onChange={setBeds}>
          <option value="any">Any</option>
          <option value="2">2+</option>
          <option value="3">3+</option>
          <option value="4">4+</option>
        </Filter>
        <Filter label="Max price" value={max} onChange={setMax}>
          <option value="any">Any price</option>
          {ceilings.map((ceiling) => (
            <option key={ceiling} value={String(ceiling)}>
              Up to {formatZmw(ceiling)}
            </option>
          ))}
        </Filter>
      </form>
      <div className="mt-4 flex items-center justify-between gap-4 text-sm">
        <p>
          {results.length} {results.length === 1 ? "home" : "homes"}
        </p>
        <button type="button" onClick={clearFilters} className="underline decoration-copper underline-offset-4">
          Clear filters
        </button>
      </div>
      {results.length === 0 ? (
        <div className="mt-8 border border-line bg-paper px-5 py-8">
          <p>Nothing matches this search.</p>
          {oppositeCount > 0 ? (
            <p className="mt-2">
              <Link
                href={`${opposite === "rent" ? "/rent" : "/buy"}?area=${encodeURIComponent(area)}`}
                className="underline decoration-copper underline-offset-4"
              >
                See {opposite === "rent" ? "homes to let" : "homes for sale"} in {area}
              </Link>
            </p>
          ) : null}
        </div>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      )}
    </div>
  );
}

function Filter({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <label className="block text-sm">
      <span className="text-muted">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-full border border-line bg-sand px-3 py-2"
      >
        {children}
      </select>
    </label>
  );
}
