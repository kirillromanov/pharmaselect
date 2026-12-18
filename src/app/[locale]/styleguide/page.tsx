import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { assertLocale } from "@/i18n/locale";
import { SafetyNote } from "@/components/safety-note";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { pageMetadata } from "@/lib/page-meta";
import { palette } from "@/lib/tokens";

type Props = {
  params: Promise<{ locale: string }>;
};

const swatches = [
  { id: "navy", hex: palette.navy, className: "bg-navy" },
  { id: "teal", hex: palette.teal, className: "bg-teal" },
  { id: "aqua", hex: palette.aqua, className: "bg-aqua" },
  { id: "mint", hex: palette.mint, className: "bg-mint" },
  { id: "cloud", hex: palette.cloud, className: "bg-cloud" },
  { id: "line", hex: palette.line, className: "bg-line" },
  { id: "amber", hex: palette.amber, className: "bg-amber" },
] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: assertLocale(locale), namespace: "styleguide" });

  return pageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/styleguide",
  });
}

export default async function StyleGuidePage() {
  const t = await getTranslations("styleguide");

  const tokens = [
    [t("tokenFont"), t("tokenFontValue")],
    [t("tokenHeadline"), t("tokenHeadlineValue")],
    [t("tokenBody"), t("tokenBodyValue")],
    [t("tokenRadius"), t("tokenRadiusValue")],
    [t("tokenPill"), t("tokenPillValue")],
  ] as const;

  return (
    <div className="mx-auto flex max-w-page flex-col gap-16 px-6 py-16 sm:py-20">
      <header className="max-w-3xl">
        <h1 className="text-headline text-navy">{t("title")}</h1>
        <p className="mt-6 text-body text-navy">{t("intro")}</p>
      </header>

      <section aria-labelledby="palette-heading" className="rounded-card border border-line bg-white p-6 sm:p-8">
        <h2 id="palette-heading" className="text-sm font-bold tracking-[0.14em] text-navy">
          {t("paletteHeading")}
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-7">
          {swatches.map((swatch) => (
            <li key={swatch.id} className="overflow-hidden rounded-card border border-line">
              <div className={`h-28 ${swatch.className}`} />
              <div className="px-3 py-3">
                <p className="font-semibold capitalize text-navy">{swatch.id}</p>
                <p className="text-sm text-ink">{swatch.hex}</p>
                <p className="mt-1 text-sm text-navy">{t(`roles.${swatch.id}`)}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-6 rounded-card bg-navy px-6 py-6">
          <p className="text-sm font-semibold text-aqua">{t("onDarkTitle")}</p>
          <p className="mt-2 max-w-xl text-base leading-relaxed text-cloud">
            {t("onDarkSample")}
          </p>
        </div>
      </section>

      <section aria-labelledby="type-heading" className="rounded-card border border-line bg-white p-6 sm:p-8">
        <h2 id="type-heading" className="text-sm font-bold tracking-[0.14em] text-navy">
          {t("typeHeading")}
        </h2>

        <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)]">
          <div className="space-y-8">
            <div>
              <p className="text-sm text-ink">{t("headlineMeta")}</p>
              <p className="mt-3 text-headline font-bold text-navy">{t("headlineSample")}</p>
            </div>
            <div>
              <p className="text-sm text-ink">{t("bodyMeta")}</p>
              <p className="mt-3 max-w-xl text-body text-navy">{t("bodySample")}</p>
            </div>
            <div>
              <p className="text-sm text-ink">{t("smallMeta")}</p>
              <p className="mt-3 text-small text-navy">{t("smallSample")}</p>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-base font-semibold text-navy">{t("buttons")}</h3>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button type="button">{t("primary")}</Button>
                <Button type="button" variant="outline">
                  {t("secondary")}
                </Button>
                <Button type="button" disabled>
                  {t("disabled")}
                </Button>
              </div>
            </div>

            <div>
              <h3 className="text-base font-semibold text-navy">{t("chips")}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                <Chip>{t("areas.ophthalmology")}</Chip>
                <Chip>{t("areas.rheumatology")}</Chip>
                <Chip>{t("areas.neurology")}</Chip>
                <Chip tone="atc">{t("atc")}</Chip>
              </div>
              <p className="mt-4 text-sm leading-6 text-ink">{t("chipNote")}</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="tokens-heading" className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-card border border-line bg-white p-6 sm:p-8">
          <h2 id="tokens-heading" className="text-sm font-bold tracking-[0.14em] text-navy">
            {t("tokensHeading")}
          </h2>
          <dl className="mt-6 divide-y divide-line">
            {tokens.map(([label, value]) => (
              <div key={label} className="flex items-baseline justify-between gap-6 py-3">
                <dt className="text-navy">{label}</dt>
                <dd className="text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <SafetyNote title={t("safetyTitle")}>
            <p>{t("safetyBody")}</p>
            <p className="mt-3 text-sm leading-6 text-ink">{t("safetyHint")}</p>
          </SafetyNote>
        </div>
      </section>
    </div>
  );
}
