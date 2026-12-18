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
  const t = await getTranslations({ locale: assertLocale(locale), namespace: "pages.imprint" });

  return pageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/imprint",
  });
}

export default async function ImprintPage() {
  const t = await getTranslations("pages.imprint");

  return (
    <PageShell eyebrow={t("eyebrow")} title={t("title")} lede={t("lede")}>
      <PageSection id="imprint-provider" title={t("providerTitle")}>
        <p>{t("providerBody")}</p>
      </PageSection>
      <PageSection id="imprint-address" title={t("addressTitle")}>
        <p>{t("addressBody")}</p>
      </PageSection>
      <PageSection id="imprint-contact" title={t("contactTitle")}>
        <p>{t("contactBody")}</p>
      </PageSection>
      <PageSection id="imprint-register" title={t("registerTitle")}>
        <p>{t("registerBody")}</p>
      </PageSection>
    </PageShell>
  );
}
