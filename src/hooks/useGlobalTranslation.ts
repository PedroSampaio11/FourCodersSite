import { useTranslation } from "react-i18next";

export const useGlobalTranslation = () => {
  const { t, i18n } = useTranslation();

  const translate = (key: string, options?: any) => {
    return t(key, options);
  };

  const changeLanguage = (language: string) => {
    i18n.changeLanguage(language);
  };

  const getCurrentLanguage = () => {
    return i18n.language;
  };

  return {
    t: translate,
    changeLanguage,
    getCurrentLanguage,
    currentLanguage: i18n.language,
  };
};
