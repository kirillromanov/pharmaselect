import { defineRouting } from "next-intl/routing";

/**
 * English is the only locale in this phase.
 * Unprefixed URLs stay canonical (`/about`, not `/en/about`).
 * Add a language by appending its code here, adding `messages/<code>.json`,
 * and registering that catalog in `src/i18n/request.ts`.
 * `localeDetection` stays off so a future locale is not chosen from the
 * browser language until that behavior is an explicit product decision.
 */
export const locales = ["en"] as const;

export type AppLocale = (typeof locales)[number];

export const textDirection: Record<AppLocale, "ltr" | "rtl"> = {
  en: "ltr",
};

export const routing = defineRouting({
  locales,
  defaultLocale: "en",
  localePrefix: "as-needed",
  localeDetection: false,
});
