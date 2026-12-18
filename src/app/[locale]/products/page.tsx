import type { Metadata } from "next";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { CatalogueResults } from "@/components/catalogue/catalogue-results";
import { assertLocale } from "@/i18n/locale";
import { pageMetadata } from "@/lib/page-meta";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale: assertLocale(locale),
    namespace: "pages.products",
  });

  return pageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/products",
  });
}

export default async function ProductsPage({ searchParams }: Props) {
  const t = await getTranslations("pages.products");
  const catalogue = await getTranslations("catalogue");

  return (
    <article className="mx-auto w-full max-w-page px-6 py-16 sm:py-24">
      <header className="max-w-3xl">
        <h1 className="text-headline text-navy">{t("title")}</h1>
        <p className="mt-6 text-body text-navy">{catalogue("intro")}</p>
      </header>
      <Suspense
        fallback={
          <p className="mt-10 text-body text-navy" role="status">
            {catalogue("loading")}
          </p>
        }
      >
        <CatalogueResults searchParams={searchParams} />
      </Suspense>
    </article>
  );
}
