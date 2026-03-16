import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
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
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const {
    currentLanguage,
    changeLanguage,
    getLanguageDisplay,
    availableLanguages,
  } = useLanguage();

  const { scrollToSection } = useSmoothScroll();

  // 1. CORREÇÃO: Função reconstruída corretamente (substituindo o "coif" quebrado)
  const handleNavigate = (sectionId: string) => {
    if (sectionId === "cases") {
      // Para cases, navegar para a página /cases
      navigate("/cases");
    } else if (location.pathname === "/") {
      // Estamos na home, usar scroll suave
      scrollToSection(sectionId);
    } else {
      // Estamos em outra página (ex: /case), navegar de volta para home com a âncora
      navigate(`/#${sectionId}`);
    }
    setIsMobileMenuOpen(false); // Fechar menu mobile após navegação
  };

  // 2. CORREÇÃO: Lógica do Logo para voltar ao topo ou ir para a Home limpa
  const handleLogoClick = () => {
    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate("/");
    }
    setIsMobileMenuOpen(false);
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
        {/* 3. CORREÇÃO: Logo agora usa a função correta handleLogoClick */}
        <LogoContainer onClick={handleLogoClick}>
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
