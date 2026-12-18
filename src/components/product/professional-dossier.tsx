import { getTranslations } from "next-intl/server";
import { DossierStart } from "@/components/product/dossier-start";
import { SectionTabs, type SectionTab } from "@/components/product/section-tabs";
import { SafetyNote } from "@/components/safety-note";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Link } from "@/i18n/navigation";
import { doiUrl, localDocumentHref } from "@/lib/product-schema";
import type { Product } from "@/lib/types/product";

const sectionClass = "scroll-mt-36 border-t border-line py-10";
const heading = "text-[1.75rem] font-bold leading-headline text-navy sm:text-[2rem]";

export async function ProfessionalDossier({ product }: { product: Product }) {
  const t = await getTranslations("product");
  const tabs: SectionTab[] = [
    { id: "overview", label: t("tabs.overview") },
    { id: "posology", label: t("tabs.posology") },
    { id: "safety", label: t("tabs.safety") },
    { id: "mechanism", label: t("tabs.mechanism") },
    { id: "evidence", label: t("tabs.evidence") },
    { id: "references", label: t("tabs.references") },
    { id: "documents", label: t("tabs.documents") },
  ];
  const smpc = product.professional.documents.find((document) => document.kind === "smpc");
  const smpcHref = localDocumentHref(smpc?.href);
  const shelfLife =
    typeof product.shelfLifeMonths === "number"
      ? t("fields.shelfLifeMonths", { count: product.shelfLifeMonths })
      : t("fields.shelfLifeMissing");

  return (
    <div>
      <DossierStart />
      <div className="mx-auto w-full max-w-page px-6">
        <ul className="flex flex-wrap gap-2">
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
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {smpcHref ? (
            <Button asChild>
              <a href={smpcHref} download>
                {t("downloadSmpc")}
              </a>
            </Button>
          ) : (
            <Button type="button" disabled>
              {t("downloadSmpc")}
            </Button>
          )}
          <Button asChild variant="outline">
            <Link href="/contact">{t("requestMedInfo")}</Link>
          </Button>
        </div>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink">
          {smpcHref ? t("smpcNote") : t("smpcMissing")}
        </p>
      </div>

      <div className="mt-8">
        <SectionTabs label={t("tabsLabel")} items={tabs} />
      </div>

      <div className="mx-auto w-full max-w-page px-6 pb-4">
        <section id="overview" aria-labelledby="overview-title" className={sectionClass}>
          <h2 id="overview-title" className={heading}>
            {t("tabs.overview")}
          </h2>
          <dl className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            <Field label={t("fields.indications")} value={product.indications} />
            <Field label={t("fields.ingredient")} value={product.activeIngredient} />
            <Field label={t("fields.form")} value={product.form} />
            <Field label={t("fields.route")} value={product.route} />
            <Field label={t("fields.strength")} value={listed(product.strengths, t("notStated"))} />
            <Field label={t("fields.pack")} value={listed(product.packSizes, t("notStated"))} />
            <Field label={t("fields.category")} value={product.category} />
            <Field label={t("fields.atc")} value={product.atc} />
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

        <section id="posology" aria-labelledby="posology-title" className={sectionClass}>
          <h2 id="posology-title" className={heading}>
            {t("tabs.posology")}
          </h2>
          <p className="mt-4 max-w-3xl text-body text-navy">{product.posology}</p>
        </section>

        <section id="safety" aria-labelledby="safety-title" className={sectionClass}>
          <h2 id="safety-title" className={heading}>
            {t("tabs.safety")}
          </h2>
          <div className="info-block mt-6">
            <SafetyNote title={t("safetyTitle")}>
              <p>{product.warnings}</p>
            </SafetyNote>
          </div>
          <dl className="info-block mt-8 grid gap-6">
            <Field label={t("fields.contraindications")} value={product.contraindications} />
            <Field label={t("fields.warnings")} value={product.warnings} />
            <Field label={t("fields.excipients")} value={product.excipients} />
          </dl>
        </section>

        <section id="mechanism" aria-labelledby="mechanism-title" className={sectionClass}>
          <h2 id="mechanism-title" className={heading}>
            {t("tabs.mechanism")}
          </h2>
          <p className="mt-4 max-w-3xl text-body text-navy">{product.professional.mechanism}</p>
        </section>

        <section id="evidence" aria-labelledby="evidence-title" className={sectionClass}>
          <h2 id="evidence-title" className={heading}>
            {t("tabs.evidence")}
          </h2>
          {product.professional.studies.length === 0 ? (
            <p className="mt-4 text-body text-navy">{t("evidenceEmpty")}</p>
          ) : (
            <>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink">{t("evidenceCaption")}</p>
              <ul className="mt-6 flex flex-col gap-4">
                {product.professional.studies.map((study, index) => (
                  <li
                    key={`${study.title}-${index}`}
                    className="rounded-card border border-line bg-white p-6"
                  >
                    <h3 className="text-xl font-bold leading-snug text-navy">{study.title}</h3>
                    <p className="mt-3 text-body text-navy">{study.summary}</p>
                    <p className="mt-3 text-base leading-relaxed text-ink">{study.citation}</p>
                    <div className="mt-5 flex items-center gap-3" aria-hidden="true">
                      <span className="h-px flex-1 bg-line" />
                      <span className="size-2 rounded-full bg-mint ring-1 ring-line" />
                      <span className="h-px flex-1 bg-line" />
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>

        <section id="references" aria-labelledby="references-title" className={sectionClass}>
          <h2 id="references-title" className={heading}>
            {t("tabs.references")}
          </h2>
          {product.professional.references.length === 0 ? (
            <p className="mt-4 text-body text-navy">{t("referencesEmpty")}</p>
          ) : (
            <ul className="mt-6 flex flex-col gap-4">
              {product.professional.references.map((reference, index) => {
                const href = doiUrl(reference.doi);

                return (
                  <li
                    key={`${reference.title}-${index}`}
                    className="rounded-card border border-line bg-white p-6"
                  >
                    <h3 className="text-xl font-bold leading-snug text-navy">{reference.title}</h3>
                    <p className="mt-3 text-body text-navy">{reference.citation}</p>
                    {href ? (
                      <a
                        href={href}
                        className="mt-4 inline-flex font-semibold text-teal underline decoration-teal/40 underline-offset-4 hover:decoration-teal"
                      >
                        {t("doiLink")}
                        {reference.doi ? <span className="sr-only"> {reference.doi}</span> : null}
                      </a>
                    ) : (
                      <p className="mt-4 text-base leading-relaxed text-ink">{t("doiUnavailable")}</p>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section id="documents" aria-labelledby="documents-title" className={sectionClass}>
          <h2 id="documents-title" className={heading}>
            {t("tabs.documents")}
          </h2>
          {product.professional.documents.length === 0 ? (
            <p className="mt-4 text-body text-navy">{t("documentsEmpty")}</p>
          ) : (
            <ul className="mt-6 flex flex-col gap-4">
              {product.professional.documents.map((document, index) => {
                const href = localDocumentHref(document.href);

                return (
                  <li
                    key={`${document.kind}-${index}`}
                    className="rounded-card border border-line bg-white p-6"
                  >
                    <h3 className="text-xl font-bold leading-snug text-navy">{document.title}</h3>
                    <div className="mt-5">
                      {href ? (
                        <Button asChild>
                          <a href={href} download>
                            {document.kind === "smpc" ? t("downloadSmpc") : document.title}
                          </a>
                        </Button>
                      ) : (
                        <Button type="button" disabled>
                          {document.kind === "smpc" ? t("downloadSmpc") : document.title}
                        </Button>
                      )}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-ink">
                      {document.kind === "smpc" ? t("smpcNote") : t("leafletNote")}
                    </p>
                  </li>
                );
              })}
            </ul>
          )}

          <div className="info-block mt-8 rounded-card border border-line bg-mint px-6 py-6">
            <h3 className="text-xl font-bold leading-snug text-navy">{t("medInfoTitle")}</h3>
            <p className="mt-3 text-body text-navy">{product.professional.medInfoContact}</p>
            <div className="mt-6">
              <Button asChild>
                <Link href="/contact">{t("requestMedInfo")}</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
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
