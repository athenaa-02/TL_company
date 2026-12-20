import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import useFetch from "../../hooks/useFetch";

function LawyersGeneral() {
  const { t } = useTranslation();
  const { data, loading, error } = useFetch("lawyers");

  if (error) return null;

  return (
    <section
      className="bg-[#f7e3e3] px-6 py-20 flex flex-col items-center text-heading sm:px-8 sm:py-28 lg:px-12"
      aria-labelledby="lawyers-title"
    >
      <h2
        id="lawyers-title"
        className="text-center font-volkhov text-3xl font-bold leading-tight sm:text-4xl"
      >
        {t("home.lawyers.title")}
      </h2>
      {/* some height is held while loading so the page jumps less */}
      <div
        className={`w-full mt-12 flex max-w-5xl gap-12 flex-wrap sm:gap-14 justify-center ${
          loading ? "min-h-120" : ""
        }`}
      >
        {data.map((lawyer) => (
          <Link
            to={`/about#lawyer-${lawyer.id}`}
            key={lawyer.id}
            className="group flex w-full max-w-sm flex-col"
          >
            <div className="overflow-hidden">
              <img
                src={lawyer.photo_url}
                className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt=""
                loading="lazy"
              />
            </div>
            <div className="flex-1 border-x border-b border-accent bg-white p-6">
              <h3 className="font-volkhov text-xl font-bold leading-snug sm:text-2xl">
                {lawyer.full_name}
              </h3>
              <p className="mt-2 text-sm text-text-basic">
                {lawyer.primary_practice_area_heading}
              </p>
              <p className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary-red">
                {t("home.lawyers.profile")}
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default LawyersGeneral;
