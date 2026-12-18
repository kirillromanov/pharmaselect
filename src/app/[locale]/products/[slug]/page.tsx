import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductHub } from "@/components/product/product-hub";
import { ProductFallback } from "@/components/product/product-frame";
import { getProducts } from "@/lib/cms";
import { loadPublishedProduct, productPageMetadata } from "@/lib/product-page";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateStaticParams() {
  const products = await getProducts();

  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;

  return productPageMetadata(locale, slug, "hub");
}

export default function ProductHubPage({ params }: Props) {
  return (
    <Suspense fallback={<ProductFallback />}>
      <ProductHubContent params={params} />
    </Suspense>
  );
}

async function ProductHubContent({ params }: Props) {
  const { locale, slug } = await params;
  const product = await loadPublishedProduct(locale, slug);

  return <ProductHub product={product} />;
}
