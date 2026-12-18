type PlaceholderPageProps = {
  eyebrow: string;
  title: string;
  body: string;
};

export function PlaceholderPage({ eyebrow, title, body }: PlaceholderPageProps) {
  return (
    <article className="mx-auto w-full max-w-page px-6 py-16 sm:py-24">
      <div className="max-w-3xl rounded-card border border-line bg-white px-6 py-10 sm:px-10">
        <p className="text-sm font-semibold text-ink">{eyebrow}</p>
        <h1 className="mt-3 text-headline text-navy">{title}</h1>
        <p className="mt-6 text-body text-navy">{body}</p>
      </div>
    </article>
  );
}
