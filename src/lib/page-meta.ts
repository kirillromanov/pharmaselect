import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/site";

type PageMetadataInput = {
  title?: string;
  description: string;
  path: string;
};

const socialAlt = "Pharmaselect, Vienna";

/**
 * Absolute share-image URL from the public site origin.
 * A relative path on a route outside that origin falls back to another port.
 */
export function socialImage(): URL {
  return new URL("/opengraph-image", getSiteUrl());
}

/**
 * Per-page title, description, canonical URL, and Open Graph.
 * `metadataBase` in the locale layout resolves the canonical path.
 */
export function pageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  const openTitle = title ? `${title} · Pharmaselect` : "Pharmaselect";
  const image = socialImage();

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
      images: [{ url: image, width: 1200, height: 630, alt: socialAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: openTitle,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: socialAlt }],
    },
  };
}
