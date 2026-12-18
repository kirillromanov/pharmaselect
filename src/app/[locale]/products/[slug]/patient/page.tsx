import type { Metadata } from "next";
import { Suspense } from "react";
import { PatientView } from "@/components/product/patient-view";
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

  return productPageMetadata(locale, slug, "patient");
}

export default function PatientProductPage({ params }: Props) {
  return (
    <Suspense fallback={<ProductFallback />}>
      <PatientContent params={params} />
    </Suspense>
  );
}

async function PatientContent({ params }: Props) {
  const { locale, slug } = await params;
  const product = await loadPublishedProduct(locale, slug);

  return <PatientView product={product} />;
}
