import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { translations } from "./translations";

const LanguageContext = createContext(null);

const readStoredLanguage = () => {
  if (typeof window === "undefined") return "en";
  const stored = window.localStorage.getItem("lang");
  return stored === "es" || stored === "en" ? stored : "en";
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState(readStoredLanguage);

  const setLang = (next) => {
    const value = next === "es" ? "es" : "en";
    setLangState(value);
    window.localStorage.setItem("lang", value);
  };

  useEffect(() => {
    document.documentElement.lang = lang === "es" ? "es" : "en";
  }, [lang]);

  const value = useMemo(() => {
    const dictionary = translations[lang] || translations.en;
    const t = (key) => dictionary[key] ?? translations.en[key] ?? key;
    return { lang, setLang, t };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
};
