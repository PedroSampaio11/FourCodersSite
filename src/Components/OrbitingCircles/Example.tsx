/**
 * Exemplo de Integração: Seção Hero com OrbitingCircles
 * 
 * Este arquivo pode ser usado como base para integrar o componente
 * de órbitas na sua Hero Section com estilo profissional.
 * 
 * Copie este código para um novo componente ou adapte a FirstSection
 */

import styled from "styled-components";
import OrbitingCircles from "../OrbitingCircles";

export const OrbitingHeroExample = () => {
  return (
    <HeroWrapper>
      <HeroContent>
        <HeroTitle data-aos="fade-in" data-aos-duration="700">
          Desenvolvemos com <span className="highlight">.</span>
        </HeroTitle>
        <HeroSubtitle data-aos="fade-in" data-aos-duration="700">
          Tech stack robusto para soluções escaláveis e de alta performance
        </HeroSubtitle>
      </HeroContent>

      <OrbitSection>
        <OrbitingCircles 
        />
        <OrbitLabel>Ecossistema de Tecnologias Premium</OrbitLabel>
      </OrbitSection>
    </HeroWrapper>
  );
};

// ============================================================
// Styled Components
// ============================================================

const HeroWrapper = styled.section`
  width: 100%;
  padding: 8rem 2rem 6rem;
  background: linear-gradient(
    180deg,
    #000022 0%,
    #000020 50%,
    #000022 100%
  );
  display: flex;
  flex-direction: column;
  gap: 6rem;
  align-items: center;
  position: relative;
  overflow: hidden;

  /* Efeito de aurora boreal sutil */
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(
      ellipse at center,
      rgba(237, 20, 91, 0.05) 0%,
      transparent 70%
    );
    pointer-events: none;
    z-index: 0;
    filter: blur(100px);
  }

  /* Gradiente de fade no bottom */
  &::after {
    content: "";
    position: absolute;
    bottom: 0;
    height: 200px;
    width: 100%;
    background: linear-gradient(to bottom, transparent, #000022);
    pointer-events: none;
    z-index: 1;
  }

  /* Conteúdo acima dos efeitos */
  > * {
    position: relative;
    z-index: 2;
  }

  @media (max-width: 768px) {
    padding: 6rem 1.5rem 4rem;
    gap: 4rem;
  }

  @media (max-width: 480px) {
    padding: 4rem 1rem 3rem;
    gap: 3rem;
  }
`;

const HeroContent = styled.div`
  max-width: 800px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const HeroTitle = styled.h1`
  font-family: 'Onest', sans-serif;
  font-size: 5rem;
  font-weight: bold;
  color: ${({ theme }) => theme.colors.white};
  line-height: 1.1;
  letter-spacing: -0.02em;

  .highlight {
    color: ${({ theme }) => theme.colors.purple500};
    font-size: 1.2em;
  }

  @media (max-width: 768px) {
    font-size: 3.5rem;
  }

  @media (max-width: 480px) {
    font-size: 2.5rem;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.8rem;
  color: ${({ theme }) => theme.colors.gray600};
  line-height: 1.5;
  max-width: 600px;
  margin: 0 auto;

  @media (max-width: 768px) {
    font-size: 1.4rem;
  }

  @media (max-width: 480px) {
    font-size: 1.2rem;
  }
`;

const OrbitSection = styled.div`
  width: 100%;
  max-width: 900px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3rem;
`;

const OrbitLabel = styled.p`
  font-size: 1.4rem;
  color: ${({ theme }) => theme.colors.gray600};
  text-align: center;
  font-style: italic;

  @media (max-width: 768px) {
    font-size: 1.2rem;
  }

  @media (max-width: 480px) {
    font-size: 1rem;
  }
`;

export default OrbitingHeroExample;
