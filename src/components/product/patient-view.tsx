import { getTranslations } from "next-intl/server";
import { InfoSideCard } from "@/components/info-side-card";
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

  const pack =
    product.packSizes.length > 0 ? product.packSizes.join(", ") : t("notStated");

  return (
    <article className="mx-auto w-full max-w-page px-6 py-12 sm:py-16">
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_18.5rem]">
        <div>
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

          <SafetyNote title={t("safetyTitle")} className="w-full">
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
        </div>
        <InfoSideCard className="lg:sticky lg:top-6" pack={pack} leafletHref={leaflet} />
      </div>

      <ProductRecord product={product} />
    </article>
  );
}
