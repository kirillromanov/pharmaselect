import type { Metadata } from "next";

type PageMetadataInput = {
  title?: string;
  description: string;
  path: string;
};

/**
 * Per-page title, description, canonical URL, and Open Graph.
 * `metadataBase` in the locale layout resolves the canonical path.
 */
export function pageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  const openTitle = title ? `${title} · Pharmaselect` : "Pharmaselect";

  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: openTitle,
      description,
      url: path,
      siteName: "Pharmaselect",
      type: "website",
      locale: "en_GB",
    },
  };
}
