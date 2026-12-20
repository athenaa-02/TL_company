import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { company } from "../../data/company";
import Map from "../map/Map";

function FinalCta() {
  const { t } = useTranslation();
  const iconProps = {
    size: 18,
    className: "mt-1 shrink-0 text-light-yellow",
    "aria-hidden": true,
  };

  return (
    <section
      className="bg-primary-red px-6 py-20 text-white sm:px-8 sm:py-28 lg:px-12"
      aria-labelledby="final-cta-title"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <h2
            id="final-cta-title"
            className="font-volkhov text-3xl font-bold leading-tight text-basic sm:text-4xl"
          >
            {t("home.final.title")}
          </h2>
          <p className="mt-5 text-sm leading-7 sm:text-base">
            {t("home.final.text")}
          </p>
          <ul className="mt-8 space-y-4 text-sm leading-6">
            <li className="flex gap-3">
              <Phone {...iconProps} />
              <a
                href={company.phoneHref}
                className="transition-colors duration-300 hover:text-light-yellow"
              >
                {company.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock {...iconProps} />
              {t("company.hours")}
            </li>
            <li className="flex gap-3">
              <MapPin {...iconProps} />
              {t("company.address")}
            </li>
          </ul>
          <Link
            to="/contact#contact-details"
            className="group mt-9 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-accent px-6 py-3 text-sm font-semibold text-heading transition-colors duration-300 hover:bg-light-yellow sm:w-auto"
          >
            {t("home.final.cta")}
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
        <Map />
      </div>
    </section>
  );
}

export default FinalCta;
