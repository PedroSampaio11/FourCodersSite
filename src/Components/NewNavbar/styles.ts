import styled, { keyframes } from "styled-components";

// ============================================================
// ANIMAÇÕES
// ============================================================
const borderLight = keyframes`
  0% { background-position: 0% 50%; }
  100% { background-position: 200% 50%; }
`;

// ============================================================
// O CONTAINER PRINCIPAL (Vidro Apple + Borda Especular)
// ============================================================
export const NavbarContainer = styled.nav`
  position: fixed;
  top: 2rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 9999;
  height: 80px;
  width: 67%;
  max-width: 1200px;
  border-radius: 100px; /* Geometria de pílula cravada */
  
  /* Base ultratransparente para não competir com o fundo */
  background: rgba(0, 0, 32, 0.44); 
  
  /* Alto blur com saturação controlada para neutralidade */
  backdrop-filter: blur(28px) saturate(110%);
  -webkit-backdrop-filter: blur(28px) saturate(110%);
  
  /* Sombra de flutuação e Reflexo interno no topo */
  box-shadow: 
    0 20px 50px rgba(0, 0, 0, 0.2), 
    inset 0 1px 0 rgba(255, 255, 255, 0.08); 

  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.4rem 4rem;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 100px;
    padding: 1px; /* 1px cravado para máxima nitidez */
    
    /* Brilho de "aresta polida" */
    background: linear-gradient(
      90deg,
      rgba(255, 255, 255, 0) 0%,
      rgba(255, 255, 255, 0.099) 25%, 
      rgba(255, 255, 255, 0) 50%,
      rgba(255, 255, 255, 0.099) 75%,
      rgba(255, 255, 255, 0) 100%
    );
    background-size: 200% auto;
    
    -webkit-mask: 
      linear-gradient(#fff 0 0) content-box, 
      linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    
    pointer-events: none; 
    animation: ${borderLight} 8s linear infinite; 
  }

  @media (max-width: 768px) {
    height: 70px;
    width: 95%;
    padding: 0 2rem;
    top: 1rem;
  }
`;

// ============================================================
// LOGO
// ============================================================
export const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0; /* Escudo 1: Impede que a Navbar amasse o logo no mobile */
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    transform: scale(1.01); /* Um feedback tátil mínimo ao passar o mouse */
  }
`;

export const Logo = styled.img`
  height: 37px; /* Altura âncora para o Desktop */
  width: auto; /* Escudo 2: A largura se adapta proporcionalmente */
  object-fit: contain; /* Escudo 3: Proíbe qualquer achatamento ou esticamento */
  display: block;

  @media (max-width: 768px) {
    height: 32px; /* Reduz a altura suavemente no mobile */
    width: auto; /* Mantém a proporção intacta */
  }
`;

// ============================================================
// NAVEGAÇÃO CENTRAL (Menu Desktop)
// ============================================================
export const NavigationContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.2rem; /* Gap reduzido porque o NavLink agora tem padding interno */
  position: absolute;
  left: 50%;
  transform: translateX(-50%);

  @media (max-width: 1024px) {
    display: none;
  }
`;

export const NavLink = styled.button`
  background: transparent;
  border: none;
  font-size: 1.55rem; 
  font-weight: 500; 
  font-family: "Manrope", sans-serif;
  color: rgba(255, 255, 255, 0.65); 
  
  padding: 0.6rem 1rem;
  border-radius: 100px; 
  cursor: pointer;
  /* PERFORMANCE FIX: Transições específicas em vez de 'all' */
  transition: color 0.3s ease, background-color 0.3s ease;

  &:hover {
    color: #F1f1f1; 
    background: rgba(255, 255, 255, 0.03); 
  }

  &.active {
    color: #f1f1f1;
    font-weight: 600;
  }
`;

