import React from "react";
import { LanguageSelector } from "../styles";
import { LanguageSelectorProps } from "../types";

export const LanguageSelectorComponent: React.FC<LanguageSelectorProps> = ({
  currentLanguage,
  onLanguageChange,
  getLanguageDisplay,
  availableLanguages,
}) => {
  const handleLanguageChange = () => {
    const currentIndex = availableLanguages.indexOf(currentLanguage);
    const nextIndex = (currentIndex + 1) % availableLanguages.length;
    onLanguageChange(availableLanguages[nextIndex]);
  };

  return (
    <LanguageSelector onClick={handleLanguageChange}>
      {getLanguageDisplay(currentLanguage)}
    </LanguageSelector>
  );
};
