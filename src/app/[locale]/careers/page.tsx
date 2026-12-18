import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { PageSection, PageShell } from "@/components/page-shell";
import { Link } from "@/i18n/navigation";
import { assertLocale } from "@/i18n/locale";
import { pageMetadata } from "@/lib/page-meta";

type Props = {
  params: Promise<{ locale: string }>;
};

const openings = ["one", "two"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: assertLocale(locale), namespace: "pages.careers" });

  return pageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/careers",
  });
}

export default async function CareersPage() {
  const t = await getTranslations("pages.careers");

  return (
    <PageShell eyebrow={t("eyebrow")} title={t("title")} lede={t("lede")}>
      <PageSection id="careers-how" title={t("howTitle")}>
        <p>{t("howBody")}</p>
        <p>
          <Link
            href="/contact"
            className="font-semibold text-teal underline decoration-teal/40 underline-offset-4 hover:decoration-teal"
          >
            {t("contactLink")}
          </Link>
        </p>
      </PageSection>
      <PageSection id="careers-openings" title={t("openTitle")}>
        <p>{t("openBody")}</p>
        <ul className="flex flex-col gap-4">
          {openings.map((key) => (
            <li key={key} className="rounded-card border border-line bg-white p-6">
              <h3 className="text-xl font-bold leading-snug text-navy">{t(`roles.${key}.title`)}</h3>
              <p className="mt-2 text-sm font-semibold text-teal">{t(`roles.${key}.location`)}</p>
              <p className="mt-3 text-base leading-relaxed text-ink">{t(`roles.${key}.summary`)}</p>
            </li>
          ))}
        </ul>
      </PageSection>
    </PageShell>
  );
}
