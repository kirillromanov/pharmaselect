"use client";

import { useEffect, useRef } from "react";
import { HCP_FOCUS_KEY } from "@/lib/hcp";

/** Moves focus to the dossier only after the gate has just been confirmed. */
export function DossierStart() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(HCP_FOCUS_KEY) !== "yes") {
        return;
      }

      sessionStorage.removeItem(HCP_FOCUS_KEY);
    } catch {
      return;
    }

    ref.current?.focus();
  }, []);

  return <div ref={ref} id="professional-dossier" tabIndex={-1} className="outline-none" />;
}
