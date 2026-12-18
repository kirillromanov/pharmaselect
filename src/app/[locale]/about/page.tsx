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
  const t = await getTranslations({ locale: assertLocale(locale), namespace: "pages.about" });

  return pageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/about",
  });
}

export default async function AboutPage() {
  const t = await getTranslations("pages.about");

  return (
    <PageShell eyebrow={t("eyebrow")} title={t("title")} lede={t("lede")}>
      <PageSection id="about-who" title={t("whoTitle")}>
        <p>{t("whoBody")}</p>
      </PageSection>
      <PageSection id="about-where" title={t("whereTitle")}>
        <p>{t("whereBody")}</p>
      </PageSection>
      <PageSection id="about-focus" title={t("focusTitle")}>
        <p>{t("focusBody")}</p>
      </PageSection>
      <PageSection id="about-limits" title={t("limitsTitle")}>
        <p>{t("limitsBody")}</p>
      </PageSection>
    </PageShell>
  );
}
