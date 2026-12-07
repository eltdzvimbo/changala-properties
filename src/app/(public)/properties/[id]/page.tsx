import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getProperty, properties } from "@/lib/data";
import { bathsLabel, bedsLabel, formatZmw } from "@/lib/format";
import { site, whatsappEnquiry } from "@/lib/site";

export function generateStaticParams() {
  return properties.map((property) => ({ id: property.id }));
}

export async function generateMetadata(props: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await props.params;
  const property = getProperty(id);
  return { title: property ? `${property.title}, ${property.area}` : "Property" };
}

export default function PropertyPage(props: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p className="px-5 py-10">Loading the property…</p>}>
      <PropertyDetails params={props.params} />
    </Suspense>
  );
}

async function PropertyDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const property = getProperty(id);
  if (!property) notFound();

  const facts = [
    property.beds !== null ? bedsLabel(property.beds) : null,
    property.baths !== null ? bathsLabel(property.baths) : null,
    property.size,
    property.wallFence ? "Wall fence" : null,
    property.domesticQuarters ? "Domestic quarters" : null,
  ].filter((fact): fact is string => Boolean(fact));

  return (
    <article className="mx-auto max-w-[1700px] px-5 py-8">
      <Link
        href={property.purpose === "rent" ? "/rent" : "/buy"}
        className="text-sm underline decoration-copper underline-offset-4"
      >
        {property.purpose === "rent" ? "Back to homes to let" : "Back to homes for sale"}
      </Link>
      <div className="mt-4 grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
        <div>
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-muted">
            {property.area} · {property.type} · {property.ref}
          </p>
          <h1 className="mt-2 font-serif text-4xl leading-tight sm:text-5xl">{property.title}</h1>
          <p className="mt-3 font-serif text-3xl tabular-nums">{formatZmw(property.price)}</p>
          <p className="text-sm text-muted">{property.purpose === "rent" ? "per month" : "asking price"}</p>
          <div className="relative mt-6 aspect-[4/3] bg-sand-deep">
            <Image
              src={property.image}
              alt={property.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover"
              style={{ objectPosition: property.imagePosition }}
            />
          </div>
          <p className="mt-4 text-sm text-muted">{property.address}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {facts.map((fact) => (
              <li key={fact} className="border border-line bg-paper px-3 py-1 text-sm">
                {fact}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl leading-7">{property.description}</p>
          {property.purpose === "rent" ? (
            <p className="mt-4 max-w-2xl text-sm leading-6 text-muted">
              Managed by Changala Properties. The owner of a managed home can open a statement for rent, commission,
              and repairs.
            </p>
          ) : (
            <p className="mt-4 text-sm text-muted">Listed by Changala Properties.</p>
          )}
        </div>
        <aside className="h-fit border border-line bg-paper p-5 lg:sticky lg:top-24">
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-muted">Speak to the agent</p>
          <p className="mt-2 font-serif text-2xl">Mr. Changala</p>
          <p className="mt-1 text-sm text-muted">{site.office}</p>
          <div className="mt-5 flex flex-col gap-2">
            <a href={`tel:${site.phoneTel}`} className="bg-ink px-4 py-3 text-center text-sm text-sand">
              Call {site.phoneDisplay}
            </a>
            <a
              href={whatsappEnquiry(`${property.title} in ${property.area} (${property.ref})`)}
              className="border border-ink px-4 py-3 text-center text-sm"
            >
              WhatsApp about this home
            </a>
          </div>
          <p className="mt-3 text-xs leading-5 text-muted">Sample number for this mockup.</p>
        </aside>
      </div>
    </article>
  );
}
