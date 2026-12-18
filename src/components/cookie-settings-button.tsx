"use client";

import { useTranslations } from "next-intl";
import { CONSENT_SETTINGS_EVENT } from "@/lib/consent";

type CookieSettingsButtonProps = {
  className?: string;
};

export function CookieSettingsButton({ className }: CookieSettingsButtonProps) {
  const t = useTranslations("footer");

  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        window.dispatchEvent(new Event(CONSENT_SETTINGS_EVENT));
      }}
    >
      {t("cookieSettings")}
    </button>
  );
}
