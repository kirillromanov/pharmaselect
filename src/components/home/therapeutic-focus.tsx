import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { AreaIllustration } from "@/components/area-art";
import { Link } from "@/i18n/navigation";
import { homeAreas } from "@/lib/home";

export async function TherapeuticFocus() {
  const t = await getTranslations("home.areas");
  const areas = await getTranslations("areas");

  return (
    <section aria-labelledby="home-areas-title" className="mx-auto max-w-page px-6 py-16 sm:py-24">
      <div className="max-w-2xl">
        <h2
          id="home-areas-title"
          className="text-balance text-[2rem] font-bold leading-headline text-navy sm:text-[2.5rem]"
        >
          {t("title")}
        </h2>
        <p className="mt-4 text-body text-navy">{t("intro")}</p>
      </div>

      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {homeAreas.map((area) => (
          <li key={area.key} className="scroll-reveal">
            <Link
              href={area.href}
              className="home-card flex h-full flex-col overflow-hidden rounded-card border border-line bg-white no-underline"
            >
              <div className="h-40 bg-navy">
                <AreaIllustration area={area.key} />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold leading-snug text-navy">
                  {areas(`${area.key}.title`)}
                </h3>
                <p className="mt-3 flex-1 text-base leading-relaxed text-navy">
                  {areas(`${area.key}.body`)}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-base font-semibold text-teal">
                  {t("link")}
                  <ArrowRight aria-hidden="true" className="home-arrow size-4" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
