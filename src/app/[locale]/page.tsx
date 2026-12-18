import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export default async function HomePage() {
  const t = await getTranslations("shell");

  return (
    <div className="mx-auto grid max-w-page items-center gap-12 px-6 py-16 sm:py-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:py-28">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold text-ink">{t("eyebrow")}</p>
        <h1 className="mt-4 text-headline text-navy">{t("title")}</h1>
        <p className="mt-6 text-body text-navy">{t("body")}</p>
        <div className="mt-8">
          <Button asChild>
            <Link href="/styleguide">{t("cta")}</Link>
          </Button>
        </div>
      </div>

      <div className="relative min-h-80 overflow-hidden rounded-card bg-navy">
        <div
          aria-hidden="true"
          className="absolute -left-8 -top-10 h-48 w-48 rounded-full bg-teal blur-2xl"
        />
        <div
          aria-hidden="true"
          className="absolute right-0 top-8 h-44 w-44 rounded-full bg-aqua/80 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-1/4 h-36 w-56 rounded-full bg-mint/30 blur-2xl"
        />
        <div className="relative flex min-h-80 flex-col justify-end p-8 sm:p-10">
          <p className="text-sm font-semibold text-aqua">{t("panelTitle")}</p>
          <p className="mt-3 max-w-sm text-base leading-relaxed text-cloud">
            {t("panelBody")}
          </p>
        </div>
      </div>
    </div>
  );
}
