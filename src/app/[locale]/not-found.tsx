import { getTranslations } from "next-intl/server";
import { PlaceholderPage } from "@/components/placeholder-page";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  const placeholder = await getTranslations("placeholder");

  return (
    <PlaceholderPage
      eyebrow={placeholder("eyebrow")}
      title={t("title")}
      body={t("body")}
    />
  );
}
