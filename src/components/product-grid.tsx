import { ProductCard, type ProductCardLabels } from "@/components/product-card";
import { cn } from "cn";
import type { Product } from "@/lib/types/product";

type ProductGridProps = {
  products: Product[];
  labels: ProductCardLabels;
  headingLevel?: "h2" | "h3";
  className?: string;
};

export function ProductGrid({
  products,
  labels,
  headingLevel = "h2",
  className,
}: ProductGridProps) {
  return (
    <ul className={cn("grid gap-4 md:grid-cols-2 xl:grid-cols-3", className)}>
      {products.map((product) => (
        <li key={product.slug} className="scroll-reveal h-full">
          <ProductCard product={product} labels={labels} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}
