import React from "react";
import styled from "styled-components";
// IMPORTANTE: Mantenha o caminho correto do seu componente de órbita
import OrbitingCircles from "../OrbitingCircles";

export const TechsSection: React.FC = () => {
  return (
    <SectionWrapper id="techs">
      <PremiumCard>
        <HeaderWrapper>
          <Title data-aos="fade-up" data-aos-duration="700">
            Diferencial Técnico<span className="pink-dot">.</span>
          </Title>
          <Subtitle data-aos="fade-up" data-aos-duration="900">
            Substituímos low-codes limitados por <strong>arquitetura real</strong>. 
            Com React, Node, Next.js e IA, criamos produtos escaláveis em nuvens como 
            <strong> AWS e Azure</strong>. Entregamos código-fonte, GitHub e 
            documentação clara para o seu negócio crescer com <strong>autonomia</strong>.
          </Subtitle>
        </HeaderWrapper>

        <OrbitContainer>
          <OrbitingCircles />
        </OrbitContainer>
      </PremiumCard>
    </SectionWrapper>
  );
};

// ---------------------------------------------------------
// Styled Components Consolidados
// ---------------------------------------------------------

const SectionWrapper = styled.section`
  width: 100%;
  padding: 4rem 5%;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #000020; /* Fundo padrão da FourCoders */

  @media (max-width: 768px) {
    padding: 2rem 1.5rem;
  }
`;

const PremiumCard = styled.div`
  width: 100%;
  max-width: 1400px; 
  padding: 4rem 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: visible; /* Deixa o glow das órbitas respirar */
`;

const HeaderWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 900px; /* Line-length ideal para leitura sênior */
  margin-bottom: 4rem; 
  gap: 1.5rem;
  z-index: 10;

  /* A MÁGICA DA UX MOBILE AQUI */
  @media (max-width: 768px) {
    align-items: flex-start; /* Alinha os blocos de texto à esquerda no Flexbox */
    text-align: left; /* Garante que as quebras de linha respeitem a esquerda */
  }
`;

/* ===== CONSISTÊNCIA VISUAL FOURCODERS ===== */

const Title = styled.h2`
  font-size: 3.5rem; 
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.04em;
  color: ${(props) => props.theme.colors.gray100 || "#ffffff"};
  margin: 0;

  @media (min-width: 768px) { font-size: 4.5rem; }
  @media (min-width: 1024px) { font-size: 5.5rem; }

  /* O PONTO ROSA PADRÃO */
  .pink-dot {
    color: #ed145b;
  }
`;

const Subtitle = styled.p`
  font-size: 1.25rem; /* 20px mobile */
  line-height: 1.6;
  color: ${(props) => props.theme.colors.gray600 || "#A8A8C0"};
  font-weight: 400;
  margin: 0;

  @media (min-width: 768px) { font-size: 1.5rem; }
  @media (min-width: 1024px) { font-size: 1.75rem; }

  /* DESTAQUES NO TEXTO */
  strong {
    color: ${(props) => props.theme.colors.gray100 || "#ffffff"};
    font-weight: 600;
  }
`;

const OrbitContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  
  /* Altura para a órbita não achatar */
  min-height: 450px; 
  
  @media (min-width: 1024px) {
    min-height: 700px;
  }

  @media (max-width: 768px) {
    min-height: 350px;
    /* Ajuste fino para o mobile não cortar os círculos externos */
    transform: scale(0.85);
    margin-top: -2rem;
  }
`;