import { getTranslations } from "next-intl/server";
import { HcpGate } from "@/components/product/hcp-gate";
import { ProductBreadcrumbs, ProductRecord, ViewSwitch } from "@/components/product/product-frame";
import { ProfessionalDossier } from "@/components/product/professional-dossier";
import { Chip } from "@/components/ui/chip";
import { defaultMarketCountry, isHcpGateEnabled } from "@/lib/config";
import { isTherapeuticAreaSlug } from "@/lib/areas";
import type { Product } from "@/lib/types/product";

export async function ProfessionalView({ product }: { product: Product }) {
  const t = await getTranslations("product");
  const areas = await getTranslations("areas");
  const areaLabel = isTherapeuticAreaSlug(product.therapeuticArea)
    ? areas(`${product.therapeuticArea}.title`)
    : product.therapeuticArea;
  const gateEnabled = isHcpGateEnabled(defaultMarketCountry);
  const dossier = <ProfessionalDossier product={product} />;

  return (
    <article>
      <header className="mx-auto w-full max-w-page px-6 pt-12 sm:pt-16">
        <ProductBreadcrumbs product={product} current={false} />
        <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Chip>{areaLabel}</Chip>
            <p className="mt-5 text-sm font-semibold text-teal">{t("professionalEyebrow")}</p>
            <h1 className="mt-3 text-headline text-navy">{product.name}</h1>
          </div>
          <ViewSwitch slug={product.slug} current="professional" />
        </div>
      </header>
      <div className="mt-10">
        {gateEnabled ? (
          <HcpGate slug={product.slug} country={defaultMarketCountry}>
            {dossier}
          </HcpGate>
        ) : (
          dossier
        )}
      </div>
      <div className="mx-auto w-full max-w-page px-6 pb-16">
        <ProductRecord product={product} />
      </div>
    </article>
  );
}
