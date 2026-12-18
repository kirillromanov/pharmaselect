import type { Metadata } from "next";
import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { AreaIcon, AreaIllustration } from "@/components/area-art";
import { InfoSideCard } from "@/components/info-side-card";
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
  const side = await getTranslations("sideCard");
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
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_18.5rem]">
        <div>
          <p>
            <Link
              href="/therapeutic-areas"
              className="text-base font-semibold text-teal underline decoration-teal/40 underline-offset-4 hover:decoration-teal"
            >
              {t("back")}
            </Link>
          </p>
          <header className="mt-6">
            <p className="text-sm font-semibold text-teal">{t("title")}</p>
            <h1 className="mt-4 flex items-center gap-4 text-headline text-navy">
              <AreaIcon area={area} className="size-10 shrink-0 sm:size-12" />
              <span className="min-w-0">{areas(`${area}.title`)}</span>
            </h1>
            <AreaIllustration area={area} className="mt-8 h-44 w-full overflow-hidden rounded-card" />
            <p className="mt-6 text-body text-navy">{areas(`${area}.body`)}</p>
          </header>
        </div>
        <InfoSideCard
          className="lg:sticky lg:top-6"
          pack={side("areaPack")}
          leafletHref="/documents/placeholder-leaflet.txt"
        />
      </div>
      <p className="mt-10 text-base font-semibold text-navy">{t("count", { count: products.length })}</p>
      {products.length === 0 ? (
        <p className="mt-6 text-body text-navy">{t("empty")}</p>
      ) : (
        <ProductGrid products={products} labels={labels} className="mt-6" />
      )}
    </article>
  );
}
