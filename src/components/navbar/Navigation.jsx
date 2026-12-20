import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import IconButton from "../common/IconButton";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../../i18n/LanguageSwitcher";

function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { t } = useTranslation();

  const navLinks = [
    { name: t("nav.home"), href: "/" },
    { name: t("nav.about"), href: "/about" },
    { name: t("nav.practiceAreas"), href: "/practice-areas" },
    { name: t("nav.blog"), href: "/blog" },
    { name: t("nav.contact"), href: "/contact" },
  ];

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <nav>
  
        <div className="hidden items-center gap-1 rounded-sm border border-fwhite/10 bg-primary-red/50 p-1 pr-3 lg:flex">
          {navLinks.map((link) => (
            <Link
              to={link.href}
              key={link.name}
              className={`min-w-fit rounded-sm px-3 py-2 text-xs font-medium transition-colors duration-500 xl:px-4 ${
                location.pathname === link.href
                  ? "bg-accent text-heading"
                  : "text-fwhite hover:bg-primary-red/70 hover:text-basic"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <LanguageSwitcher></LanguageSwitcher>
        </div>

        <IconButton
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          <Menu size={24} />
        </IconButton>
      </nav>

      {/* mobile overlay + panel rendered outside Header's transformed DOM tree */}
      {createPortal(
        <>
          <div
            onClick={() => setIsOpen(false)}
            className={`fixed inset-0 h-screen bg-black/80 backdrop-blur-sm transition-opacity duration-500 lg:hidden z-60 ${
              isOpen
                ? "pointer-events-auto opacity-100"
                : "pointer-events-none opacity-0"
            }`}
          />
          <div
            className={`fixed right-0 top-0 h-screen xs:w-[min(60%)] sm:w-[min(50%)] w-[min(70%)]  border-l border-light-yellow/20 bg-heading/95 p-5 shadow-2xl backdrop-blur-md transition-transform duration-800 lg:hidden z-[70] ${
              isOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div className="flex items-center justify-between border-b border-fwhite/15 pb-4">
              <span className="font-montserrat text-sm font-semibold uppercase tracking-[0.2em] text-light-yellow">
                Menu
              </span>
              <IconButton
                onClick={() => setIsOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={28} />
              </IconButton>
            </div>
            <div className="flex h-full flex-col items-stretch justify-center gap-3 p-2">
              {navLinks.map((link) => (
                <Link
                  to={link.href}
                  key={link.name}
                  onClick={() => setIsOpen(false)}
                  className={`border-b border-fwhite/10 px-4 py-4 font-montserrat text-lg transition-colors duration-500 ${
                    location.pathname === link.href
                      ? "text-light-yellow"
                      : "text-fwhite hover:text-basic"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="px-4 pt-4">
                <LanguageSwitcher />
              </div>
            </div>
          </div>
        </>,
        document.body,
      )}
    </>
  );
}

export default Navigation;
