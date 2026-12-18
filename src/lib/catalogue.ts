import type { Product } from "@/lib/types/product";

export type CatalogueFilters = {
  q: string;
  area: string;
  form: string;
  country: string;
};

export type CatalogueOption = {
  value: string;
  label: string;
};

const queryKeys = ["q", "area", "form", "country"] as const;

export function slugify(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function readCatalogueFilters(
  raw: Record<string, string | string[] | undefined>,
): CatalogueFilters {
  return {
    q: single(raw.q).trim().slice(0, 120),
    area: single(raw.area),
    form: single(raw.form),
    country: single(raw.country),
  };
}

export function catalogueHref(filters: CatalogueFilters) {
  const params = new URLSearchParams();

  for (const key of queryKeys) {
    const value = filters[key].trim();

    if (value) {
      params.set(key, value);
    }
  }

  const query = params.toString();

  return query ? `/products?${query}` : "/products";
}

export function filtersAreActive(filters: CatalogueFilters) {
  return queryKeys.some((key) => filters[key].trim().length > 0);
}

export function filterProducts(
  products: Product[],
  filters: CatalogueFilters,
  areaLabel: (slug: string) => string,
  locale: string,
) {
  const query = filters.q.trim().toLocaleLowerCase(locale);

  return products.filter((product) => {
    if (filters.area && product.therapeuticArea !== filters.area) {
      return false;
    }

    if (filters.form && slugify(product.form) !== filters.form) {
      return false;
    }

    if (
      filters.country &&
      !product.markets.some((market) => slugify(market.country) === filters.country)
    ) {
      return false;
    }

    if (!query) {
      return true;
    }

    const haystack = [
      product.name,
      product.form,
      product.activeIngredient,
      product.therapeuticArea,
      areaLabel(product.therapeuticArea),
    ]
      .join("\n")
      .toLocaleLowerCase(locale);

    return haystack.includes(query);
  });
}

export function formOptions(products: Product[], locale: string): CatalogueOption[] {
  return uniqueOptions(
    products.map((product) => product.form),
    locale,
  );
}

export function countryOptions(products: Product[], locale: string): CatalogueOption[] {
  return uniqueOptions(
    products.flatMap((product) => product.markets.map((market) => market.country)),
    locale,
  );
}

export function productMeta(product: Product) {
  const strength = product.strengths.join(", ");

  return [product.activeIngredient, product.form, strength]
    .filter((part) => part.length > 0)
    .join(" · ");
}

function uniqueOptions(values: string[], locale: string): CatalogueOption[] {
  const seen = new Map<string, string>();

  for (const value of values) {
    const slug = slugify(value);

    if (slug && !seen.has(slug)) {
      seen.set(slug, value);
    }
  }

  return [...seen.entries()]
    .map(([value, label]) => ({ value, label }))
    .sort((a, b) => a.label.localeCompare(b.label, locale));
}

function single(value: string | string[] | undefined) {
  if (Array.isArray(value)) {
    return value[0] ?? "";
  }

  return value ?? "";
}
