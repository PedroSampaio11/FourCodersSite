import styled, { keyframes } from "styled-components";

// --- ANIMAÇÃO DO GLOW ---
const pulseGlow = keyframes`
  0% { opacity: 0.3; transform: translateX(-50%) scaleX(1); }
  50% { opacity: 0.6; transform: translateX(-50%) scaleX(1.2); }
  100% { opacity: 0.3; transform: translateX(-50%) scaleX(1); }
`;

export const FooterContainer = styled.footer`
  position: relative;
  width: 100%;
  overflow: hidden; /* Mantém o brilho dentro do footer */
  padding: 6rem 2rem 4rem 2rem; 
  margin: 0 auto;

  /* A MÁGICA: O Glow do Rodapé */
  &::before {
    content: '';
    position: absolute;
    bottom: -100px; /* Subi um pouco para ficar mais visível */
    left: 50%;
    transform: translateX(-50%);
    width: 60vw;
    height: 200px;
    background: radial-gradient(ellipse at center, rgba(100, 10, 213, 1) 11%, rgba(237, 20, 91, 1) 44%, transparent 70%);
    filter: blur(61px); 
    z-index: 1; /* Fica acima do fundo preto */
    pointer-events: none  !important; 
    animation: ${pulseGlow} 6s ease-in-out infinite;
  }
`;

export const FooterContent = styled.div`
  position: relative;
  z-index: 10;
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 2rem;

  @media (max-width: 900px) {
    display: flex; /* Mudamos para flex no mobile para usar 'order' */
    flex-direction: column;
    text-align: center;
    gap: 3rem;
  }
`;

export const FooterLeft = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 1.8rem;

  @media (max-width: 900px) {
    justify-content: center;
    gap: 1rem;
    order: 2; /* Fica no meio do stack mobile */
  }
`;

export const SocialIcon = styled.img`
  height: 2.2rem; 
  width: 2.2rem;
  opacity: 0.5; 
  transition: all 0.3s ease;
  cursor: pointer;
  filter: grayscale(100%) brightness(1.5);

  &:hover {
    opacity: 1;
    transform: translateY(-4px);
    filter: grayscale(0%) brightness(1); /* Revela a cor original */
  }
`;

export const FooterCenter = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  font-family: "Manrope", sans-serif;
  font-size: 1.3rem;
  color: rgba(255, 255, 255, 0.4);

  .separator {
    opacity: 0.2;
    font-weight: 300;
  }

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 1.2rem;
    order: 3; /* Fica por último no stack mobile */
    .separator { display: none; }
  }
`;

export const FooterText = styled.span``;

export const FooterLink = styled.a`
  color: rgba(255, 255, 255, 0.4);
  text-decoration: none;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    color: #f1f1f1; 
    text-shadow: 0 0 10px rgba(255, 255, 255, 0.3); 
  }

  &.email-link {
    font-family: "Onest", sans-serif;
    font-size: 1.4rem;
    font-weight: 400;
    letter-spacing: 0.04em;
  }
`;

export const FooterRight = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 3rem;

  @media (max-width: 900px) {
    justify-content: center;
    order: 1; /* Fica no topo do stack mobile (Botão Topo) */
  }

  /* Lógica para esconder o email no mobile */
  .email-link {
    @media (max-width: 900px) {
      display: none;
    }
  }
`;

export const BackToTopButton = styled.button`
  background: transparent; 
  border: 1px solid rgba(255, 255, 255, 0.15);
  width: 42px;
  height: 42px;
  border-radius: 50%; 
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.6);
  cursor: pointer;
  transition: all 0.4s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.05); 
    border-color: rgba(255, 255, 255, 0.4);
    transform: translateY(-5px); 
    color: #f1f1f1; 
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2); 
  }

  svg { transition: transform 0.4s ease; }
  &:hover svg { transform: translateY(-2px); }
`;