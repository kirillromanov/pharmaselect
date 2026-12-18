import { getTranslations } from "next-intl/server";
import { cn } from "cn";
import { palette } from "@/lib/tokens";

type InfoSideCardProps = {
  pack: string;
  leafletHref: string | null;
  className?: string;
};

export async function InfoSideCard({ pack, leafletHref, className }: InfoSideCardProps) {
  const t = await getTranslations("sideCard");
  const product = await getTranslations("product");

  return (
    <div className={cn("scroll-reveal", className)}>
      <aside aria-labelledby="side-card-title" className="soft-card rounded-card border border-line bg-white p-6">
        <h2 id="side-card-title" className="text-xl font-bold leading-snug text-navy">
          {t("title")}
        </h2>
        <div aria-hidden="true" className="mt-5 rounded-card bg-mint px-4 py-5">
          <svg viewBox="0 0 160 96" className="mx-auto h-24 w-40">
            <rect x="28" y="16" width="104" height="68" rx="12" fill={palette.white} />
            <rect x="44" y="30" width="72" height="8" rx="4" fill={palette.aqua} />
            <rect x="44" y="46" width="48" height="8" rx="4" fill={palette.teal} />
            <rect x="18" y="24" width="14" height="52" rx="6" fill={palette.navy} />
          </svg>
        </div>
        <h3 className="mt-5 text-sm font-semibold text-ink">{t("packTitle")}</h3>
        <p className="mt-2 text-base leading-relaxed text-navy">{pack}</p>
        <h3 className="mt-6 text-sm font-semibold text-ink">{t("pvTitle")}</h3>
        <p className="mt-2 text-base leading-relaxed text-navy">{t("pvBody")}</p>
        <h3 className="mt-6 text-sm font-semibold text-ink">{t("leafletTitle")}</h3>
        {leafletHref ? (
          <p className="mt-2">
            <a
              href={leafletHref}
              className="text-base font-semibold text-teal underline decoration-teal/40 underline-offset-4 hover:decoration-teal"
            >
              {t("leaflet")}
            </a>
          </p>
        ) : (
          <p className="mt-2 text-base leading-relaxed text-navy">{product("leafletMissing")}</p>
        )}
        <p className="mt-3 text-sm leading-relaxed text-ink">
          {leafletHref ? product("leafletNote") : t("leafletMissing")}
        </p>
      </aside>
    </div>
  );
}
