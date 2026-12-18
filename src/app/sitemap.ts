import type { MetadataRoute } from "next";
import { publicPaths } from "@/lib/routes";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();

  return publicPaths.map((path) => ({
    url: new URL(path, base).toString(),
  }));
}
