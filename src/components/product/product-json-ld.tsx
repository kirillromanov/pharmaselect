import { productJsonLd } from "@/lib/product-schema";
import { getSiteUrl } from "@/lib/site";
import type { Product } from "@/lib/types/product";

export function ProductJsonLd({ product }: { product: Product }) {
  const url = new URL(`/products/${product.slug}`, getSiteUrl()).toString();
  const data = productJsonLd(product, url);

  if (!data) {
    return null;
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
