import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/lib/data";
import { bathsLabel, bedsLabel, formatZmw } from "@/lib/format";

export function PropertyCard({ property }: { property: Property }) {
  const facts = [
    property.beds !== null ? bedsLabel(property.beds) : null,
    property.baths !== null ? bathsLabel(property.baths) : null,
    property.type === "Stand" ? property.size : null,
  ].filter(Boolean);

  return (
    <article className="border border-line border-t-2 border-t-copper bg-paper">
      <Link href={`/properties/${property.id}`} className="block">
        <div className="relative aspect-[4/3] bg-sand-deep">
          <Image
            src={property.image}
            alt={property.imageAlt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
            style={{ objectPosition: property.imagePosition }}
          />
        </div>
        <div className="px-4 py-4">
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-muted">
            {property.area} · {property.type}
          </p>
          <h2 className="mt-1 font-serif text-2xl leading-tight">{property.title}</h2>
          <p className="mt-3 font-serif text-xl tabular-nums">{formatZmw(property.price)}</p>
          <p className="text-sm text-muted">{property.purpose === "rent" ? "per month" : "asking price"}</p>
          <p className="mt-2 text-sm text-muted">{facts.join(" · ")}</p>
        </div>
      </Link>
    </article>
  );
}
