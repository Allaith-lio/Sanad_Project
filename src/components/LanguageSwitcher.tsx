import { useLanguage } from "../context/LanguageContext";

export default function LanguageSwitcher() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={language === "en" ? "Switch to Arabic" : "Switch to English"}
      className="flex items-center gap-1 rounded-lg border border-border bg-surface px-3 py-1.5 text-sm font-semibold transition-colors hover:border-border-strong"
    >
      <span className={language === "en" ? "text-primary font-bold" : "text-muted"}>
        EN
      </span>
      <span className="text-muted">|</span>
      <span className={language === "ar" ? "text-primary font-bold" : "text-muted"}>
        AR
      </span>
    </button>
  );
}
