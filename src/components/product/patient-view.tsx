import { getTranslations } from "next-intl/server";
import { ProductBreadcrumbs, ProductRecord, ViewSwitch } from "@/components/product/product-frame";
import { SafetyNote } from "@/components/safety-note";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Link } from "@/i18n/navigation";
import { isTherapeuticAreaSlug } from "@/lib/areas";
import { localDocumentHref } from "@/lib/product-schema";
import type { Product } from "@/lib/types/product";

const heading = "text-[1.75rem] font-bold leading-headline text-navy sm:text-[2.125rem]";
const copy = "mt-4 text-[1.25rem] leading-[1.6] text-navy sm:text-[1.375rem]";

export async function PatientView({ product }: { product: Product }) {
  const t = await getTranslations("product");
  const areas = await getTranslations("areas");
  const areaLabel = isTherapeuticAreaSlug(product.therapeuticArea)
    ? areas(`${product.therapeuticArea}.title`)
    : product.therapeuticArea;
  const leaflet = localDocumentHref(product.patient.leaflet);

  return (
    <article className="mx-auto w-full max-w-page px-6 py-12 sm:py-16">
      <div className="max-w-3xl">
        <ProductBreadcrumbs product={product} current={false} />
        <header className="mt-6">
          <Chip>{areaLabel}</Chip>
          <p className="mt-5 text-sm font-semibold text-teal">{t("patientEyebrow")}</p>
          <h1 className="mt-3 text-headline text-navy">{product.name}</h1>
          <p className={copy}>{t("patientLead")}</p>
          <div className="mt-6">
            <ViewSwitch slug={product.slug} current="patient" />
          </div>
        </header>

        <div className="mt-12 flex flex-col gap-12">
          <section aria-labelledby="what-for">
            <h2 id="what-for" className={heading}>
              {t("whatFor")}
            </h2>
            <p className={copy}>{product.patient.summary}</p>
          </section>

          <section aria-labelledby="how-to-use">
            <h2 id="how-to-use" className={heading}>
              {t("howToUse")}
            </h2>
            <p className={copy}>{product.patient.howToTake}</p>
          </section>

          <SafetyNote title={t("safetyTitle")}>
            <p className="text-[1.25rem] leading-[1.6] sm:text-[1.375rem]">{product.patient.safety}</p>
          </SafetyNote>

          <section aria-labelledby="patient-faq">
            <h2 id="patient-faq" className={heading}>
              {t("faqTitle")}
            </h2>
            {product.patient.faq.length === 0 ? (
              <p className={copy}>{t("faqEmpty")}</p>
            ) : (
              <div className="mt-6 flex flex-col gap-3">
                {product.patient.faq.map((item, index) => (
                  <details
                    key={`${item.question}-${index}`}
                    className="rounded-card border border-line bg-white px-5 py-4 sm:px-6"
                    open={index === 0}
                  >
                    <summary className="cursor-pointer text-[1.25rem] font-bold leading-snug text-navy marker:text-teal">
                      {item.question}
                    </summary>
                    <p className={copy}>{item.answer}</p>
                  </details>
                ))}
              </div>
            )}
          </section>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {leaflet ? (
                <Button asChild>
                  <a href={leaflet} download>
                    {t("downloadLeaflet")}
                  </a>
                </Button>
              ) : (
                <Button type="button" disabled>
                  {t("downloadLeaflet")}
                </Button>
              )}
              <Button asChild variant="outline">
                <Link href="/contact">{t("reportSideEffect")}</Link>
              </Button>
            </div>
            <p className="text-base leading-relaxed text-ink">
              {leaflet ? t("leafletNote") : t("leafletMissing")}
            </p>
            <p className="text-base leading-relaxed text-ink">{t("reportNote")}</p>
          </div>
        </div>

        <ProductRecord product={product} />
      </div>
    </article>
  );
}
