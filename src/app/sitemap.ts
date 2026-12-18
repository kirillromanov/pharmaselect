import type { MetadataRoute } from "next";
import { therapeuticAreaSlugs } from "@/lib/areas";
import { publicPaths } from "@/lib/routes";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const paths = [
    ...publicPaths,
    ...therapeuticAreaSlugs.map((area) => `/therapeutic-areas/${area}`),
  ];

  return paths.map((path) => ({
    url: new URL(path, base).toString(),
  }));
}
