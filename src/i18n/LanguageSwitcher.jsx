import { Globe } from "lucide-react";
import { useTranslation } from "react-i18next";

// One button that shows the other language and switches to it
const otherLanguage = {
  ka: { code: "en", label: "eng", name: "Switch to English" },
  en: { code: "ka", label: "ქარ", name: "ქართულ ენაზე გადართვა" },
};

function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const next = otherLanguage[i18n.resolvedLanguage] ?? otherLanguage.ka;

  return (
    <button
      type="button"
      onClick={() => i18n.changeLanguage(next.code)}
      lang={next.code}
      aria-label={next.name}
      title={next.name}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-accent/60 px-2.5 py-1 text-xs font-semibold text-light-yellow transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-heading"
    >
      <Globe size={14} aria-hidden="true" />
      {next.label}
    </button>
  );
}

export default LanguageSwitcher;
