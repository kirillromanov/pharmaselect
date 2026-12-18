import "server-only";

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { hcpGateEnabledByCountry } from "@/lib/compliance";
import { routing } from "@/i18n/routing";
import type { Product } from "@/lib/types/product";

const productsDirectory = path.join(process.cwd(), "content", "products");
const placeholderPrefix = "[Placeholder:";

export { hcpGateEnabledByCountry };

/**
 * Reads mock products from `/content/products`.
 * This is the seam to replace with WPGraphQL later. Pages should call
 * these functions and should not fetch WordPress themselves.
 *
 * When a page starts calling this during render, wrap the read in
 * `use cache` and `cacheLife("hours")`.
 */
export async function getProducts(locale: string = routing.defaultLocale) {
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

  for (const file of files) {
    const filePath = path.join(productsDirectory, file);
    const raw = await readFile(filePath, "utf8");
    const parsed: unknown = JSON.parse(raw);
    assertProduct(parsed, file);
    products.push(parsed);
  }

  return products.sort((a, b) => a.name.localeCompare(b.name, locale));
}

export async function getProductBySlug(slug: string, locale?: string) {
  const products = await getProducts(locale);
  return products.find((product) => product.slug === slug) ?? null;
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

  if (typeof product.name !== "string" || typeof product.slug !== "string") {
    throw new Error(`${file} needs a name and a slug.`);
  }

  const clinical = [
    product.activeIngredient,
    product.indications,
    product.posology,
    product.contraindications,
    product.warnings,
    product.excipients,
    product.storage,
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

  for (const item of product.patient?.faq ?? []) {
    requirePlaceholder(item.question, file);
    requirePlaceholder(item.answer, file);
  }

  for (const study of product.professional?.studies ?? []) {
    requirePlaceholder(study.title, file);
    requirePlaceholder(study.summary, file);
  }
}

function requirePlaceholder(value: unknown, file: string) {
  if (typeof value !== "string" || !value.startsWith(placeholderPrefix)) {
    throw new Error(
      `${file} has clinical copy that does not start with "${placeholderPrefix}".`,
    );
  }
}
