"use server";

import { cookies } from "next/headers";
import { HCP_ACKNOWLEDGED, HCP_COOKIE } from "@/lib/hcp";

/** Records the professional-gate confirmation. The dossier is rendered only after this cookie is present. */
export async function acknowledgeHcp() {
  const store = await cookies();

  store.set(HCP_COOKIE, HCP_ACKNOWLEDGED, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
}
