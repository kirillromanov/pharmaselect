"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  CONSENT_ATTRIBUTE,
  CONSENT_CHOICE_EVENT,
  CONSENT_SETTINGS_EVENT,
  CONSENT_STORAGE_KEY,
  type ConsentChoice,
} from "@/lib/consent";

export function CookieBanner() {
  const t = useTranslations("cookie");

  useEffect(() => {
    function openSettings() {
      document.documentElement.removeAttribute(CONSENT_ATTRIBUTE);
      document.getElementById("cookie-essential")?.focus();
    }

    window.addEventListener(CONSENT_SETTINGS_EVENT, openSettings);
    return () => window.removeEventListener(CONSENT_SETTINGS_EVENT, openSettings);
  }, []);

  function choose(value: ConsentChoice) {
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, value);
    } catch {
      // The notice still closes if storage is blocked.
    }

    document.documentElement.setAttribute(CONSENT_ATTRIBUTE, "set");
    window.dispatchEvent(new CustomEvent<ConsentChoice>(CONSENT_CHOICE_EVENT, { detail: value }));
  }

  return (
    <div className="cookie-banner fixed inset-x-0 bottom-0 z-40 px-4 pb-4 sm:px-6 sm:pb-6">
      <section
        aria-labelledby="cookie-title"
        className="mx-auto flex max-w-page flex-col gap-4 rounded-card border border-line bg-white px-5 py-5 shadow-[0_16px_40px_rgb(21_54_74/0.12)] sm:flex-row sm:items-end sm:justify-between sm:px-6"
      >
        <div className="max-w-3xl">
          <h2 id="cookie-title" className="text-base font-bold text-navy">
            {t("title")}
          </h2>
          <p className="mt-2 text-base leading-relaxed text-navy">{t("body")}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <Button id="cookie-essential" type="button" variant="outline" onClick={() => choose("essential")}>
            {t("essential")}
          </Button>
          <Button type="button" onClick={() => choose("all")}>
            {t("accept")}
          </Button>
        </div>
      </section>
    </div>
  );
}
