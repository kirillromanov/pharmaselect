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
  const t = await getTranslations({ locale: assertLocale(locale), namespace: "pages.contact" });

  return pageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/contact",
  });
}

export default async function ContactPage() {
  const t = await getTranslations("pages.contact");
  const linkClass =
    "font-semibold text-teal underline decoration-teal/40 underline-offset-4 hover:decoration-teal";

  return (
    <PageShell eyebrow={t("eyebrow")} title={t("title")} lede={t("lede")}>
      <PageSection id="contact-office" title={t("officeTitle")}>
        <p>{t("officeBody")}</p>
      </PageSection>
      <PageSection id="contact-general" title={t("generalTitle")}>
        <p>{t("generalBody")}</p>
      </PageSection>
      <PageSection id="contact-partners" title={t("partnerTitle")}>
        <p>{t("partnerBody")}</p>
        <p>
          <Link href="/partners#enquiry" className={linkClass}>
            {t("partnerLink")}
          </Link>
        </p>
      </PageSection>
      <PageSection id="contact-safety" title={t("safetyTitle")}>
        <p>{t("safetyBody")}</p>
      </PageSection>
    </PageShell>
  );
}
