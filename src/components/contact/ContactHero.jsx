import { Mail, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import { company } from "../../data/company";

function ContactHero() {
  const { t } = useTranslation();

  return (
    <section className="relative z-10 mt-24">
      <div className="relative flex min-h-[36rem] items-center overflow-hidden lg:min-h-[44rem]">
        <picture>
          <source
            media="(min-width: 768px)"
            srcSet="/contact/tbilisi-city-court-desktop.webp"
          />
          <img
            src="/contact/tbilisi-city-court-mobile.webp"
            alt=""
            width="865"
            height="730"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </picture>
        <div
          className="absolute inset-0 bg-linear-to-t from-heading/50 to-transparent to-60%"
          aria-hidden="true"
        />

        <div className="relative mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
          <div className="hero-box hero-box--first max-w-xl border border-l-0 border-fwhite/20 bg-heading/70 p-6 text-white shadow-2xl backdrop-blur-md sm:p-8 lg:p-10">
            <p className="text-sm font-medium text-light-yellow">
              {t("contact.hero.eyebrow")}
            </p>
            <h1 className="mt-3 font-volkhov text-[clamp(1.375rem,calc((100vw-7rem)/9.5),3rem)] font-bold leading-tight text-basic">
              {t("contact.hero.title")}
            </h1>
            <p className="mt-5 text-sm leading-7 sm:text-base">
              {t("contact.hero.text")}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={company.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-accent px-6 py-3 text-sm font-semibold text-heading transition-colors duration-300 hover:bg-light-yellow"
              >
                <Phone size={16} aria-hidden="true" />
                {company.phone}
              </a>
              <a
                href={`mailto:${company.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-fwhite/60 px-6 py-3 text-sm font-medium transition-colors duration-300 hover:border-light-yellow hover:text-light-yellow"
              >
                <Mail size={16} aria-hidden="true" />
                {company.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* the gold line that draws itself down into the next section */}
      <div
        className="pointer-events-none absolute inset-x-0 -bottom-20 top-10 mx-auto max-w-7xl sm:-bottom-28"
        aria-hidden="true"
      >
        <div className="home-hero-rule absolute inset-y-0 left-5 w-0.5 bg-accent sm:left-8 lg:left-12" />
      </div>
    </section>
  );
}

export default ContactHero;
