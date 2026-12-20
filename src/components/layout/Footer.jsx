import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { company } from "../../data/company";

const footerLinks = [
  { name: "nav.home", href: "/" },
  { name: "nav.about", href: "/about" },
  { name: "nav.practiceAreas", href: "/practice-areas" },
  { name: "nav.blog", href: "/blog" },
  { name: "nav.faq", href: "/#faq" },
  { name: "nav.contact", href: "/contact" },
];

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-heading px-6 pb-6 pt-14 text-fwhite sm:px-10 lg:px-12">
      <div className="mx-auto grid max-w-300  gap-12 border-b border-fwhite/20 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-16">
        <div>
          <Link to="/" className="inline-flex items-center gap-3">
            <img
              src="/homepage/tl_small_logo_sm.webp"
              width="144"
              height="129"
              loading="lazy"
              className="h-11 w-11 object-contain"
              alt="TL Company logo"
            />
            <span className="border-l border-fwhite/25 pl-3">
              <span className="block font-montserrat text-lg font-bold leading-none text-basic">
                <span className="gold-text">TL</span>Company
              </span>
              <span className="mt-1 block text-[9px] font-medium uppercase tracking-[0.22em] text-fwhite/65">
                {t("header.legalCounsel")}
              </span>
            </span>
          </Link>
          <p className="mt-6 max-w-xs text-sm leading-7 text-fwhite/70">
            {t("footer.text")}
          </p>
        </div>

        <div>
          <h2 className="font-montserrat text-xs font-semibold uppercase tracking-[0.18em] text-light-yellow">
            {t("footer.explore")}
          </h2>
          <nav
            className="mt-5 flex flex-col items-start gap- text-sm"
            aria-label="Footer navigation"
          >
            {footerLinks.map((link) => (
              <Link
                to={link.href}
                key={link.name}
                className="transition-colors duration-300 hover:text-basic"
              >
                {t(link.name)}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="font-montserrat text-xs font-semibold uppercase tracking-[0.18em] text-light-yellow">
            {t("footer.getInTouch")}
          </h2>
          <address className="mt-5 space-y-2 text-sm not-italic leading-6 text-fwhite/80">
            <p>{t("company.address")}</p>
            <p>{t("company.hours")}</p>
            <a
              className="block pt-3 transition-colors duration-300 hover:text-basic"
              href={company.phoneHref}
            >
              {company.phone}
            </a>
            <a
              className="block transition-colors duration-300 hover:text-basic"
              href={`mailto:${company.email}`}
            >
              {company.email}
            </a>
          </address>
        </div>
      </div>

      <div className="mx-auto flex max-w-300 flex-col gap-3 pt-5 text-[11px] text-fwhite/55 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} TL Company. {t("footer.rights")}</p>
        <p>{t("footer.tagline")}</p>
      </div>
    </footer>
  );
}

export default Footer;
