"use client";

import { useState } from "react";
import { Stethoscope } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { acknowledgeHcp } from "@/lib/acknowledge-hcp";
import { HCP_FOCUS_KEY } from "@/lib/hcp";

type HcpGateProps = {
  slug: string;
  country: string;
};

export function HcpGate({ slug, country }: HcpGateProps) {
  const t = useTranslations("product.gate");
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function confirm() {
    setPending(true);

    try {
      sessionStorage.setItem(HCP_FOCUS_KEY, "yes");
    } catch {
      // Focus stays where it is if storage is blocked.
    }

    try {
      await acknowledgeHcp();
      router.refresh();
    } catch {
      setPending(false);
    }
  }

  return (
    <section className="mx-auto w-full max-w-page px-6" aria-labelledby="hcp-gate-title">
      <div className="max-w-3xl rounded-card border border-line bg-white px-6 py-10 sm:px-10">
        <span className="flex size-12 items-center justify-center rounded-full bg-mint text-navy">
          <Stethoscope aria-hidden="true" className="size-6" />
        </span>
        <h2 id="hcp-gate-title" className="mt-6 text-[2rem] font-bold leading-headline text-navy">
          {t("title")}
        </h2>
        <p className="mt-4 text-body text-navy">{t("body")}</p>
        <p className="mt-4 text-base leading-relaxed text-ink">{t("country", { country })}</p>
        <p className="mt-2 text-base leading-relaxed text-ink">{t("remember")}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button type="button" onClick={confirm} disabled={pending}>
            {pending ? t("pending") : t("confirm")}
          </Button>
          <Button asChild variant="outline">
            <Link href={`/products/${slug}/patient`}>{t("patient")}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
