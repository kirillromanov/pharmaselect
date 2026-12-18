import { getTranslations } from "next-intl/server";
import { CatalogueFilters } from "@/components/catalogue/catalogue-filters";
import { ProductGrid } from "@/components/product-grid";
import { Link } from "@/i18n/navigation";
import { therapeuticAreaSlugs } from "@/lib/areas";
import {
  countryOptions,
  filterProducts,
  filtersAreActive,
  formOptions,
  readCatalogueFilters,
} from "@/lib/catalogue";
import { getProducts } from "@/lib/cms";
import { routing } from "@/i18n/routing";

type CatalogueResultsProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function CatalogueResults({ searchParams }: CatalogueResultsProps) {
  const raw = await searchParams;
  const filters = readCatalogueFilters(raw);
  const locale = routing.defaultLocale;
  const [products, t, areas, card] = await Promise.all([
    getProducts(locale),
    getTranslations("catalogue"),
    getTranslations("areas"),
    getTranslations("productCard"),
  ]);

  const areaLabel = (slug: string) => {
    if (slug === "ophthalmology" || slug === "rheumatology" || slug === "neurology") {
      return areas(`${slug}.title`);
    }

    return slug;
  };

  const filtered = filterProducts(products, filters, areaLabel, locale);
  const labels = {
    ophthalmology: areas("ophthalmology.title"),
    rheumatology: areas("rheumatology.title"),
    neurology: areas("neurology.title"),
    overview: card("overview"),
    patient: card("patient"),
    professional: card("professional"),
  };

  return (
    <>
      <CatalogueFilters
        filters={filters}
        areas={therapeuticAreaSlugs.map((slug) => ({
          value: slug,
          label: labels[slug],
        }))}
        forms={formOptions(products, locale)}
        countries={countryOptions(products, locale)}
        labels={{
          legend: t("legend"),
          search: t("search"),
          searchPlaceholder: t("searchPlaceholder"),
          area: t("area"),
          form: t("form"),
          country: t("country"),
          allAreas: t("allAreas"),
          allForms: t("allForms"),
          allCountries: t("allCountries"),
          apply: t("apply"),
        }}
      />
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <p id="catalogue-count" aria-live="polite" className="text-base font-semibold text-navy">
          {t("count", { count: filtered.length })}
        </p>
        {filtersAreActive(filters) ? (
          <Link
            href="/products"
            className="text-base font-semibold text-teal underline decoration-teal/40 underline-offset-4 hover:decoration-teal"
          >
            {t("clear")}
          </Link>
        ) : null}
      </div>
      <div id="catalogue-results">
        {filtered.length === 0 ? (
          <div className="mt-6 rounded-card border border-line bg-white px-6 py-10">
            <p className="text-body text-navy">{t("emptyBody")}</p>
          </div>
        ) : (
          <ProductGrid products={filtered} labels={labels} className="mt-6" />
        )}
      </div>
    </>
  );
}
