"use client";

import { useAnalytics } from "@/lib/analytics";

/** Mounts the analytics hook. Renders nothing, including no script tag. */
export function AnalyticsLoader() {
  useAnalytics();
  return null;
}
