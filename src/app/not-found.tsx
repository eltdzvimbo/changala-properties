import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-xl flex-1 flex-col justify-center px-5 py-20">
      <p className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-muted">Missing page</p>
      <h1 className="mt-2 font-serif text-4xl">That page is not on this mockup.</h1>
      <Link href="/" className="mt-6 underline decoration-copper underline-offset-4">
        Back to Changala Properties
      </Link>
    </main>
  );
}
