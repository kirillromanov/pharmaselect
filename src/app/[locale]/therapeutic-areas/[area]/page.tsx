import type { Metadata } from "next";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/product-grid";
import { Link } from "@/i18n/navigation";
import { assertLocale } from "@/i18n/locale";
import { isTherapeuticAreaSlug, therapeuticAreaSlugs } from "@/lib/areas";
import { getProducts } from "@/lib/cms";
import { pageMetadata } from "@/lib/page-meta";

type Props = {
  params: Promise<{ locale: string; area: string }>;
};

export function generateStaticParams() {
  return therapeuticAreaSlugs.map((area) => ({ area }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, area } = await params;
  const safeLocale = assertLocale(locale);

  if (!isTherapeuticAreaSlug(area)) {
    return {};
  }

  const areas = await getTranslations({ locale: safeLocale, namespace: "areas" });
  const page = await getTranslations({
    locale: safeLocale,
    namespace: "pages.therapeuticAreas",
  });

  return pageMetadata({
    title: areas(`${area}.title`),
    description: page("description"),
    path: `/therapeutic-areas/${area}`,
  });
}

export default function TherapeuticAreaPage({ params }: Props) {
  return (
    <Suspense fallback={<AreaFallback />}>
      <TherapeuticAreaContent params={params} />
    </Suspense>
  );
}

async function AreaFallback() {
  const t = await getTranslations("pages.therapeuticAreas");

  return (
    <p className="mx-auto w-full max-w-page px-6 py-16 text-body text-navy sm:py-24" role="status">
      {t("loading")}
    </p>
  );
}

async function TherapeuticAreaContent({ params }: Props) {
  const { area } = await params;

  if (!isTherapeuticAreaSlug(area)) {
    notFound();
  }

  const t = await getTranslations("pages.therapeuticAreas");
  const areas = await getTranslations("areas");
  const card = await getTranslations("productCard");
  const products = (await getProducts()).filter((product) => product.therapeuticArea === area);
  const labels = {
    ophthalmology: areas("ophthalmology.title"),
    rheumatology: areas("rheumatology.title"),
    neurology: areas("neurology.title"),
    overview: card("overview"),
    patient: card("patient"),
    professional: card("professional"),
  };

  return (
    <article className="mx-auto w-full max-w-page px-6 py-16 sm:py-24">
      <p>
        <Link
          href="/therapeutic-areas"
          className="text-base font-semibold text-teal underline decoration-teal/40 underline-offset-4 hover:decoration-teal"
        >
          {t("back")}
        </Link>
      </p>
      <header className="mt-6 max-w-3xl">
        <h1 className="text-headline text-navy">{areas(`${area}.title`)}</h1>
        <p className="mt-6 text-body text-navy">{areas(`${area}.body`)}</p>
      </header>
      <p className="mt-8 text-base font-semibold text-navy">{t("count", { count: products.length })}</p>
      {products.length === 0 ? (
        <p className="mt-6 text-body text-navy">{t("empty")}</p>
      ) : (
        <ProductGrid products={products} labels={labels} className="mt-6" />
      )}
    </article>
  );
}
