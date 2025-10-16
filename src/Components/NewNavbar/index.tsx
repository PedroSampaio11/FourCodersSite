import React, { useState } from "react";
import { useGlobalTranslation } from "../../hooks/useGlobalTranslation";
import {
  NavbarContainer,
  LogoContainer,
  Logo,
  NavigationContainer,
  RightContainer,
  MobileMenuButton,
  MobileMenu,
  MobileNavLink,
  MobileConnectButton,
} from "./styles";
import { NavbarProps } from "./types";
import { useLanguage } from "./hooks/useLanguage";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import { LanguageSelectorComponent } from "./components/LanguageSelector";
import { NavigationLinks } from "./components/NavigationLinks";
import { ConnectButtonComponent } from "./components/ConnectButton";

export const NewNavbar: React.FC<NavbarProps> = ({ className }) => {
  const { t } = useGlobalTranslation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const {
    currentLanguage,
    changeLanguage,
    getLanguageDisplay,
    availableLanguages,
  } = useLanguage();
  const { scrollToSection } = useSmoothScroll();

  const handleNavigate = (sectionId: string) => {
    scrollToSection(sectionId);
    setIsMobileMenuOpen(false); // Fechar menu mobile após navegação
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const navigationItems = [
    { key: "about", sectionId: "about" },
    { key: "services", sectionId: "services" },
    { key: "process", sectionId: "process" },
    { key: "cases", sectionId: "cases" },
  ];

  return (
    <>
      <NavbarContainer className={className}>
        {/* Logo */}
        <LogoContainer onClick={() => handleNavigate("about")}>
          <Logo src="/logo.svg" alt="Logo" />
        </LogoContainer>

        {/* Links de navegação - Desktop - CENTRALIZADOS */}
        <NavigationContainer>
          <NavigationLinks onNavigate={handleNavigate} />
        </NavigationContainer>

        {/* Container da direita */}
        <RightContainer>
          {/* Botão Conectar - Desktop */}
          <ConnectButtonComponent />

          {/* Seletor de idioma */}
          <LanguageSelectorComponent
            currentLanguage={currentLanguage}
            onLanguageChange={changeLanguage}
            getLanguageDisplay={getLanguageDisplay}
            availableLanguages={availableLanguages}
          />

          {/* Botão menu mobile */}
          <MobileMenuButton onClick={toggleMobileMenu}>☰</MobileMenuButton>
        </RightContainer>
      </NavbarContainer>

      {/* Menu mobile */}
      <MobileMenu isOpen={isMobileMenuOpen}>
        {navigationItems.map((item) => (
          <MobileNavLink
            key={item.key}
            onClick={() => handleNavigate(item.sectionId)}
          >
            {String(t(`navbar.${item.key}`))}
          </MobileNavLink>
        ))}
        <MobileConnectButton onClick={() => handleNavigate("contact")}>
          {String(t("navbar.connect"))}
        </MobileConnectButton>
      </MobileMenu>
    </>
  );
};