// ============================================================
// BOTÕES DA DIREITA (Desktop)
// ============================================================
export const RightContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
`;

export const ConnectButton = styled.button`
  /* Fundo translúcido premium */
  background: rgba(255, 255, 255, 0.03); 
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);

  /* Borda de 1px ultra fina e quase transparente */
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 100px;
  
  /* Proporções exatas para Navbar (compacto e elegante) */
  padding: 1rem 2rem; 
  
  /* Tipografia sutil */
  color: #ffffff;
  font-size: 1.22rem; /* Aproximadamente 16px */
  font-weight: 500; 
  font-family: "Onest", sans-serif;
  letter-spacing: 0.02em;
  
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    /* O botão "acende" suavemente sem piscar */
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.25);
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: 1024px) {
    display: none; /* Some no mobile/tablet para abrir espaço para o menu hambúrguer */
  }
`;

export const MobileMenuButton = styled.button<{ $isOpen: boolean }>`
  /* 1. ESCONDIDO NO DESKTOP POR PADRÃO */
  display: none; 
  
  background: none;
  border: none;
  cursor: pointer;
  
  width: 30px;  
  height: 30px; 
  
  position: relative;
  z-index: 10000;
  padding: 0;
  
  /* Mantemos as regras de alinhamento prontas para quando ele aparecer */
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px; 
  
  transition-duration: 0.5s;
  transform: ${({ $isOpen }) => ($isOpen ? "rotate(180deg)" : "rotate(0deg)")};

  /* 2. SÓ APARECE EM TELAS MENORES QUE 1024px */
  @media (max-width: 1024px) {
    display: flex; /* Aqui ele acorda e organiza as linhas! */
  }

  span {
    display: block;
    height: 2px; 
    background-color: #FFF9F6;
    border-radius: 4px;
    transition-duration: 0.5s;
    position: ${({ $isOpen }) => ($isOpen ? "absolute" : "relative")};
  }

  span:nth-child(1) {
    width: ${({ $isOpen }) => ($isOpen ? "100%" : "70%")};
    transform: ${({ $isOpen }) => ($isOpen ? "rotate(45deg)" : "rotate(0deg)")};
  }

  span:nth-child(2) {
    width: 100%;
    transition-duration: 0.8s;
    transform: ${({ $isOpen }) => ($isOpen ? "scaleX(0)" : "scaleX(1)")};
  }

  span:nth-child(3) {
    width: ${({ $isOpen }) => ($isOpen ? "100%" : "70%")};
    transform: ${({ $isOpen }) => ($isOpen ? "rotate(-45deg)" : "rotate(0deg)")};
  }
`;
export const MobileMenu = styled.div<{ isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(3, 0, 20, 0.55); /* Escureci levemente para melhor leitura no mobile */
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  display: ${({ isOpen }) => (isOpen ? "flex" : "none")};
  flex-direction: column;
  gap: 2rem;
  justify-content: center;
  align-items: center;
  padding: 10rem 0 4rem 0; /* Padding top maior para não sobrepor a Navbar original */
  z-index: 9998; /* Fica 1 nível abaixo da Navbar original */
  min-height: 55vh;
  border-radius: 0 0 44px 44px; /* Arredonda apenas embaixo no mobile */

  @media (min-width: 1025px) {
    display: none;
  }
`;

export const MobileNavLink = styled.button`
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.8);
  font-size: 2.2rem;
  font-weight: 500;
  font-family: "Manrope", sans-serif;
  cursor: pointer;
  text-align: center;
  padding: 1rem 0;
  transition: color 0.3s ease;

  &:hover {
    color: #f1f1f1;
  }
`;

export const MobileConnectButton = styled.button`
  background: linear-gradient(135deg, #ed145b, #d10f43);
  border: none;
  border-radius: 100px; /* Geometria da pílula mantida no mobile */
  padding: 1.5rem 3.5rem;
  color: #FFF;
  font-size: 1.6rem;
  font-weight: 600;
  font-family: "Manrope", sans-serif;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1rem;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(237, 20, 91, 0.1);
  }
`;

