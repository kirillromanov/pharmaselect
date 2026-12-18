import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { PageSection, PageShell } from "@/components/page-shell";
import { assertLocale } from "@/i18n/locale";
import { pageMetadata } from "@/lib/page-meta";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: assertLocale(locale), namespace: "pages.disclaimer" });

  return pageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/disclaimer",
  });
}

export default async function DisclaimerPage() {
  const t = await getTranslations("pages.disclaimer");

  return (
    <PageShell eyebrow={t("eyebrow")} title={t("title")} lede={t("lede")}>
      <PageSection id="disclaimer-medical" title={t("medicalTitle")}>
        <p>{t("medicalBody")}</p>
      </PageSection>
      <PageSection id="disclaimer-professional" title={t("professionalTitle")}>
        <p>{t("professionalBody")}</p>
      </PageSection>
      <PageSection id="disclaimer-products" title={t("productsTitle")}>
        <p>{t("productsBody")}</p>
      </PageSection>
      <PageSection id="disclaimer-liability" title={t("liabilityTitle")}>
        <p>{t("liabilityBody")}</p>
      </PageSection>
    </PageShell>
  );
}
