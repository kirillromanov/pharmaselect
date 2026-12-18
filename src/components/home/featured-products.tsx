import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Link } from "@/i18n/navigation";
import { homeAreas } from "@/lib/home";

export async function FeaturedProducts() {
  const t = await getTranslations("home.products");
  const areas = await getTranslations("home.areas");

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

      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {homeAreas.map((area) => (
          <li key={area.key} className="rounded-card border border-line bg-white p-6">
            <Chip>{areas(`${area.key}.title`)}</Chip>
            <h3 className="mt-5 text-xl font-bold leading-snug text-navy">
              {t(`slots.${area.key}.name`)}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-ink">{t(`slots.${area.key}.body`)}</p>
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <Button asChild variant="outline">
          <Link href="/products">{t("cta")}</Link>
        </Button>
      </div>
    </section>
  );
}
