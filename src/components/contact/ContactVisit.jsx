import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { company } from "../../data/company";
import Map from "../map/Map";

function ContactVisit() {
  const { t } = useTranslation();

  return (
    <section
      className="bg-[#f7e3e3] px-5 py-20 text-heading sm:px-8 sm:py-28 lg:px-12"
      aria-labelledby="visit-title"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="border-l-4 border-accent pl-6 sm:pl-8">
          <h2
            id="visit-title"
            className="font-volkhov text-3xl font-bold leading-tight sm:text-4xl"
          >
            {t("contact.visit.title")}
          </h2>
          <p className="mt-5 text-sm leading-7 text-text-basic sm:text-base">
            {t("contact.visit.text")}
          </p>
          <p className="mt-5 font-semibold">{t("company.address")}</p>
          <p className="mt-1 text-sm text-text-basic">{t("company.hours")}</p>
          <a
            href={company.directionsHref}
            target="_blank"
            rel="noreferrer"
            className="group mt-8 inline-flex items-center justify-center gap-2 rounded-sm bg-primary-red px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-heading"
          >
            {t("contact.visit.directions")}
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
        <Map />
      </div>
    </section>
  );
}

export default ContactVisit;
