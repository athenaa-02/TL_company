import { useTranslation } from "react-i18next";

const languages = [
  { code: "ka", label: "ქარ" },
  { code: "en", label: "eng" },
];

function LanguageSwitcher() {
  const { i18n } = useTranslation();
  return (
    <>
      <div className="flex items-center gap-2 text-xs font-semibold">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => i18n.changeLanguage(lang.code)}
            className={
              i18n.resolvedLanguage === lang.code
                ? "text-light-yellow"
                : "text-fwhite/70 hover:text-basic"
            }
          >
            {lang.label}
          </button>
        ))}
      </div>
    </>
  );
}

export default LanguageSwitcher;