// ============================================================
// NAVEGAÇÃO CENTRAL (Menu Desktop)
// ============================================================


// ============================================================
// DROPDOWN DESKTOP (Performance Máxima)
// ============================================================
export const NavItemWrapper = styled.div`
  position: relative;
  display: inline-flex; 
  align-items: center;
  justify-content: center;

  &:hover > div {
    opacity: 1;
    visibility: visible;
    transform: translateX(-50%) translateY(0) scale(1); 
    pointer-events: auto;
  }
`;

export const DropdownMenu = styled.div`
  position: absolute;
  top: calc(100% + 8px); 
  left: 50%;
  
  transform: translateX(-50%) translateY(-15px) scale(0.95); 
  opacity: 0;
  visibility: hidden;
  transform-origin: top center; 
  
  background: rgba(0, 0, 32, 0.44); 
  backdrop-filter: blur(28px) saturate(110%);
  -webkit-backdrop-filter: blur(28px) saturate(110%);
  
  border: 1px solid rgba(255, 255, 255, 0.11);
  border-top: 1px solid rgba(255, 255, 255, 0.15); 
  border-radius: 1.4rem; 
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.4);
  
  padding: 0.6rem;
  display: flex;
  flex-direction: column;
  min-width: 200px; 
  
  /* PERFORMANCE FIX: Otimização extrema para GPU */
  transition: opacity 0.35s cubic-bezier(0.25, 0.8, 0.25, 1), 
              transform 0.35s cubic-bezier(0.25, 0.8, 0.25, 1),
              visibility 0.35s;
  will-change: transform, opacity; /* Avisa a GPU para preparar o elemento */
  pointer-events: none;
  z-index: 9999;
  
  &::before {
    content: '';
    position: absolute;
    top: -20px; 
    left: 0;
    width: 100%;
    height: 20px;
    background: transparent;
  }
`;

export const DropdownItem = styled.button`
  background: transparent;
  border: none;
  text-align: left;
  padding: 1rem 1.5rem;
  border-radius: 1rem;
  color: rgba(255, 255, 255, 0.7);
  font-family: "Manrope", sans-serif;
  font-size: 1.4rem;
  font-weight: 500;
  cursor: pointer;
  
  /* PERFORMANCE FIX: Transições específicas */
  transition: color 0.2s ease, background-color 0.2s ease, transform 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  will-change: transform;
  
  width: 100%;
  position: relative;
  z-index: 1;

  &:hover {
    color: #FFF;
    background: rgba(255, 255, 255, 0.05);
    transform: translateX(4px); 
  }

  &.active {
    color: #FFF;
    background: rgba(237, 20, 91, 0.15); 
    font-weight: 600;
  }
`;

// ============================================================
// ACCORDION MOBILE (Sublinks)
// ============================================================
export const MobileSubMenuContainer = styled.div<{ $isOpen: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  overflow: hidden;
  
  /* PERFORMANCE FIX: Evitar 'all'. Animar max-height via CSS não é o ideal, 
     mas é seguro se usarmos opacidade junto e curvas suaves. */
  transition: max-height 0.4s cubic-bezier(0.25, 0.8, 0.25, 1), 
              opacity 0.4s ease, 
              margin-top 0.4s ease;
  will-change: max-height, opacity;

  max-height: ${({ $isOpen }) => ($isOpen ? "400px" : "0")};
  opacity: ${({ $isOpen }) => ($isOpen ? "1" : "0")};
  margin-top: ${({ $isOpen }) => ($isOpen ? "1rem" : "0")};
  padding-left: 2rem;
  border-left: 1px solid rgba(255, 255, 255, 0.1);
  width: 100%;
`;

export const MobileSubLink = styled(MobileNavLink)`
  font-size: 1.8rem; /* Um pouco menor que o pai para hierarquia */
  text-align: center;
  padding: 0.5rem 0;
  color: rgba(255, 255, 255, 0.6);

  &.active {
    color: #f1f1f1;
  }
`;