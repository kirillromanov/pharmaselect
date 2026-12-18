import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { PageSection, PageShell } from "@/components/page-shell";
import { EnquiryForm } from "@/components/partners/enquiry-form";
import { assertLocale } from "@/i18n/locale";
import { pageMetadata } from "@/lib/page-meta";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: assertLocale(locale), namespace: "pages.partners" });

  return pageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/partners",
  });
}

export default async function PartnersPage() {
  const t = await getTranslations("pages.partners");

  return (
    <PageShell eyebrow={t("eyebrow")} title={t("title")} lede={t("lede")}>
      <PageSection id="partners-seek" title={t("seekTitle")}>
        <p>{t("seekBody")}</p>
      </PageSection>
      <div id="enquiry" className="scroll-mt-24">
        <EnquiryForm />
      </div>
    </PageShell>
  );
}
