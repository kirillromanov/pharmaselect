"use client";

import { useEffect } from "react";
import {
  CONSENT_CHOICE_EVENT,
  CONSENT_STORAGE_KEY,
  type ConsentChoice,
} from "@/lib/consent";

export const ANALYTICS_SCRIPT_ID = "pharmaselect-analytics";

declare global {
  interface Window {
    __pharmaselectAnalytics?: {
      id: string;
      queue: unknown[];
    };
  }
}

/**
 * Provider-agnostic analytics hook.
 *
 * `useAnalytics` inserts a script only after the visitor chooses Accept
 * and `NEXT_PUBLIC_ANALYTICS_ID` is set. Essential only removes it.
 * Nothing is inserted on the server, and nothing is inserted before a choice.
 *
 * `analyticsEndpoint` is the only place a vendor URL belongs. It returns
 * null until a provider is chosen, so the hook stays inline and makes
 * no network request.
 */
export function configuredAnalyticsId() {
  const value = process.env.NEXT_PUBLIC_ANALYTICS_ID;

  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function shouldLoadAnalytics(
  choice: string | null,
  id: string | null,
): id is string {
  return choice === "all" && id !== null;
}

/** Return a provider script URL for this id, or null to make no network request. */
export function analyticsEndpoint(id: string): string | null {
  void id;
  return null;
}

export function mountAnalytics(id: string) {
  if (typeof document === "undefined" || document.getElementById(ANALYTICS_SCRIPT_ID)) {
    return;
  }

  const script = document.createElement("script");
  script.id = ANALYTICS_SCRIPT_ID;
  script.async = true;
  script.dataset.analyticsHook = "pharmaselect";

  const endpoint = analyticsEndpoint(id);

  if (endpoint) {
    script.src = endpoint;
  } else {
    script.textContent = `window.__pharmaselectAnalytics=${JSON.stringify({ id, queue: [] })};`;
  }

  document.head.appendChild(script);
}

export function unmountAnalytics() {
  if (typeof document === "undefined") {
    return;
  }

  document.getElementById(ANALYTICS_SCRIPT_ID)?.remove();

  if (typeof window !== "undefined") {
    delete window.__pharmaselectAnalytics;
  }
}

function readChoice() {
  try {
    return localStorage.getItem(CONSENT_STORAGE_KEY);
  } catch {
    return null;
  }
}

function applyAnalytics(choice: string | null) {
  const id = configuredAnalyticsId();

  if (shouldLoadAnalytics(choice, id)) {
    mountAnalytics(id);
    return;
  }

  unmountAnalytics();
}

export function useAnalytics() {
  useEffect(() => {
    applyAnalytics(readChoice());

    function onChoice(event: Event) {
      const detail = (event as CustomEvent<ConsentChoice>).detail;
      applyAnalytics(typeof detail === "string" ? detail : null);
    }

    window.addEventListener(CONSENT_CHOICE_EVENT, onChoice);
    return () => window.removeEventListener(CONSENT_CHOICE_EVENT, onChoice);
  }, []);
}
