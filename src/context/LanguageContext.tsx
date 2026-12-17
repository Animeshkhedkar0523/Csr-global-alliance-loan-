"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Lang, translations } from "@/data/translations";

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (typeof translations)["en"] | (typeof translations)["kn"];
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  setLang: () => {},
  toggleLang: () => {},
  t: translations.en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem("csr_lang") : null;
    if (saved === "kn" || saved === "en") {
      setLangState(saved);
      document.documentElement.setAttribute("data-lang", saved);
      document.documentElement.lang = saved === "kn" ? "kn" : "en";
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    if (typeof window !== "undefined") {
      localStorage.setItem("csr_lang", next);
      document.documentElement.setAttribute("data-lang", next);
      document.documentElement.lang = next === "kn" ? "kn" : "en";
    }
  };

  const toggleLang = () => setLang(lang === "en" ? "kn" : "en");

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t: translations[lang],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
