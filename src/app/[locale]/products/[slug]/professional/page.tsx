import type { Metadata } from "next";
import { Suspense } from "react";
import { ProfessionalView } from "@/components/product/professional-view";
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

  return productPageMetadata(locale, slug, "professional");
}

export default function ProfessionalProductPage({ params }: Props) {
  return (
    <Suspense fallback={<ProductFallback />}>
      <ProfessionalContent params={params} />
    </Suspense>
  );
}

async function ProfessionalContent({ params }: Props) {
  const { locale, slug } = await params;
  const product = await loadPublishedProduct(locale, slug);

  return <ProfessionalView product={product} />;
}
