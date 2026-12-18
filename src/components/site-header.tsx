"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { BrandMark } from "@/components/brand-mark";
import { PrimaryLinks } from "@/components/primary-links";
import { Button } from "@/components/ui/button";
import { Link, usePathname } from "@/i18n/navigation";
import { contactNav } from "@/lib/routes";

export function SiteHeader() {
  const t = useTranslations("nav");
  const brand = useTranslations("brand");
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const labels = {
    about: t("about"),
    products: t("products"),
    therapeuticAreas: t("therapeuticAreas"),
    partners: t("partners"),
    quality: t("quality"),
    news: t("news"),
  } as const;

  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 80rem)");
    const closeOnDesktop = () => {
      if (media.matches) {
        dialogRef.current?.close();
      }
    };

    media.addEventListener("change", closeOnDesktop);
    return () => media.removeEventListener("change", closeOnDesktop);
  }, []);

  function openMenu() {
    dialogRef.current?.showModal();
    setOpen(true);
  }

  function closeMenu() {
    dialogRef.current?.close();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="mx-auto flex h-20 max-w-page items-center gap-6 px-6">
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label={brand("home")}
        >
          <BrandMark className="size-9" />
          <span className="text-[1.05rem] font-semibold tracking-[0.14em] text-navy">
            {brand("wordmark")}
          </span>
        </Link>

        <nav aria-label={t("primary")} className="ml-auto hidden xl:block">
          <PrimaryLinks
            labels={labels}
            currentPath={pathname}
            className="flex items-center gap-6"
          />
        </nav>

        <div className="ml-auto flex items-center gap-3 xl:ml-0">
          <Button asChild className="hidden sm:inline-flex">
            <Link href={contactNav.href}>{t(contactNav.key)}</Link>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={openMenu}
          >
            {t("openMenu")}
          </Button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        id="mobile-nav"
        aria-labelledby="mobile-nav-title"
        className="nav-dialog"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            closeMenu();
          }
        }}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-line px-6 py-5">
            <p id="mobile-nav-title" className="font-semibold text-navy">
              {t("menu")}
            </p>
            <Button type="button" variant="outline" size="sm" onClick={closeMenu}>
              {t("closeMenu")}
            </Button>
          </div>
          <nav aria-label={t("primary")} className="px-6 py-6">
            <PrimaryLinks
              labels={labels}
              currentPath={pathname}
              className="flex flex-col gap-4"
              linkClassName="text-lg"
            />
          </nav>
          <div className="mt-auto border-t border-line px-6 py-6 sm:hidden">
            <Button asChild className="w-full">
              <Link href={contactNav.href} onClick={closeMenu}>
                {t(contactNav.key)}
              </Link>
            </Button>
          </div>
        </div>
      </dialog>
    </header>
  );
}
