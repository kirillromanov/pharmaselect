import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { getNews } from "@/lib/cms";

export async function NewsTeaser() {
  const t = await getTranslations("home.news");
  const articles = await getNews();

  return (
    <section aria-labelledby="home-news-title" className="mx-auto max-w-page px-6 pb-20 sm:pb-28">
      <div className="max-w-2xl">
        <h2
          id="home-news-title"
          className="text-balance text-[2rem] font-bold leading-headline text-navy sm:text-[2.5rem]"
        >
          {t("title")}
        </h2>
        <p className="mt-4 text-body text-navy">{t("intro")}</p>
      </div>

      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {articles.slice(0, 3).map((article) => (
          <li key={article.slug} className="rounded-card border border-line bg-white p-6">
            <p className="text-sm font-semibold text-teal">{article.dateLabel}</p>
            <h3 className="mt-3 text-xl font-bold leading-snug text-navy">
              <Link
                href={`/news/${article.slug}`}
                className="text-navy underline decoration-transparent underline-offset-4 hover:decoration-teal"
              >
                {article.title}
              </Link>
            </h3>
            <p className="mt-3 text-base leading-relaxed text-ink">{article.summary}</p>
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <Button asChild variant="outline">
          <Link href="/news">{t("cta")}</Link>
        </Button>
      </div>
    </section>
  );
}
