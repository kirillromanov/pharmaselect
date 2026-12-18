import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { assertLocale } from "@/i18n/locale";
import { PlaceholderPage } from "@/components/placeholder-page";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: assertLocale(locale), namespace: "pages.privacy" });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function PrivacyPage() {
  const t = await getTranslations("pages.privacy");
  const placeholder = await getTranslations("placeholder");

  return (
    <PlaceholderPage
      eyebrow={placeholder("eyebrow")}
      title={t("title")}
      body={t("body")}
    />
  );
}
