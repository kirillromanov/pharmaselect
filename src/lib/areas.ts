/**
 * Therapeutic areas for the demo. Product records point at these slugs.
 * Labels live in `messages/en.json` under `areas`.
 */
export const therapeuticAreaSlugs = [
  "ophthalmology",
  "rheumatology",
  "neurology",
] as const;

export type TherapeuticAreaSlug = (typeof therapeuticAreaSlugs)[number];

export type TherapeuticArea = {
  slug: TherapeuticAreaSlug;
  productCount: number;
};

export function isTherapeuticAreaSlug(value: string): value is TherapeuticAreaSlug {
  return (therapeuticAreaSlugs as readonly string[]).includes(value);
}
