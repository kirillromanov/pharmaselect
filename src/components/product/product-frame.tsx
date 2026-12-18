import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { isTherapeuticAreaSlug } from "@/lib/areas";
import { formatRevisionDate } from "@/lib/revision";
import type { Product } from "@/lib/types/product";

const crumbLink =
  "font-semibold text-teal underline decoration-teal/40 underline-offset-4 hover:decoration-teal";

export async function ProductFallback() {
  const t = await getTranslations("product");

  return (
    <p className="mx-auto w-full max-w-page px-6 py-16 text-body text-navy sm:py-24" role="status">
      {t("loading")}
    </p>
  );
}

export async function ProductBreadcrumbs({
  product,
  current,
}: {
  product: Product;
  current: boolean;
}) {
  if (!isTherapeuticAreaSlug(product.therapeuticArea)) {
    return null;
  }

  const t = await getTranslations("product");
  const areas = await getTranslations("areas");
  const areaLabel = areas(`${product.therapeuticArea}.title`);

  return (
    <nav aria-label={t("breadcrumb")}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink">
        <li>
          <Link href="/products" className={crumbLink}>
            {t("products")}
          </Link>
        </li>
        <li aria-hidden="true">&gt;</li>
        <li>
          <Link href={`/therapeutic-areas/${product.therapeuticArea}`} className={crumbLink}>
            {areaLabel}
          </Link>
        </li>
        <li aria-hidden="true">&gt;</li>
        <li>
          {current ? (
            <span aria-current="page" className="font-semibold text-navy">
              {product.name}
            </span>
          ) : (
            <Link href={`/products/${product.slug}`} className={crumbLink}>
              {product.name}
            </Link>
          )}
        </li>
      </ol>
    </nav>
  );
}

export async function ViewSwitch({
  slug,
  current,
}: {
  slug: string;
  current: "hub" | "patient" | "professional";
}) {
  const t = await getTranslations("product");

  return (
    <div
      role="group"
      aria-label={t("chooseView")}
      className="inline-flex flex-wrap gap-1 rounded-full border border-line bg-white p-1"
    >
      <SwitchItem href={`/products/${slug}/patient`} current={current === "patient"}>
        {t("patientView")}
      </SwitchItem>
      <SwitchItem href={`/products/${slug}/professional`} current={current === "professional"}>
        {t("professionalView")}
      </SwitchItem>
    </div>
  );
}

function SwitchItem({
  href,
  current,
  children,
}: {
  href: string;
  current: boolean;
  children: string;
}) {
  if (current) {
    return (
      <span
        aria-current="page"
        className="inline-flex h-11 items-center rounded-full bg-navy px-4 text-sm font-semibold text-white"
      >
        {children}
      </span>
    );
  }

  return (
    <Link
      href={href}
      className="inline-flex h-11 items-center rounded-full px-4 text-sm font-semibold text-navy no-underline transition-colors hover:bg-mint"
    >
      {children}
    </Link>
  );
}

export async function ProductRecord({ product }: { product: Product }) {
  const t = await getTranslations("product");
  const locale = await getLocale();
  const revision = formatRevisionDate(product.revisionDate, locale);

  return (
    <footer className="mt-12 border-t border-line pt-6">
      <p className="text-base leading-relaxed text-navy">{t("disclaimer")}</p>
      <p className="mt-3">
        <Link href="/disclaimer" className={crumbLink}>
          {t("disclaimerLink")}
        </Link>
      </p>
      <p className="mt-4 text-sm text-ink">
        <span className="font-semibold">{t("reviewedLabel")} </span>
        {revision.dateTime ? (
          <time dateTime={revision.dateTime}>{revision.text}</time>
        ) : (
          revision.text
        )}
      </p>
      <p className="text-sm text-ink">
        <span className="font-semibold">{t("versionLabel")} </span>
        {product.version}
      </p>
    </footer>
  );
}
