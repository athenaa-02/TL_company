import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { practiceAreas } from "../../data/practiceAreas";

function PracticeHeroSection() {
  const { t } = useTranslation();

  return (
    <>
      <section className="relative flex min-h-[760px] items-end bg-heading bg-[url(/homepage/court_mobile.webp)] bg-cover bg-center bg-no-repeat bg-origin-content pt-24 md:min-h-[740px] md:items-center md:bg-[url(/homepage/court.webp)] md:bg-left">
        <div
          className="absolute inset-0 bg-linear-to-t from-heading via-heading/75 via-50% to-heading/10 md:bg-linear-to-l md:from-heading/95 md:via-heading/70 md:to-transparent"
          aria-hidden="true"
        />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-36 sm:px-8 md:pb-24 lg:px-12">
          <div className="border-l-4 border-accent pl-6 sm:pl-8 md:ml-auto md:w-[55%] lg:w-1/2">
            <p className="text-sm font-medium text-light-yellow">
              {t("practiceAreas.hero.eyebrow")}
            </p>
            <h1 className="mt-3 font-volkhov text-4xl font-bold leading-tight text-basic sm:text-5xl lg:text-6xl">
              {t("practiceAreas.hero.title")}
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-7 text-white sm:text-base">
              {t("practiceAreas.hero.text")}
            </p>
            <Link
              to="/contact#contact-details"
              className="group mt-8 inline-flex items-center justify-center gap-2 rounded-sm bg-accent px-6 py-3 text-sm font-semibold text-heading transition-colors duration-300 hover:bg-light-yellow"
            >
              {t("practiceAreas.hero.cta")}
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      <section
        className="bg-[#f7e3e3] px-5 pb-20 sm:px-8 sm:pb-28"
        aria-labelledby="practice-finder-title"
      >
        <div className="relative z-10 mx-auto -mt-20 max-w-300 bg-white px-7 py-12 text-heading shadow-2xl outline-1 -outline-offset-12 outline-accent sm:px-12 sm:py-16">
          <h2
            id="practice-finder-title"
            className="text-center font-volkhov text-2xl font-bold leading-tight sm:text-4xl"
          >
            {t("practiceAreas.finder.title")}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-sm leading-7 text-text-basic">
            {t("practiceAreas.finder.text")}
          </p>

          <ul className="mt-8 grid sm:mt-12 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3">
            {practiceAreas.map((area) => (
              <li key={area.id} className="border-b border-accent/30">
                <Link
                  to={`#${area.id}`}
                  className="group flex h-full items-center gap-3 py-5 sm:gap-4 focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <img
                    src={area.image}
                    alt=""
                    width="400"
                    height="400"
                    className="h-14 w-14 shrink-0 object-contain transition-transform duration-500 group-hover:scale-110 sm:h-20 sm:w-20"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block font-montserrat text-sm font-semibold leading-6 sm:text-base transition-colors duration-300 group-hover:text-primary-red">
                      {t(`practiceAreas.items.${area.id}.name`)}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-text-basic">
                      {t(`practiceAreas.items.${area.id}.hint`)}
                    </span>
                  </span>
                  <ArrowDown
                    size={18}
                    className="shrink-0 text-accent transition-transform duration-300 group-hover:translate-y-1"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export default PracticeHeroSection;
