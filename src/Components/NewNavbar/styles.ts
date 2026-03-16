import styled from "styled-components";

// Container principal da navbar
export const NavbarContainer = styled.nav`
  position: fixed;
  top: 2rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 9999;
  height: 80px;
  width: 70%;
  max-width: 1200px;
  border-radius: 50px;
  background: rgba(26, 26, 46, 0.33);
  backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.11);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 4rem;

  @media (max-width: 768px) {
    height: 70px;
    width: 95%;
    padding: 0 2rem;
    top: 1rem;
  }
`;

// Container do logo
export const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  cursor: pointer;
`;

// Logo com quadrado rosa choque - EXATAMENTE como na imagem
export const Logo = styled.img`
  width: 40px;
  height: 40px;

  @media (max-width: 768px) {
    width: 30px;
    height: 30px;
  }
`;

// Container dos links de navegação - PERFEITAMENTE CENTRALIZADO
export const NavigationContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1.4rem;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);

  @media (max-width: 1024px) {
    display: none;
  }
`;

// Links de navegação
export const NavLink = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.gray100};
  font-size: 1.7rem;
  font-weight: 400 !important;
  font-family: "Manrope", sans-serif;
  cursor: pointer;
  transition: all 0.3s ease-in-out;

  &:hover {
    color: ${({ theme }) => theme.colors.purple500};
    font-weight: 500 !important;
 
  }
`;
// Container dos botões da direita
export const RightContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
`;

// Botão "Vamos Conectar" - EXATAMENTE como na imagem
export const ConnectButton = styled.button`
  background: linear-gradient(135deg, #ed145b,rgb(246, 22, 96));
  border: none;
  border-radius: 17px;
  padding: 1.2rem 3rem;
  color: ${({ theme }) => theme.colors.gray100};
  font-size: 1.6rem;
  font-weight: 600;
  font-family: "Manrope", sans-serif;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(237, 20, 91, 0.11);

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(237, 20, 91, 0.1);
  }

  @media (max-width: 1024px) {
    display: none;
  }

  @media (max-width: 768px) {
    padding: 1rem 2.5rem;
    font-size: 1.4rem;
  }
`;

// Seletor de idioma - EXATAMENTE como na imagem
export const LanguageSelector = styled.button`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: rgba(26, 26, 46, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: ${({ theme }) => theme.colors.gray100};
  font-size: 1.4rem;
  font-weight: 600;
  font-family: "Manrope", sans-serif;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: rgba(237, 20, 91, 0.2);
    border-color: ${({ theme }) => theme.colors.purple500};
  }

  @media (max-width: 768px) {
    width: 40px;
    height: 40px;
    font-size: 1.2rem;
  }
`;

// Menu hamburger para mobile
export const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.gray100};
  font-size: 2.5rem;
  cursor: pointer;

  @media (max-width: 1024px) {
    display: block;
  }
`;

// Menu mobile expandido
export const MobileMenu = styled.div<{ isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(26, 26, 46, 0.44);
  backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: ${({ isOpen }) => (isOpen ? "flex" : "none")};
  flex-direction: column;
  gap: 2rem;
  justify-content: center;
  align-items: center;
  padding: 2rem 0 0 0;
  z-index: 9998;
  min-height: 55vh;
  border-radius: 44px;

  @media (min-width: 1025px) {
    display: none;
  }
`;

export const MobileNavLink = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.gray100};
  font-size: 2rem;
  font-weight: 400;
  font-family: "Manrope", sans-serif;
  cursor: pointer;
  text-align: left;
  padding: 1rem 0;
  transition: color 0.3s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.purple500};
  }
`;

export const MobileConnectButton = styled.button`
  background: linear-gradient(135deg, #ed145b, #d10f43);
  border: none;
  border-radius: 30px;
  padding: 1.5rem 2.5rem;
  color: ${({ theme }) => theme.colors.gray100};
  font-size: 1.6rem;
  font-weight: 600;
  font-family: "Manrope", sans-serif;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 1rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(237, 20, 91, 0.4);
  }
`;
