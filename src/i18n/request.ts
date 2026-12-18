import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import { locale as getLocaleParam } from "next/root-params";
import en from "../../messages/en.json";
import { routing, type AppLocale } from "./routing";

const messages = {
  en,
} satisfies Record<AppLocale, typeof en>;

export default getRequestConfig(async ({ locale }) => {
  let resolved: string | undefined = locale;

  if (!resolved) {
    resolved = await getLocaleParam();
  }

  if (!hasLocale(routing.locales, resolved)) {
    notFound();
  }

  return {
    locale: resolved,
    messages: messages[resolved],
  };
});
