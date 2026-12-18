import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { homeAreas, type HomeAreaKey } from "@/lib/home";

const areaArt: Record<HomeAreaKey, string> = {
  ophthalmology:
    "home-scroll-drift absolute -right-8 -top-10 h-36 w-36 rounded-full bg-aqua blur-2xl",
  rheumatology:
    "home-scroll-drift absolute -left-8 top-2 h-32 w-32 rounded-full bg-teal blur-2xl",
  neurology:
    "home-scroll-drift absolute bottom-0 right-6 h-28 w-40 rounded-full bg-mint/40 blur-2xl",
};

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
          <li key={area.key}>
            <Link
              href={area.href}
              className="home-card flex h-full flex-col overflow-hidden rounded-card border border-line bg-white no-underline"
            >
              <div aria-hidden="true" className="relative h-36 bg-navy">
                <div className={areaArt[area.key]} />
                <div className="absolute -left-6 bottom-0 h-20 w-24 rounded-full bg-teal/80 blur-xl" />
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
