import { getTranslations } from "next-intl/server";

const figures = [
  { value: "countriesValue", label: "countriesLabel" },
  { value: "populationValue", label: "populationLabel" },
  { value: "areasValue", label: "areasLabel" },
  { value: "hqValue", label: "hqLabel" },
] as const;

export async function StatsBand() {
  const t = await getTranslations("home.stats");

  return (
    <section aria-labelledby="home-stats-title" className="bg-navy text-cloud">
      <div className="mx-auto max-w-page px-6 py-14 sm:py-16">
        <h2 id="home-stats-title" className="sr-only">
          {t("title")}
        </h2>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {figures.map((figure) => (
            <div key={figure.label} className="flex flex-col">
              <dt className="order-2 mt-3 max-w-[16rem] text-base leading-snug text-cloud">
                {t(figure.label)}
              </dt>
              <dd className="order-1 text-4xl font-bold leading-none text-aqua sm:text-5xl">
                {t(figure.value)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
