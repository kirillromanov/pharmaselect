import { getTranslations } from "next-intl/server";
import { getSiteUrl } from "@/lib/site";

export async function OrganizationJsonLd() {
  const t = await getTranslations("meta");
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Pharmaselect",
    url: getSiteUrl().origin,
    description: t("organizationDescription"),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Vienna",
      addressCountry: "AT",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
