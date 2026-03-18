import React from "react";
import styled from "styled-components";
// IMPORTANTE: Ajuste o caminho de importação da sua órbita conforme a sua estrutura de pastas
import OrbitingCircles from "../OrbitingCircles";

export const TechsSection: React.FC = () => {
  return (
    <SectionWrapper>
      <PremiumCard>
        {/* O Cabeçalho com o Line Length perfeito para leitura */}
        <HeaderWrapper>
          <Title data-aos="fade-right" data-aos-duration="700">Arquitetura Digital de Elite.</Title>
          <Subtitle data-aos="fade-left" data-aos-duration="700">
            Esqueça sistemas lentos e códigos legados. Nossa engenharia une as linguagens de programação mais modernas à infraestrutura em nuvem mais robusta do mercado. O resultado? Produtos digitais ultrarrápidos, à prova de falhas e prontos para dominar o seu setor.
          </Subtitle>
        </HeaderWrapper>

        {/* Consumindo o componente da Órbita que já está inteligente e animado */}
        <OrbitContainer>
          <OrbitingCircles />
        </OrbitContainer>
      </PremiumCard>
    </SectionWrapper>
  );
};

// ---------------------------------------------------------
// Styled Components Premium
// ---------------------------------------------------------

const SectionWrapper = styled.section`
  width: 100%;
  padding: 4rem 2rem; /* Respiro externo da seção */
  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: 768px) {
    padding: 2rem 1rem;
  }
`;

const PremiumCard = styled.div`
  width: 100%;
  max-width: 1400px; 
  
  padding: 8rem 2rem; /* Espaçamento interno gigante para luxo visual */
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: hidden; /* Se a órbita vazar, corta suavemente aqui */

  @media (max-width: 768px) {
    padding: 5rem 1rem;
    border-radius: 32px;
  }
`;

const HeaderWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 860px; /* Força a quebra de linha igual ao print */
  margin-bottom: 1rem; /* Distância entre o texto e a órbita */
  gap: 1.5rem;
  position: relative;
  z-index: 10;
`;

const Title = styled.h2`
  font-size: 5.5rem;
  font-weight: 700;
  color: #ed145b;
  letter-spacing: -0.03em;
  margin: 0;

  @media screen and (max-width: 777px) {
    font-size: 3.4rem;
    width: 100%;
    margin: 0;
  }
      @media (min-width: 778px) and (max-width: 1200px) {
      font-size: 4.4rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.94rem;
  line-height: 1.33;
  color: #A8A8C0; /* Cinza sofisticado para não brigar com o título */
  font-weight: 400;
  margin: 0;
  width: 99%; 

  @media screen and (max-width: 777px) {
    font-size: 1.8rem;
    margin-bottom: 1rem;
    width: 100%;
  }
    @media (min-width: 778px) and (max-width: 1200px) {
      font-size: 2rem;
  }
`;

const OrbitContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  
  /* Ajuste de altura mínima para garantir que os anéis não fiquem cortados verticalmente */
  min-height: 600px; 
  
  @media (max-width: 768px) {
    min-height: 400px;
  }
`;