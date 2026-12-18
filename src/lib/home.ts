import { therapeuticAreaSlugs, type TherapeuticAreaSlug } from "@/lib/areas";

/**
 * Home entry points.
 * Patient and professional product pages are a later phase, so both
 * audiences start at the catalogue. Area tiles open that area's products.
 */
export const homeRoles = [
  { key: "professionals", href: "/products" },
  { key: "patients", href: "/products" },
  { key: "authorities", href: "/quality-regulatory" },
  { key: "partners", href: "/partners" },
] as const;

export const homeAreas = therapeuticAreaSlugs.map((key) => ({
  key,
  href: `/therapeutic-areas/${key}` as const,
}));

export const homeNewsSlots = ["one", "two", "three"] as const;

export type HomeRoleKey = (typeof homeRoles)[number]["key"];
export type HomeAreaKey = TherapeuticAreaSlug;
