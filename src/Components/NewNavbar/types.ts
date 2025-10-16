export interface NavbarProps {
  className?: string;
}

export interface LanguageSelectorProps {
  currentLanguage: string;
  onLanguageChange: (language: string) => void;
  getLanguageDisplay: (language: string) => string;
  availableLanguages: string[];
}

export interface NavigationLinksProps {
  onNavigate: (sectionId: string) => void;
}

export interface ConnectButtonProps {
  onClick?: () => void;
}
