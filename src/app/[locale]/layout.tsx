import type { Metadata } from "next";
import { Source_Sans_3 } from "next/font/google";
import { hasLocale } from "next-intl";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import Script from "next/script";
import { Suspense } from "react";
import { AnalyticsLoader } from "@/components/analytics-loader";
import { CookieBanner } from "@/components/cookie-banner";
import { DemoRibbon } from "@/components/demo-ribbon";
import { OrganizationJsonLd } from "@/components/organization-json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SiteHeaderFallback } from "@/components/site-header-fallback";
import { CONSENT_ATTRIBUTE, CONSENT_STORAGE_KEY } from "@/lib/consent";
import {
  DEMO_RIBBON_ATTRIBUTE,
  DEMO_RIBBON_DISMISSED,
  DEMO_RIBBON_STORAGE_KEY,
} from "@/lib/demo-ribbon";
import { socialImage } from "@/lib/page-meta";
import { getSiteUrl } from "@/lib/site";
import { routing, textDirection } from "@/i18n/routing";
import "../globals.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-source-sans",
});

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: "meta" });
  const image = socialImage();

  return {
    metadataBase: getSiteUrl(),
    title: {
      default: t("title"),
      template: t("titleTemplate"),
    },
    description: t("description"),
    openGraph: {
      type: "website",
      siteName: t("title"),
      locale: "en_GB",
      description: t("description"),
      images: [{ url: image, width: 1200, height: 630, alt: "Pharmaselect, Vienna" }],
    },
    twitter: {
      card: "summary_large_image",
      images: [{ url: image, width: 1200, height: 630, alt: "Pharmaselect, Vienna" }],
    },
    icons: {
      icon: "/icon.svg",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "a11y" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const brand = await getTranslations({ locale, namespace: "brand" });
  const labels = {
    about: nav("about"),
    products: nav("products"),
    therapeuticAreas: nav("therapeuticAreas"),
    partners: nav("partners"),
    quality: nav("quality"),
    news: nav("news"),
  };

  return (
    <html
      lang={locale}
      dir={textDirection[locale]}
      className={`${sourceSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-cloud text-navy">
        <Script id="cookie-choice" strategy="beforeInteractive">
          {`try{if(localStorage.getItem(${JSON.stringify(CONSENT_STORAGE_KEY)})){document.documentElement.setAttribute(${JSON.stringify(CONSENT_ATTRIBUTE)},"set")}}catch(e){}`}
        </Script>
        <Script id="demo-ribbon" strategy="beforeInteractive">
          {`try{if(sessionStorage.getItem(${JSON.stringify(DEMO_RIBBON_STORAGE_KEY)})===${JSON.stringify(DEMO_RIBBON_DISMISSED)}){document.documentElement.setAttribute(${JSON.stringify(DEMO_RIBBON_ATTRIBUTE)},${JSON.stringify(DEMO_RIBBON_DISMISSED)})}}catch(e){}`}
        </Script>
        <NextIntlClientProvider>
          <OrganizationJsonLd />
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-3 focus:text-navy focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-teal"
          >
            {t("skip")}
          </a>
          <DemoRibbon />
          <Suspense
            fallback={
              <SiteHeaderFallback
                homeLabel={brand("home")}
                wordmark={brand("wordmark")}
                primaryLabel={nav("primary")}
                contactLabel={nav("contact")}
                labels={labels}
              />
            }
          >
            <SiteHeader />
          </Suspense>
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <CookieBanner />
          <AnalyticsLoader />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
