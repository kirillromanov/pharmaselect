import type { Product } from "@/lib/types/product";

const placeholderPrefix = "[Placeholder:";

/**
 * A medical claim is clinical copy that is not marked as a placeholder.
 * Placeholder strings are not claims, and they are never copied into JSON-LD.
 * A shelf-life number is treated as a claim so it is not published either.
 */
export function productContainsMedicalClaims(product: Product) {
  if (typeof product.shelfLifeMonths === "number") {
    return true;
  }

  const fields = [
    product.activeIngredient,
    product.atc,
    product.category,
    product.route,
    product.indications,
    product.posology,
    product.contraindications,
    product.warnings,
    product.excipients,
    product.storage,
    product.retestPeriod,
    product.approvalType,
    product.patient.summary,
    product.patient.howToTake,
    product.patient.safety,
    product.professional.mechanism,
    product.professional.medInfoContact,
    ...product.strengths,
    ...product.packSizes,
    ...product.markets.map((market) => market.status),
    ...product.patient.faq.flatMap((item) => [item.question, item.answer]),
    ...product.professional.studies.flatMap((study) => [
      study.title,
      study.summary,
      study.citation,
    ]),
    ...product.professional.references.flatMap((reference) => [
      reference.title,
      reference.citation,
    ]),
  ];

  return fields.some((value) => {
    const text = value.trim();
    return text.length > 0 && !text.startsWith(placeholderPrefix);
  });
}

/**
 * Product JSON-LD with no clinical fields.
 * Returns null when the record contains a medical claim, or when the name
 * itself is still a placeholder.
 */
export function productJsonLd(product: Product, url: string) {
  if (product.name.trim().startsWith(placeholderPrefix)) {
    return null;
  }

  if (productContainsMedicalClaims(product)) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    url,
    brand: {
      "@type": "Brand",
      name: "Pharmaselect",
    },
  };
}

/** Link a DOI only when the content layer provides a real one. */
export function doiUrl(doi: string | null) {
  if (!doi) {
    return null;
  }

  const trimmed = doi.trim();

  if (!trimmed || trimmed.startsWith(placeholderPrefix)) {
    return null;
  }

  if (!/^10\.\d{4,}\/\S+$/.test(trimmed)) {
    return null;
  }

  return `https://doi.org/${encodeURI(trimmed)}`;
}

/** Same-site document files only. Anything else is treated as missing. */
export function localDocumentHref(href: string | null | undefined) {
  if (!href || !href.startsWith("/documents/") || href.includes("..") || href.includes("\\")) {
    return null;
  }

  return href;
}
