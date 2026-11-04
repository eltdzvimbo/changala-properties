import type { Metadata } from "next";
import { Suspense } from "react";
import { Ledger } from "@/components/Ledger";

export const metadata: Metadata = {
  title: "Transactions",
};

export default function TransactionsPage() {
  return (
    <div>
      <p className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-muted">History</p>
      <h1 className="mt-2 font-serif text-4xl">Transactions</h1>
      <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
        September, October, and November 2026. Filter to one property to see its rent and deductions without the
        monthly bank transfer.
      </p>
      <div className="mt-6">
        <Suspense fallback={<p>Loading transactions…</p>}>
          <Ledger />
        </Suspense>
      </div>
    </div>
  );
}
