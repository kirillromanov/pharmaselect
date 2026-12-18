/**
 * Home entry points that already exist in the app shell.
 * Patient and professional product pages are a later phase, so both
 * audiences start at the catalogue. Area tiles use the therapeutic-areas
 * index until `/therapeutic-areas/[area]` exists.
 */
export const homeRoles = [
  { key: "professionals", href: "/products" },
  { key: "patients", href: "/products" },
  { key: "authorities", href: "/quality-regulatory" },
  { key: "partners", href: "/partners" },
] as const;

export const homeAreas = [
  { key: "ophthalmology", href: "/therapeutic-areas" },
  { key: "rheumatology", href: "/therapeutic-areas" },
  { key: "neurology", href: "/therapeutic-areas" },
] as const;

export const homeNewsSlots = ["one", "two", "three"] as const;

export type HomeRoleKey = (typeof homeRoles)[number]["key"];
export type HomeAreaKey = (typeof homeAreas)[number]["key"];
