import { therapeuticAreaSlugs, type TherapeuticAreaSlug } from "@/lib/areas";

/**
 * Home entry points.
 * Both audiences start at the catalogue. Each product card links to the
 * hub, the patient page, and the professional page.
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
