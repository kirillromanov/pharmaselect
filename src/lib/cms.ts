import "server-only";

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";
import { hcpGateEnabledByCountry } from "@/lib/compliance";
import {
  isTherapeuticAreaSlug,
  therapeuticAreaSlugs,
  type TherapeuticArea,
} from "@/lib/areas";
import { routing } from "@/i18n/routing";
import type { NewsArticle } from "@/lib/types/news";
import type { Product } from "@/lib/types/product";

const productsDirectory = path.join(process.cwd(), "content", "products");
const newsDirectory = path.join(process.cwd(), "content", "news");
const placeholderPrefix = "[Placeholder:";

export { hcpGateEnabledByCountry };

/**
 * Content access for the demo. This file is the only reader of `/content`.
 * Pages call `getProducts`, `getProduct`, and `getAreas` and do not read
 * files or talk to WordPress themselves.
 *
 * Swap the body of `getProducts` for WPGraphQL later and keep the cache
 * around that call. `getProduct` and `getAreas` stay derived from it until
 * a single-product query needs its own cached function.
 */
export async function getProducts(locale: string = routing.defaultLocale) {
  "use cache";
  cacheLife("hours");

  let entries: string[] = [];

  try {
    entries = await readdir(productsDirectory);
  } catch (error) {
    if (isMissingDirectory(error)) {
      return [];
    }

    throw error;
  }

  const files = entries.filter((name) => name.endsWith(".json")).sort();
  const products: Product[] = [];
  const slugs = new Set<string>();

  for (const file of files) {
    const filePath = path.join(productsDirectory, file);
    const raw = await readFile(filePath, "utf8");
    const parsed: unknown = JSON.parse(raw);
    assertProduct(parsed, file);

    if (slugs.has(parsed.slug)) {
      throw new Error(`${file} reuses the slug "${parsed.slug}".`);
    }

    slugs.add(parsed.slug);
    products.push(parsed);
  }

  return products.sort((a, b) => a.name.localeCompare(b.name, locale));
}

export async function getProduct(slug: string, locale: string = routing.defaultLocale) {
  const products = await getProducts(locale);
  return products.find((product) => product.slug === slug) ?? null;
}

export async function getAreas(locale: string = routing.defaultLocale): Promise<TherapeuticArea[]> {
  const products = await getProducts(locale);

  return therapeuticAreaSlugs.map((slug) => ({
    slug,
    productCount: products.filter((product) => product.therapeuticArea === slug).length,
  }));
}

export async function getNews(locale: string = routing.defaultLocale) {
  "use cache";
  cacheLife("hours");

  let entries: string[] = [];

  try {
    entries = await readdir(newsDirectory);
  } catch (error) {
    if (isMissingDirectory(error)) {
      return [];
    }

    throw error;
  }

  const files = entries.filter((name) => name.endsWith(".json")).sort();
  const articles: NewsArticle[] = [];
  const slugs = new Set<string>();

  for (const file of files) {
    const filePath = path.join(newsDirectory, file);
    const raw = await readFile(filePath, "utf8");
    const parsed: unknown = JSON.parse(raw);
    assertNews(parsed, file);

    if (slugs.has(parsed.slug)) {
      throw new Error(`${file} reuses the news slug "${parsed.slug}".`);
    }

    slugs.add(parsed.slug);
    articles.push(parsed);
  }

  return articles.sort((a, b) => a.slug.localeCompare(b.slug, locale));
}

export async function getNewsArticle(slug: string, locale: string = routing.defaultLocale) {
  const articles = await getNews(locale);
  return articles.find((article) => article.slug === slug) ?? null;
}

function isMissingDirectory(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === "ENOENT"
  );
}

function assertProduct(value: unknown, file: string): asserts value is Product {
  if (!value || typeof value !== "object") {
    throw new Error(`${file} is not a product object.`);
  }

  const product = value as Product;

  if (typeof product.name !== "string" || product.name.length === 0) {
    throw new Error(`${file} needs a name.`);
  }

  if (typeof product.slug !== "string" || product.slug.length === 0) {
    throw new Error(`${file} needs a slug.`);
  }

  if (!isTherapeuticAreaSlug(product.therapeuticArea)) {
    throw new Error(`${file} has an unknown therapeutic area.`);
  }

  if (typeof product.form !== "string" || product.form.length === 0) {
    throw new Error(`${file} needs a form.`);
  }

  if (!Array.isArray(product.strengths) || !Array.isArray(product.packSizes)) {
    throw new Error(`${file} needs strengths and pack sizes.`);
  }

  if (!Array.isArray(product.markets)) {
    throw new Error(`${file} needs a markets array.`);
  }

  const clinical = [
    product.activeIngredient,
    product.atc,
    product.category,
    product.route,
    product.indications,
    product.posology,
    product.contraindications,
    product.warnings,
    product.excipients,
    product.storage,
    product.retestPeriod,
    product.approvalType,
    product.patient?.summary,
    product.patient?.howToTake,
    product.patient?.safety,
    product.professional?.mechanism,
    product.professional?.medInfoContact,
  ];

  for (const entry of clinical) {
    requirePlaceholder(entry, file);
  }

  for (const strength of product.strengths) {
    requirePlaceholder(strength, file);
  }

  for (const pack of product.packSizes) {
    requirePlaceholder(pack, file);
  }

  for (const market of product.markets) {
    if (!market || typeof market.country !== "string" || market.country.length === 0) {
      throw new Error(`${file} has a market without a country.`);
    }

    requirePlaceholder(market.status, file);
  }

  for (const item of product.patient?.faq ?? []) {
    requirePlaceholder(item.question, file);
    requirePlaceholder(item.answer, file);
  }

  for (const study of product.professional?.studies ?? []) {
    requirePlaceholder(study.title, file);
    requirePlaceholder(study.summary, file);
    requirePlaceholder(study.citation, file);
  }

  for (const reference of product.professional?.references ?? []) {
    requirePlaceholder(reference.title, file);
    requirePlaceholder(reference.citation, file);
  }
}

function assertNews(value: unknown, file: string): asserts value is NewsArticle {
  if (!value || typeof value !== "object") {
    throw new Error(`${file} is not a news article.`);
  }

  const article = value as NewsArticle;

  if (typeof article.slug !== "string" || !/^[a-z0-9-]+$/.test(article.slug)) {
    throw new Error(`${file} needs a news slug.`);
  }

  requirePlaceholder(article.dateLabel, file);
  requirePlaceholder(article.title, file);
  requirePlaceholder(article.summary, file);

  if (!Array.isArray(article.body) || article.body.length === 0) {
    throw new Error(`${file} needs a body.`);
  }

  for (const paragraph of article.body) {
    requirePlaceholder(paragraph, file);
  }
}

function requirePlaceholder(value: unknown, file: string) {
  if (typeof value !== "string" || !value.startsWith(placeholderPrefix)) {
    throw new Error(
      `${file} has clinical copy that does not start with "${placeholderPrefix}".`,
    );
  }
}
