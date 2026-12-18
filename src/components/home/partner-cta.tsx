import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export async function PartnerCta() {
  const t = await getTranslations("home.partner");

  return (
    <section aria-labelledby="home-partner-title" className="mx-auto max-w-page px-6 pb-16 sm:pb-24">
      <div className="rounded-card bg-navy px-6 py-12 sm:px-12 sm:py-16">
        <h2
          id="home-partner-title"
          className="max-w-xl text-balance text-[2rem] font-bold leading-headline text-white sm:text-[2.5rem]"
        >
          {t("title")}
        </h2>
        <p className="mt-4 max-w-2xl text-body text-cloud">{t("body")}</p>
        <p className="mt-4 max-w-2xl text-small text-aqua">{t("note")}</p>
        <div className="mt-8">
          <Button asChild>
            <Link href="/partners">{t("cta")}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
