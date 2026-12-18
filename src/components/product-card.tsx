import { AreaIcon } from "@/components/area-art";
import { Chip } from "@/components/ui/chip";
import { Link } from "@/i18n/navigation";
import { isTherapeuticAreaSlug, type TherapeuticAreaSlug } from "@/lib/areas";
import { productMeta } from "@/lib/catalogue";
import type { Product } from "@/lib/types/product";

export type ProductCardLabels = Record<TherapeuticAreaSlug, string> & {
  overview: string;
  patient: string;
  professional: string;
};

type ProductCardProps = {
  product: Product;
  labels: ProductCardLabels;
  headingLevel?: "h2" | "h3";
};

export function ProductCard({ product, labels, headingLevel = "h2" }: ProductCardProps) {
  const Heading = headingLevel;
  const area = isTherapeuticAreaSlug(product.therapeuticArea)
    ? labels[product.therapeuticArea]
    : product.therapeuticArea;
  const linkClass =
    "text-base font-semibold text-teal underline decoration-teal/40 underline-offset-4 hover:decoration-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal";

  return (
    <article className="soft-card flex h-full flex-col overflow-hidden rounded-card border border-line bg-white">
      {isTherapeuticAreaSlug(product.therapeuticArea) ? (
        <div aria-hidden="true" className="border-b border-line bg-mint px-6 py-4">
          <AreaIcon area={product.therapeuticArea} />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-6">
        <Chip className="self-start">{area}</Chip>
        <Heading className="mt-5 text-xl font-bold leading-snug text-navy">
          <Link
            href={`/products/${product.slug}`}
            className="text-navy no-underline hover:text-teal hover:underline"
          >
            {product.name}
          </Link>
        </Heading>
        <p className="mt-3 text-base leading-relaxed text-ink">{productMeta(product)}</p>
        <div className="mt-6 flex flex-1 flex-col justify-end">
          <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-5">
            <Link href={`/products/${product.slug}`} className={linkClass}>
              {labels.overview}
            </Link>
            <Link href={`/products/${product.slug}/patient`} className={linkClass}>
              {labels.patient}
            </Link>
            <Link href={`/products/${product.slug}/professional`} className={linkClass}>
              {labels.professional}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
