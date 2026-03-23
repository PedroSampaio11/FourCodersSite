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
    { label: "Sobre", sectionId: "about" },
    { label: "Serviços", sectionId: "services" },
    { label: "Processo", sectionId: "process" },
    { label: "Cases", sectionId: "cases" },
  ];

  return (
    <>
      <NavbarContainer className={className}>
        {/* 3. CORREÇÃO: Logo agora usa a função correta handleLogoClick */}
        <LogoContainer onClick={handleLogoClick}>
          <Logo src="/logow.png" alt="Logo" />
        </LogoContainer>

        {/* Links de navegação - Desktop - CENTRALIZADOS */}
        <NavigationContainer>
          <NavigationLinks onNavigate={handleNavigate} />
        </NavigationContainer>

        {/* Container da direita */}
    <RightContainer>
          {/* Botão Conectar - Desktop */}
          <ConnectButtonComponent />

          {/* Botão menu mobile (AGORA COM AS 3 LINHAS ANIMADAS) */}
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
  
        <ConnectButtonComponent onClick={() => handleNavigate("contact")} >

        </ConnectButtonComponent>
      </MobileMenu>
    </>
  );
};
