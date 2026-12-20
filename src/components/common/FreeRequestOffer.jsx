import { useTranslation } from "react-i18next";
import { company } from "../../data/company";

function FreeRequestOffer() {
  const { t } = useTranslation();

  return (
    <div className="mx-auto mt-24 max-w-xl px-5 text-center text-sm text-white sm:mt-32">
      <h2 className="font-volkhov text-2xl font-bold leading-tight text-basic sm:text-3xl">
        {t("company.offer.title")}
        <span className="block">{t("company.offer.subtitle")}</span>
      </h2>
      <p className="mt-8">{t("company.address")}</p>
      <p className="mt-2">{t("company.hours")}</p>
      <a
        href={company.phoneHref}
        className="mt-5 inline-block transition-colors duration-300 hover:text-light-yellow"
      >
        {company.phone}
      </a>
    </div>
  );
}

export default FreeRequestOffer;
