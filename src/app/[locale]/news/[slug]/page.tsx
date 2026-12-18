import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { Link } from "@/i18n/navigation";
import { assertLocale } from "@/i18n/locale";
import { getNews, getNewsArticle } from "@/lib/cms";
import { pageMetadata } from "@/lib/page-meta";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateStaticParams() {
  const articles = await getNews();

  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const safeLocale = assertLocale(locale);
  const article = await getNewsArticle(slug, safeLocale);

  if (!article) {
    const missing = await getTranslations({ locale: safeLocale, namespace: "notFound" });

    return pageMetadata({
      title: missing("title"),
      description: missing("body"),
      path: "/news",
    });
  }

  return pageMetadata({
    title: article.title,
    description: article.summary,
    path: `/news/${article.slug}`,
  });
}

export default async function NewsArticlePage({ params }: Props) {
  const { locale, slug } = await params;
  const article = await getNewsArticle(slug, assertLocale(locale));

  if (!article) {
    notFound();
  }

  const t = await getTranslations("pages.news");

  return (
    <PageShell eyebrow={article.dateLabel} title={article.title} lede={article.summary}>
      {article.body.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <p>
        <Link
          href="/news"
          className="font-semibold text-teal underline decoration-teal/40 underline-offset-4 hover:decoration-teal"
        >
          {t("back")}
        </Link>
      </p>
    </PageShell>
  );
}
