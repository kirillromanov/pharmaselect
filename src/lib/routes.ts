export const primaryNav = [
  { href: "/about", key: "about" },
  { href: "/products", key: "products" },
  { href: "/therapeutic-areas", key: "therapeuticAreas" },
  { href: "/partners", key: "partners" },
  { href: "/quality-regulatory", key: "quality" },
  { href: "/news", key: "news" },
] as const;

export const contactNav = { href: "/contact", key: "contact" } as const;

export const footerColumns = [
  {
    titleKey: "company",
    items: [
      { href: "/about", key: "about" },
      { href: "/careers", key: "careers" },
      { href: "/news", key: "news" },
      { href: "/contact", key: "contact" },
    ],
  },
  {
    titleKey: "explore",
    items: [
      { href: "/products", key: "products" },
      { href: "/therapeutic-areas", key: "therapeuticAreas" },
      { href: "/partners", key: "partners" },
      { href: "/quality-regulatory", key: "quality" },
    ],
  },
  {
    titleKey: "legal",
    items: [
      { href: "/privacy", key: "privacy" },
      { href: "/imprint", key: "imprint" },
      { href: "/disclaimer", key: "disclaimer" },
    ],
  },
] as const;

/** Paths that exist in this phase. Later phases add product and area URLs. */
export const publicPaths = [
  "/",
  "/styleguide",
  "/about",
  "/products",
  "/therapeutic-areas",
  "/partners",
  "/quality-regulatory",
  "/news",
  "/careers",
  "/contact",
  "/privacy",
  "/imprint",
  "/disclaimer",
] as const;

export function isCurrentPath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}
