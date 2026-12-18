import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { AreaIllustration } from "@/components/area-art";
import { Link } from "@/i18n/navigation";
import { assertLocale } from "@/i18n/locale";
import { getAreas } from "@/lib/cms";
import { pageMetadata } from "@/lib/page-meta";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale: assertLocale(locale),
    namespace: "pages.therapeuticAreas",
  });

  return pageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/therapeutic-areas",
  });
}

export default async function TherapeuticAreasPage() {
  const t = await getTranslations("pages.therapeuticAreas");
  const areas = await getTranslations("areas");
  const listed = await getAreas();

  return (
    <article className="mx-auto w-full max-w-page px-6 py-16 sm:py-24">
      <header className="max-w-3xl">
        <h1 className="text-headline text-navy">{t("title")}</h1>
        <p className="mt-6 text-body text-navy">{t("intro")}</p>
      </header>
      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {listed.map((area) => (
          <li key={area.slug} className="scroll-reveal">
            <Link
              href={`/therapeutic-areas/${area.slug}`}
              className="soft-card flex h-full flex-col overflow-hidden rounded-card border border-line bg-white no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
            >
              <AreaIllustration area={area.slug} className="h-36 w-full" />
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-xl font-bold leading-snug text-navy">
                  {areas(`${area.slug}.title`)}
                </h2>
                <p className="mt-3 flex-1 text-base leading-relaxed text-navy">
                  {areas(`${area.slug}.body`)}
                </p>
                <p className="mt-6 text-sm font-semibold text-ink">
                  {t("count", { count: area.productCount })}
                </p>
                <span className="mt-3 inline-flex items-center gap-2 text-base font-semibold text-teal">
                  {t("view")}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
