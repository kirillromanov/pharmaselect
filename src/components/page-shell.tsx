import type { ReactNode } from "react";

type PageShellProps = {
  eyebrow?: string;
  title: string;
  lede?: string;
  children: ReactNode;
};

export function PageShell({ eyebrow, title, lede, children }: PageShellProps) {
  return (
    <article className="mx-auto w-full max-w-page px-6 py-16 sm:py-24">
      <header className="max-w-3xl">
        {eyebrow ? <p className="text-sm font-semibold text-teal">{eyebrow}</p> : null}
        <h1 className="mt-3 text-headline text-navy">{title}</h1>
        {lede ? <p className="mt-6 text-body text-navy">{lede}</p> : null}
      </header>
      <div className="mt-12 flex max-w-3xl flex-col gap-12">{children}</div>
    </article>
  );
}

type PageSectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

export function PageSection({ id, title, children }: PageSectionProps) {
  const headingId = `${id}-title`;

  return (
    <section aria-labelledby={headingId} className="border-t border-line pt-10">
      <h2 id={headingId} className="text-[1.75rem] font-bold leading-headline text-navy sm:text-[2rem]">
        {title}
      </h2>
      <div className="mt-4 flex flex-col gap-4 text-body text-navy">{children}</div>
    </section>
  );
}
