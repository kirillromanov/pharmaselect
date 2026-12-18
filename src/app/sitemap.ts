import type { MetadataRoute } from "next";
import { therapeuticAreaSlugs } from "@/lib/areas";
import { getProducts } from "@/lib/cms";
import { publicPaths } from "@/lib/routes";
import { getSiteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  const products = await getProducts();
  const paths = [
    ...publicPaths,
    ...therapeuticAreaSlugs.map((area) => `/therapeutic-areas/${area}`),
    ...products.flatMap((product) => [
      `/products/${product.slug}`,
      `/products/${product.slug}/patient`,
      `/products/${product.slug}/professional`,
    ]),
  ];

  return paths.map((path) => ({
    url: new URL(path, base).toString(),
  }));
}
