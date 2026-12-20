import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import useFetch from "../../hooks/useFetch";

const MAX_ARTICLES = 3;
// one post gets a wide card, two or three share the row
const columns = { 1: "", 2: "md:grid-cols-2", 3: "md:grid-cols-3" };

function LatestArticles() {
  const { t, i18n } = useTranslation();
  const { data } = useFetch("blogs");

  const articles = [...data]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, MAX_ARTICLES);

  if (articles.length === 0) return null;

  const isSingle = articles.length === 1;
  // browsers often lack Georgian month names, so Georgian gets 10.06.2026
  const formatDate = (date) =>
    i18n.resolvedLanguage === "en"
      ? new Date(date).toLocaleDateString("en-GB", { dateStyle: "long" })
      : new Date(date).toLocaleDateString("de-DE", { dateStyle: "medium" });

  return (
    <section
      className="bg-white px-6 py-20 text-heading sm:px-8 sm:py-28 lg:px-12"
      aria-labelledby="articles-title"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <h2
            id="articles-title"
            className="font-volkhov text-3xl font-bold leading-tight sm:text-4xl"
          >
            {t("home.articles.title")}
          </h2>
          <Link
            to="/blog"
            className="group inline-flex items-center gap-2 border-b border-accent pb-1 text-sm font-semibold text-primary-red transition-colors duration-300 hover:text-heading"
          >
            {t("home.articles.all")}
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <ul className={`mt-10 grid gap-10 ${columns[articles.length]}`}>
          {articles.map((article) => (
            <li key={article.id}>
              {/* TODO: link to the article itself once article pages exist */}
              <Link
                to="/blog"
                className={`group block ${
                  isSingle
                    ? "md:grid md:grid-cols-2 md:items-center md:gap-12"
                    : ""
                }`}
              >
                <div className="aspect-[3/2] overflow-hidden bg-[#f7e3e3]">
                  {article.cover_image && (
                    <img
                      src={article.cover_image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="mt-5 md:mt-6">
                  <time
                    dateTime={article.created_at}
                    className="text-xs text-text-basic"
                  >
                    {formatDate(article.created_at)}
                  </time>
                  <h3 className="mt-2 font-volkhov text-xl font-bold leading-snug transition-colors duration-300 group-hover:text-primary-red sm:text-2xl">
                    {article.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-7 text-text-basic">
                    {article.short_preview_text}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default LatestArticles;
