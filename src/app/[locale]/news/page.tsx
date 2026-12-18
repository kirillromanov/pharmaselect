import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { PageShell } from "@/components/page-shell";
import { Link } from "@/i18n/navigation";
import { assertLocale } from "@/i18n/locale";
import { getNews } from "@/lib/cms";
import { pageMetadata } from "@/lib/page-meta";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: assertLocale(locale), namespace: "pages.news" });

  return pageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/news",
  });
}

export default async function NewsPage() {
  const t = await getTranslations("pages.news");
  const articles = await getNews();

  return (
    <PageShell eyebrow={t("eyebrow")} title={t("title")} lede={t("lede")}>
      {articles.length === 0 ? (
        <p>{t("empty")}</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {articles.map((article) => (
            <li key={article.slug} className="rounded-card border border-line bg-white p-6">
              <p className="text-sm font-semibold text-teal">{article.dateLabel}</p>
              <h2 className="mt-3 text-xl font-bold leading-snug text-navy">
                <Link
                  href={`/news/${article.slug}`}
                  className="text-navy underline decoration-transparent underline-offset-4 hover:decoration-teal"
                >
                  {article.title}
                </Link>
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink">{article.summary}</p>
              <p className="mt-4">
                <Link
                  href={`/news/${article.slug}`}
                  className="font-semibold text-teal underline decoration-teal/40 underline-offset-4 hover:decoration-teal"
                >
                  {t("read")}
                </Link>
              </p>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  );
}
