import { ArrowUpRight, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { company } from "../../data/company";
import { practiceAreas } from "../../data/practiceAreas";
import useRevealAfterScroll from "../../hooks/useRevealAfterScroll";

// id is the lawyer's id in the Supabase "lawyers" table
const lawyers = [
  { id: 2, key: "giorgi", photo: "/homepage/giorgi_portrait.webp" },
  { id: 1, key: "ketevan", photo: "/homepage/keti_portrait.webp" },
];

function HomeHero() {
  const { t } = useTranslation();
  const headline = t("home.hero.headline", { returnObjects: true });
  const showLawyers = useRevealAfterScroll();
  const facts = [
    { value: company.foundedIn, label: t("home.hero.facts.founded") },
    { value: practiceAreas.length, label: t("home.hero.facts.areas") },
    { value: lawyers.length, label: t("home.hero.facts.lawyers") },
    {
      value: t("home.hero.facts.addressValue"),
      label: t("home.hero.facts.address"),
    },
  ];

  return (
    <div className="relative z-10 mt-24">
      <div className="flex min-h-180 w-full justify-center bg-cover bg-fixed bg-no-repeat mobile_bg xs:bg-top md:desktop_bg">
        <section className="w-full max-w-7xl px-5 pt-5 sm:px-8 lg:px-12 lg:pt-30">
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(20rem,0.9fr)] lg:items-start lg:gap-16">
            <div className="hero-box hero-box--first mx-auto w-full max-w-3xl rounded-sm border border-fwhite/20 bg-heading/70 p-6 text-center text-white shadow-2xl backdrop-blur-md sm:p-8 md:max-w-[34rem] lg:mx-0 lg:max-w-none lg:p-10 lg:text-left">
              <p className="text-sm font-medium text-light-yellow">
                {t("home.hero.eyebrow", { year: company.foundedIn })}
              </p>
              <h1 className="mt-4 font-volkhov text-[clamp(1.5rem,7.7vw,3rem)] font-bold leading-[1.15] text-basic lg:text-[clamp(2.4rem,3.8vw,3.5rem)]">
                {headline.map((line, index) => (
                  <span key={line} className="block overflow-hidden pb-[0.14em]">
                    <span
                      className={`home-hero-line mx-auto block w-fit lg:mx-0 ${
                        index === headline.length - 1 ? "gold-text" : ""
                      }`}
                      style={{ animationDelay: `${300 + index * 160}ms` }}
                    >
                      {line}{" "}
                    </span>
                  </span>
                ))}
              </h1>
              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 sm:text-base lg:mx-0">
                {t("home.hero.text")}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
                <Link
                  to="/contact#contact-details"
                  className="group inline-flex items-center justify-center gap-2 rounded-sm bg-accent px-6 py-3 text-sm font-semibold text-heading transition-colors duration-300 hover:bg-light-yellow"
                >
                  {t("home.hero.cta")}
                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href={company.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-fwhite/60 px-6 py-3 text-sm font-medium transition-colors duration-300 hover:border-light-yellow hover:text-light-yellow"
                >
                  <Phone size={16} aria-hidden="true" />
                  {company.phone}
                </a>
              </div>
              <p className="mt-4 text-sm">{t("home.hero.free")}</p>
            </div>

            <div
              className={`hero-box hero-box--second mx-auto -mb-10 w-full max-w-md border border-fwhite/25 bg-heading/60 p-6 shadow-2xl backdrop-blur-md sm:p-8 lg:mx-0 lg:mt-48 lg:justify-self-end ${
                showLawyers ? "hero-box--revealed" : "hero-box--waiting"
              }`}
            >
              <h2 className="font-volkhov text-xl font-bold leading-snug text-basic sm:text-2xl">
                {t("home.hero.lawyersTitle")}
              </h2>
              <div className="mt-5 grid grid-cols-2 gap-4">
                {lawyers.map((lawyer) => (
                  <Link
                    key={lawyer.id}
                    to={`/about#lawyer-${lawyer.id}`}
                    className="group block focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    <span className="relative block overflow-hidden after:absolute after:inset-2.5 after:border after:border-light-yellow/70">
                      <img
                        src={lawyer.photo}
                        alt=""
                        width="480"
                        height="600"
                        className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </span>
                    <span className="mt-3 block font-volkhov text-xs font-bold leading-snug text-basic transition-colors duration-300 group-hover:text-light-yellow min-[360px]:text-sm sm:text-lg lg:text-base xl:text-lg">
                      {t(`home.lawyerNames.${lawyer.key}`)}
                    </span>
                    <span className="mt-1 block text-xs text-white">
                      {t("home.hero.role")}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* the top padding leaves room for the lawyers box that overlaps this bar */}
      <div className="flex min-h-112 items-center bg-[#f7e3e3] pb-12 pt-20">
        <dl className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-x-5 gap-y-12 pl-11 pr-5 sm:pl-16 sm:pr-8 lg:grid-cols-4 lg:pl-22 lg:pr-12">
          {facts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 text-xs leading-5 text-text-basic sm:text-sm sm:leading-6">
                {fact.label}
              </dt>
              <dd className="font-volkhov text-lg font-bold leading-snug text-heading sm:text-3xl lg:text-2xl xl:text-3xl">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* the gold line that draws itself down into the next section */}
      <div
        className="pointer-events-none absolute inset-x-0 -bottom-20 top-6 mx-auto max-w-7xl sm:-bottom-28"
        aria-hidden="true"
      >
        <div className="home-hero-rule absolute inset-y-0 left-5 w-0.5 bg-accent sm:left-8 lg:left-12" />
      </div>
    </div>
  );
}

export default HomeHero;
