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
  const t = await getTranslations({ locale: assertLocale(locale), namespace: "pages.privacy" });

  return pageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/privacy",
  });
}

export default async function PrivacyPage() {
  const t = await getTranslations("pages.privacy");

  return (
    <PageShell eyebrow={t("eyebrow")} title={t("title")} lede={t("lede")}>
      <PageSection id="privacy-stores" title={t("storesTitle")}>
        <p>{t("storesBody")}</p>
      </PageSection>
      <PageSection id="privacy-cookies" title={t("cookiesTitle")}>
        <p>{t("cookiesBody")}</p>
      </PageSection>
      <PageSection id="privacy-rights" title={t("rightsTitle")}>
        <p>{t("rightsBody")}</p>
      </PageSection>
      <PageSection id="privacy-contact" title={t("contactTitle")}>
        <p>{t("contactBody")}</p>
      </PageSection>
    </PageShell>
  );
}
