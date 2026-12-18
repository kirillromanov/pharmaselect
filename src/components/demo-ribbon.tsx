"use client";

import { useTranslations } from "next-intl";
import {
  DEMO_RIBBON_ATTRIBUTE,
  DEMO_RIBBON_DISMISSED,
  DEMO_RIBBON_STORAGE_KEY,
} from "@/lib/demo-ribbon";

export function DemoRibbon() {
  const t = useTranslations("demoRibbon");

  function dismiss() {
    try {
      sessionStorage.setItem(DEMO_RIBBON_STORAGE_KEY, DEMO_RIBBON_DISMISSED);
    } catch {
      // The ribbon still closes for this view if storage is blocked.
    }

    document.documentElement.setAttribute(DEMO_RIBBON_ATTRIBUTE, DEMO_RIBBON_DISMISSED);
  }

  return (
    <div className="demo-ribbon border-b border-white/15 bg-navy text-cloud">
      <div className="mx-auto flex max-w-page items-start justify-between gap-4 px-6 py-3">
        <p className="text-base leading-relaxed">
          <strong className="font-bold text-aqua">{t("title")}</strong>
          <span className="sr-only">. </span>
          <span className="mt-1 block sm:mt-0 sm:ml-2 sm:inline">{t("body")}</span>
        </p>
        <button
          type="button"
          onClick={dismiss}
          className="shrink-0 rounded-full px-3 py-2 text-sm font-semibold text-aqua underline-offset-4 hover:underline"
        >
          {t("dismiss")}
        </button>
      </div>
    </div>
  );
}
