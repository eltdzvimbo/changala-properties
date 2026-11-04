"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/portal", label: "Overview" },
  { href: "/portal/statements", label: "Statement" },
  { href: "/portal/transactions", label: "Transactions" },
];

export function PortalNav() {
  const pathname = usePathname();

  return (
    <>
      <nav className="hidden gap-6 md:flex" aria-label="Landlord account">
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={active ? "underline decoration-copper decoration-2 underline-offset-8" : "text-muted hover:text-ink"}
              aria-current={active ? "page" : undefined}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
      <nav
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-line bg-sheet md:hidden"
        aria-label="Landlord account"
      >
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`py-3 text-center text-sm ${active ? "text-ink" : "text-muted"}`}
              aria-current={active ? "page" : undefined}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
