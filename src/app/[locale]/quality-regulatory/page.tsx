import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { PageSection, PageShell } from "@/components/page-shell";
import { Link } from "@/i18n/navigation";
import { assertLocale } from "@/i18n/locale";
import { pageMetadata } from "@/lib/page-meta";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: assertLocale(locale), namespace: "pages.quality" });

  return pageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/quality-regulatory",
  });
}

export default async function QualityPage() {
  const t = await getTranslations("pages.quality");

  return (
    <PageShell eyebrow={t("eyebrow")} title={t("title")} lede={t("lede")}>
      <PageSection id="quality-system" title={t("systemTitle")}>
        <p>{t("systemBody")}</p>
      </PageSection>
      <PageSection id="quality-safety" title={t("safetyTitle")}>
        <p>{t("safetyBody")}</p>
      </PageSection>
      <PageSection id="quality-regulatory" title={t("regulatoryTitle")}>
        <p>{t("regulatoryBody")}</p>
      </PageSection>
      <PageSection id="quality-documents" title={t("documentsTitle")}>
        <p>{t("documentsBody")}</p>
        <p>
          <Link
            href="/contact"
            className="font-semibold text-teal underline decoration-teal/40 underline-offset-4 hover:decoration-teal"
          >
            {t("contactLink")}
          </Link>
        </p>
      </PageSection>
    </PageShell>
  );
}
