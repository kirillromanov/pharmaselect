import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { FeaturedProducts } from "@/components/home/featured-products";
import { HomeHero } from "@/components/home/hero";
import { NewsTeaser } from "@/components/home/news-teaser";
import { PartnerCta } from "@/components/home/partner-cta";
import { RoleSelector } from "@/components/home/role-selector";
import { StatsBand } from "@/components/home/stats-band";
import { TherapeuticFocus } from "@/components/home/therapeutic-focus";
import { assertLocale } from "@/i18n/locale";
import { pageMetadata } from "@/lib/page-meta";
import "@/components/home/home.css";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale: assertLocale(locale),
    namespace: "home",
  });

  return pageMetadata({
    description: t("description"),
    path: "/",
  });
}

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <RoleSelector />
      <StatsBand />
      <TherapeuticFocus />
      <FeaturedProducts />
      <PartnerCta />
      <NewsTeaser />
    </>
  );
}
