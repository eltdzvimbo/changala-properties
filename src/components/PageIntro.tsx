import type { ReactNode } from "react";

export function PageIntro({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="mx-auto max-w-[1700px] px-5 pb-2 pt-10">
      <p className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-muted">{kicker}</p>
      <h1 className="mt-2 max-w-3xl font-serif text-4xl leading-[1.05] sm:text-5xl">{title}</h1>
      {children ? <div className="mt-4 max-w-2xl text-base leading-7 text-muted">{children}</div> : null}
    </header>
  );
}
