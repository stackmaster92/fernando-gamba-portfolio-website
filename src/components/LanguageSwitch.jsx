import { useLanguage } from "../i18n/LanguageContext";

const options = [
  { id: "en", label: "EN" },
  { id: "es", label: "ES" },
];

const LanguageSwitch = ({ className = "" }) => {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t("language")}
      className={`inline-flex items-center rounded-full border border-white/15 bg-black/40 p-1 shadow-lg shadow-black/20 backdrop-blur-md ${className}`}
    >
      {options.map((option) => {
        const active = lang === option.id;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={active}
            onClick={() => setLang(option.id)}
            className={`min-w-[2.5rem] rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-[0.14em] transition-all duration-300 ${
              active
                ? "bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white shadow-md shadow-indigo-500/40"
                : "text-[#c4b5fd] hover:text-white"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
};

export default LanguageSwitch;
