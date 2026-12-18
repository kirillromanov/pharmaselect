import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export async function HomeHero() {
  const t = await getTranslations("home.hero");
  const visual = await getTranslations("home.visual");

  return (
    <section
      aria-labelledby="home-hero-title"
      className="mx-auto grid max-w-page items-center gap-12 px-6 py-16 sm:py-24 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-16"
    >
      <div className="max-w-xl">
        <p className="text-sm font-semibold text-teal">{t("eyebrow")}</p>
        <h1 id="home-hero-title" className="mt-4 text-balance text-headline text-navy">
          {t("title")}
        </h1>
        <p className="mt-6 text-body text-navy">{t("body")}</p>
        <p className="mt-4 text-small text-ink">{t("note")}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild>
            <Link href="/products">{t("explore")}</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/partners">{t("partner")}</Link>
          </Button>
        </div>
      </div>

      <div className="relative">
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-card bg-navy">
          <div className="home-drift absolute -left-8 top-8 h-52 w-52 rounded-full bg-teal blur-2xl" />
          <div className="home-drift absolute -right-8 top-0 h-48 w-48 rounded-full bg-aqua/80 blur-2xl [animation-delay:-5s]" />
          <div className="home-scroll-drift absolute bottom-0 left-1/4 h-40 w-64 rounded-full bg-mint/30 blur-2xl" />
        </div>
        <ul className="relative flex min-h-80 flex-col justify-between p-6 sm:min-h-[26rem] sm:p-8">
          <li className="home-float w-fit rounded-[1.25rem] border border-white bg-white px-5 py-4 shadow-[0_16px_40px_rgb(21_54_74/0.22)]">
            <p className="text-3xl font-bold leading-none text-navy">{visual("countriesValue")}</p>
            <p className="mt-2 text-sm font-semibold text-ink">{visual("countriesLabel")}</p>
          </li>
          <li className="home-float-late ml-auto w-fit rounded-[1.25rem] border border-white bg-white px-5 py-4 shadow-[0_16px_40px_rgb(21_54_74/0.22)]">
            <p className="text-3xl font-bold leading-none text-navy">{visual("reachValue")}</p>
            <p className="mt-2 text-sm font-semibold text-ink">{visual("reachLabel")}</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
