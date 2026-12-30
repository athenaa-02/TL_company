import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import Columns from "../common/Columns";
import { company } from "../../data/company";
import { socialLinks } from "../../data/social";

function ContactDetails() {
  const { t } = useTranslation();
  const items = [
    {
      icon: Phone,
      label: t("contact.details.phone"),
      value: company.phone,
      href: company.phoneHref,
    },
    {
      icon: Mail,
      label: t("contact.details.email"),
      value: company.email,
      href: `mailto:${company.email}`,
    },
    {
      icon: MapPin,
      label: t("contact.details.address"),
      value: t("company.address"),
      href: company.directionsHref,
      newTab: true,
    },
    {
      icon: Clock,
      label: t("contact.details.hours"),
      value: t("company.hours"),
    },
  ];

  return (
    <>
      <Columns />
      <section
        className="relative z-0 w-full bg-primary-red pb-20 pt-16 sm:pb-24 sm:pt-20"
        aria-labelledby="contact-details-title"
      >
        {/* the card is pulled up over the columns photo, as on Home */}
        <div
          id="contact-details"
          className="relative z-10 mx-auto -mt-53.25 box-border flex w-[90%] max-w-232.75 scroll-mt-28 flex-col items-center bg-white px-6 py-12 text-heading outline-1 -outline-offset-15 outline-accent sm:-mt-67 sm:px-10 sm:py-16 lg:-mt-80 lg:px-16 xl:-mt-60 2xl:-mt-80"
        >
          <div className="h-18 w-px bg-heading sm:h-25" aria-hidden="true" />
          <h2
            id="contact-details-title"
            className="mt-3 text-center font-volkhov text-3xl font-bold leading-tight sm:text-4xl"
          >
            {t("contact.details.title")}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-sm leading-7 text-text-basic">
            {t("contact.details.text")}
          </p>

          <ul className="mt-10 grid w-full max-w-160 gap-x-10 sm:grid-cols-2">
            {items.map(({ icon, label, value, href, newTab }) => {
              const Icon = icon;
              const content = (
                <>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-accent text-primary-red transition-colors duration-300 group-hover:bg-primary-red group-hover:text-white">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-montserrat text-xs font-semibold uppercase tracking-[0.14em] text-text-basic">
                      {label}
                    </span>
                    <span className="mt-1 block break-words font-volkhov text-lg font-bold leading-snug transition-colors duration-300 group-hover:text-primary-red">
                      {value}
                    </span>
                  </span>
                </>
              );
              return (
                <li key={label} className="border-b border-accent/30">
                  {href ? (
                    <a
                      href={href}
                      className="group flex items-center gap-4 py-5"
                      {...(newTab && { target: "_blank", rel: "noreferrer" })}
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="group flex items-center gap-4 py-5">
                      {content}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm">
            <span className="font-montserrat text-xs font-semibold uppercase tracking-[0.14em] text-text-basic">
              {t("contact.details.follow")}
            </span>
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="border-b border-accent pb-0.5 font-medium text-primary-red transition-colors duration-300 hover:text-heading"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-xl px-5 text-center sm:mt-20">
          <p className="font-volkhov text-2xl font-bold leading-tight text-basic sm:text-3xl">
            {t("company.offer.title")}
          </p>
          <p className="mt-2 text-sm text-white sm:text-base">
            {t("company.offer.subtitle")}
          </p>
        </div>
      </section>
    </>
  );
}

export default ContactDetails;
