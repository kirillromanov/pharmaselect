import { getTranslations } from "next-intl/server";
import { ProductJsonLd } from "@/components/product/product-json-ld";
import { ProductBreadcrumbs, ProductRecord, ViewSwitch } from "@/components/product/product-frame";
import { Chip } from "@/components/ui/chip";
import { isTherapeuticAreaSlug } from "@/lib/areas";
import type { Product } from "@/lib/types/product";

export async function ProductHub({ product }: { product: Product }) {
  const t = await getTranslations("product");
  const areas = await getTranslations("areas");
  const areaLabel = isTherapeuticAreaSlug(product.therapeuticArea)
    ? areas(`${product.therapeuticArea}.title`)
    : product.therapeuticArea;
  const shelfLife =
    typeof product.shelfLifeMonths === "number"
      ? t("fields.shelfLifeMonths", { count: product.shelfLifeMonths })
      : t("fields.shelfLifeMissing");

  return (
    <>
      <ProductJsonLd product={product} />
      <article className="mx-auto w-full max-w-page px-6 py-12 sm:py-16">
        <ProductBreadcrumbs product={product} current />
        <header className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Chip>{areaLabel}</Chip>
            <p className="mt-5 text-sm font-semibold text-teal">{t("hubEyebrow")}</p>
            <h1 className="mt-3 text-headline text-navy">{product.name}</h1>
            <p className="mt-4 text-body text-navy">{t("hubIntro", { name: product.name })}</p>
          </div>
          <ViewSwitch slug={product.slug} current="hub" />
        </header>

        <section
          aria-labelledby="passport-title"
          className="mt-10 rounded-card border border-line bg-white p-6 sm:p-10"
        >
          <h2 id="passport-title" className="text-[1.75rem] font-bold leading-headline text-navy">
            {t("passportTitle")}
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            <li>
              <Chip tone="atc">
                {t("fields.atc")} {product.atc}
              </Chip>
            </li>
            <li>
              <Chip>{product.form}</Chip>
            </li>
            {product.strengths.map((strength) => (
              <li key={strength}>
                <Chip>{strength}</Chip>
              </li>
            ))}
          </ul>
          <dl className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            <Field label={t("fields.ingredient")} value={product.activeIngredient} />
            <Field label={t("fields.form")} value={product.form} />
            <Field label={t("fields.route")} value={product.route} />
            <Field label={t("fields.strength")} value={listed(product.strengths, t("notStated"))} />
            <Field label={t("fields.pack")} value={listed(product.packSizes, t("notStated"))} />
            <Field label={t("fields.category")} value={product.category} />
            <Field label={t("fields.storage")} value={product.storage} />
            <Field label={t("fields.shelfLife")} value={shelfLife} />
            <Field label={t("fields.approval")} value={product.approvalType} />
            <div className="sm:col-span-2">
              <dt className="text-sm font-semibold text-ink">{t("fields.markets")}</dt>
              <dd className="mt-2">
                <ul className="flex flex-col gap-3">
                  {product.markets.map((market) => (
                    <li key={market.country} className="text-lg leading-relaxed text-navy">
                      <span className="font-semibold">{market.country}</span>
                      <span className="mt-1 block text-base text-ink">{market.status}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </section>

        <ProductRecord product={product} />
      </article>
    </>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm font-semibold text-ink">{label}</dt>
      <dd className="mt-1 text-lg leading-relaxed text-navy">{value}</dd>
    </div>
  );
}

function listed(values: string[], empty: string) {
  return values.length > 0 ? values.join(", ") : empty;
}
