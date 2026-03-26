import React, { useState, useEffect } from "react";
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
  MobileSubMenuContainer,
  MobileSubLink,
} from "./styles";
import { NavbarProps } from "./types";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import { NavigationLinks, NavItem } from "./components/NavigationLinks";
import { ConnectButtonComponent } from "./components/ConnectButton";

// ==========================================
// 1. DADOS DA NAVEGAÇÃO
// ==========================================
const navigationData: NavItem[] = [
  {
    label: "Sobre",
    path: "about",
    isRoute: false,
    subLinks: [
      { label: "O Studio", path: "about", isRoute: false },
      { label: "Carreiras", path: "/talentos", isRoute: true },
      { label: "Blog", path: "blog", isRoute: false },
      { label: "Newsletter", path: "/news", isRoute: true },
    ],
  },
  { label: "Serviços", path: "services", isRoute: false },
  { label: "Processo", path: "process", isRoute: false },
  { label: "Cases", path: "/cases", isRoute: true },
];

// ==========================================
// 2. SCROLL SPY (O segredo da fluidez)
// ==========================================
const useActiveSection = (pathname: string) => {
  const [active, setActive] = useState("");

  useEffect(() => {
    // Se saiu da home (ex: foi para /talentos), o ativo é a própria rota
    if (pathname !== "/") {
      setActive(pathname);
      return;
    }

    // IDs das seções da sua Home page que a Navbar vai vigiar
    const sectionIds = ["about", "services", "process", "blog"]; 
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      // Lê o meio da tela do usuário
      { rootMargin: "-30% 0px -50% 0px", threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const handleScroll = () => {
      if (window.scrollY < 100) setActive("about");
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);

  return active;
};

// ==========================================
// 3. COMPONENTE PRINCIPAL
// ==========================================
export const NewNavbar: React.FC<NavbarProps> = ({ className }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { scrollToSection } = useSmoothScroll();
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openMobileAccordion, setOpenMobileAccordion] = useState<string | null>(null);

  // O estado perfeito em tempo real (veio do Scroll Spy)
  const activeState = useActiveSection(location.pathname);

  const handleNavigate = (path: string, isRoute: boolean = false) => {
    if (isRoute) {
      navigate(path);
      window.scrollTo(0, 0); 
    } else {
      if (location.pathname === "/") {
        // Rola suave sem travar o navegador mudando a URL loucamente
        scrollToSection(path);
      } else {
        navigate(`/#${path}`);
      }
    }
    setIsMobileMenuOpen(false); 
    setOpenMobileAccordion(null); 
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
    if (isMobileMenuOpen) setOpenMobileAccordion(null); 
  };

  const toggleAccordion = (path: string) => {
    setOpenMobileAccordion(prev => prev === path ? null : path);
  };

  const checkIsActive = (path: string) => activeState === path;

  return (
    <>
      <NavbarContainer className={className}>
        <LogoContainer onClick={handleLogoClick}>
          <Logo src="/logow.png" alt="Logo" />
        </LogoContainer>

        <NavigationContainer>
          {/* Passamos o estado verdadeiro para os links pintarem a cor certa */}
          <NavigationLinks 
            navigationItems={navigationData} 
            onNavigate={handleNavigate} 
            activeState={activeState} 
          />
        </NavigationContainer>

        <RightContainer>
          <ConnectButtonComponent onClick={() => handleNavigate("/form", true)} />
          <MobileMenuButton $isOpen={isMobileMenuOpen} onClick={toggleMobileMenu}>
            <span />
            <span />
            <span />
          </MobileMenuButton>
        </RightContainer>
      </NavbarContainer>

      {/* MENU MOBILE */}
      <MobileMenu isOpen={isMobileMenuOpen}>
        {navigationData.map((item) => (
          <div key={item.path} style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <MobileNavLink
              className={checkIsActive(item.path) || (item.subLinks?.some(sub => checkIsActive(sub.path))) ? "active" : ""}
              onClick={() => item.subLinks ? toggleAccordion(item.path) : handleNavigate(item.path, item.isRoute)}
            >
              {item.label}
              {item.subLinks && (
                <svg 
                  style={{ 
                    marginLeft: "8px", width: "12px", height: "12px", 
                    transition: "transform 0.3s",
                    transform: openMobileAccordion === item.path ? "rotate(180deg)" : "rotate(0deg)"
                  }} 
                  viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                >
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              )}
            </MobileNavLink>

            {item.subLinks && (
              <MobileSubMenuContainer $isOpen={openMobileAccordion === item.path}>
                {item.subLinks.map((sub) => (
                  <MobileSubLink
                    key={sub.path}
                    className={checkIsActive(sub.path) ? "active" : ""}
                    onClick={() => handleNavigate(sub.path, sub.isRoute)}
                  >
                    {sub.label}
                  </MobileSubLink>
                ))}
              </MobileSubMenuContainer>
            )}
          </div>
        ))}

        <div style={{ marginTop: "2rem" }}>
          <ConnectButtonComponent onClick={() => handleNavigate("/form", true)} />
        </div>
      </MobileMenu>
    </>
  );
};