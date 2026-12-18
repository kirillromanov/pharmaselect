import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { assertLocale } from "@/i18n/locale";
import { isTherapeuticAreaSlug } from "@/lib/areas";
import { getProduct } from "@/lib/cms";

export type ProductView = "hub" | "patient" | "professional";

export async function loadPublishedProduct(locale: string, slug: string) {
  const safeLocale = assertLocale(locale);
  const product = await getProduct(slug, safeLocale);

  if (!product || !isTherapeuticAreaSlug(product.therapeuticArea)) {
    notFound();
  }

  return product;
}

export async function productPageMetadata(
  locale: string,
  slug: string,
  view: ProductView,
): Promise<Metadata> {
  const safeLocale = assertLocale(locale);
  const product = await getProduct(slug, safeLocale);

  if (!product) {
    const missing = await getTranslations({ locale: safeLocale, namespace: "notFound" });

    return {
      title: missing("title"),
      description: missing("body"),
    };
  }

  const t = await getTranslations({ locale: safeLocale, namespace: "product" });

  if (view === "patient") {
    return {
      title: t("titlePatient", { name: product.name }),
      description: t("metaPatient", { name: product.name }),
    };
  }

  if (view === "professional") {
    return {
      title: t("titleProfessional", { name: product.name }),
      description: t("metaProfessional", { name: product.name }),
    };
  }

  return {
    title: product.name,
    description: t("metaHub", { name: product.name }),
  };
}
