import { cookies } from "next/headers";
import { HcpGate } from "@/components/product/hcp-gate";
import { defaultMarketCountry, isHcpGateEnabled } from "@/lib/config";
import { HCP_ACKNOWLEDGED, HCP_COOKIE } from "@/lib/hcp";
import type { Product } from "@/lib/types/product";

/**
 * Closed gate: the dossier module is not rendered and not imported.
 * Open gate, or a country with the gate off: the dossier is loaded for that response only.
 */
export async function ProfessionalAccess({ product }: { product: Product }) {
  const gateEnabled = isHcpGateEnabled(defaultMarketCountry);

  if (gateEnabled) {
    const store = await cookies();
    const open = store.get(HCP_COOKIE)?.value === HCP_ACKNOWLEDGED;

    if (!open) {
      return <HcpGate slug={product.slug} country={defaultMarketCountry} />;
    }
  }

  const { ProfessionalDossier } = await import("@/components/product/professional-dossier");

  return <ProfessionalDossier product={product} />;
}
