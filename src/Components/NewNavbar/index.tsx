import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  NavbarContainer,
  LogoContainer,
  Logo,
  NavigationContainer,
  RightContainer,
  MobileMenuButton,
  MobileMenu,
  MobileNavLink,
} from "./styles";
import { NavbarProps } from "./types";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import { NavigationLinks } from "./components/NavigationLinks";
import { ConnectButtonComponent } from "./components/ConnectButton";

export const NewNavbar: React.FC<NavbarProps> = ({ className }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { scrollToSection } = useSmoothScroll();

  const handleNavigate = (sectionId: string) => {
    if (sectionId === "cases") {
      // Para cases, navegar para a página /cases
      navigate("/cases");
    } else if (sectionId === "form") {
      // Direciona o botão de conectar direto para a página do FormPrincipal
      navigate("/form");
    } else if (location.pathname === "/") {
      // Estamos na home, usar scroll suave
      scrollToSection(sectionId);
    } else {
      // Estamos em outra página, navegar de volta para home com a âncora
      navigate(`/#${sectionId}`);
    }
    setIsMobileMenuOpen(false); // Fechar menu mobile após navegação
  };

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
    { label: "Sobre", sectionId: "about" },
    { label: "Serviços", sectionId: "services" },
    { label: "Processo", sectionId: "process" },
    { label: "Cases", sectionId: "cases" },
  ];

  return (
    <>
      <NavbarContainer className={className}>
        <LogoContainer onClick={handleLogoClick}>
          <Logo src="/logow.png" alt="Logo" />
        </LogoContainer>

        {/* Links de navegação - Desktop - CENTRALIZADOS */}
        <NavigationContainer>
          <NavigationLinks onNavigate={handleNavigate} />
        </NavigationContainer>

        {/* Container da direita */}
        <RightContainer>
          {/* Botão Conectar - Desktop (AGORA COM FUNÇÃO DE CLIQUE) */}
          <ConnectButtonComponent onClick={() => handleNavigate("form")} />

          {/* Botão menu mobile */}
          <MobileMenuButton $isOpen={isMobileMenuOpen} onClick={toggleMobileMenu}>
            <span />
            <span />
            <span />
          </MobileMenuButton>
        </RightContainer>
      </NavbarContainer>

      {/* Menu mobile */}
      <MobileMenu isOpen={isMobileMenuOpen}>
        {navigationItems.map((item) => (
          <MobileNavLink
            key={item.sectionId}
            onClick={() => handleNavigate(item.sectionId)}
          >
            {item.label}
          </MobileNavLink>
        ))}
  
        {/* Botão Conectar - Mobile (CORRIGIDO PARA "form") */}
        <ConnectButtonComponent onClick={() => handleNavigate("form")} />
      </MobileMenu>
    </>
  );
};