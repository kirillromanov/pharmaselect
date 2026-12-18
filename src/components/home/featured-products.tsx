import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/components/product-grid";
import { Link } from "@/i18n/navigation";
import { getProducts } from "@/lib/cms";

export async function FeaturedProducts() {
  const t = await getTranslations("home.products");
  const areas = await getTranslations("areas");
  const card = await getTranslations("productCard");
  const products = await getProducts();
  const labels = {
    ophthalmology: areas("ophthalmology.title"),
    rheumatology: areas("rheumatology.title"),
    neurology: areas("neurology.title"),
    overview: card("overview"),
    patient: card("patient"),
    professional: card("professional"),
  };

  return (
    <section aria-labelledby="home-products-title" className="mx-auto max-w-page px-6 pb-16 sm:pb-24">
      <div className="max-w-2xl">
        <h2
          id="home-products-title"
          className="text-balance text-[2rem] font-bold leading-headline text-navy sm:text-[2.5rem]"
        >
          {t("title")}
        </h2>
        <p className="mt-4 text-body text-navy">{t("intro")}</p>
      </div>

      <ProductGrid products={products} labels={labels} headingLevel="h3" className="mt-10" />

      <div className="mt-8">
        <Button asChild variant="outline">
          <Link href="/products">{t("cta")}</Link>
        </Button>
      </div>
    </section>
  );
}
