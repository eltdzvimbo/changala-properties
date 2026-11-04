import type { Metadata } from "next";
import { Suspense } from "react";
import { StatementBook } from "@/components/StatementBook";

export const metadata: Metadata = {
  title: "Statement",
};

export default function StatementsPage() {
  return (
    <Suspense fallback={<p>Loading the statement…</p>}>
      <StatementBook />
    </Suspense>
  );
}
