import { getTranslations } from "next-intl/server";
import { BrandMark } from "@/components/brand-mark";
import { CookieSettingsButton } from "@/components/cookie-settings-button";
import { Link } from "@/i18n/navigation";
import { footerColumns } from "@/lib/routes";

export async function SiteFooter() {
  const t = await getTranslations("footer");
  const nav = await getTranslations("nav");
  const brand = await getTranslations("brand");
  return (
    <footer className="border-t-4 border-aqua bg-navy text-cloud">
      <div className="mx-auto grid max-w-page gap-12 px-6 py-16 md:grid-cols-[minmax(0,1.3fr)_minmax(0,2fr)]">
        <div className="max-w-sm">
          <Link
            href="/"
            className="inline-flex items-center gap-3"
            aria-label={brand("home")}
          >
            <BrandMark variant="dark" className="size-9" />
            <span className="text-[1.05rem] font-semibold tracking-[0.14em]">
              {brand("wordmark")}
            </span>
          </Link>
          <p className="mt-4 text-aqua">{t("location")}</p>
          <p className="mt-4 text-base leading-relaxed text-cloud">{t("blurb")}</p>
        </div>

        <div className="grid gap-10 sm:grid-cols-3">
          {footerColumns.map((column) => (
            <nav key={column.titleKey} aria-label={t(column.titleKey)}>
              <h2 className="text-sm font-bold text-aqua">
                {t(column.titleKey)}
              </h2>
              <ul className="mt-4 space-y-3">
                {column.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-base text-cloud underline-offset-4 hover:text-aqua hover:underline"
                    >
                      {nav(item.key)}
                    </Link>
                  </li>
                ))}
                {column.titleKey === "legal" ? (
                  <li>
                    <CookieSettingsButton className="text-left text-base text-cloud underline-offset-4 hover:text-aqua hover:underline" />
                  </li>
                ) : null}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-page flex-col gap-3 px-6 py-6 text-sm leading-6 sm:flex-row sm:items-center sm:justify-between">
          <p>{t("rights")}</p>
          <Link
            href="/styleguide"
            className="text-aqua underline-offset-4 hover:underline"
          >
            {t("styleguide")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
