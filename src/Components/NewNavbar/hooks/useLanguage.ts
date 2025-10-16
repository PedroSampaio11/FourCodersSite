import { useState, useEffect } from "react";
import { useGlobalTranslation } from "../../../hooks/useGlobalTranslation";

export const useLanguage = () => {
  const { changeLanguage, getCurrentLanguage } = useGlobalTranslation();
  const [currentLanguage, setCurrentLanguage] = useState(getCurrentLanguage());

  useEffect(() => {
    setCurrentLanguage(getCurrentLanguage());
  }, [getCurrentLanguage()]);

  const handleLanguageChange = (language: string) => {
    changeLanguage(language);
    setCurrentLanguage(language);
  };

  const getLanguageDisplay = (language: string) => {
    const languageMap: Record<string, string> = {
      pt: "PT",
      en: "EN",
      es: "ES",
    };
    return languageMap[language] || "PT";
  };

  return {
    currentLanguage,
    changeLanguage: handleLanguageChange,
    getLanguageDisplay,
    availableLanguages: ["pt", "en", "es"],
  };
};
