import styled from "styled-components";

export const FourthContainer = styled.section`
  width: 100%;
  padding: 6rem 5%;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #000020; /* Fundo padrão FourCoders */
  z-index: 20;

  @media (max-width: 1024px) {
    padding: 5rem 1.5rem;
  }
`;

export const FourthTitleContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 900px;
  gap: 1.5rem;
  margin-bottom: 4rem; /* Respiro antes de iniciar a timeline */

  /* A MÁGICA DA UX MOBILE APLICADA AQUI */
  @media (max-width: 768px) {
    align-items: flex-start; /* Alinha os blocos à esquerda */
    text-align: left; /* Garante a leitura fluida */
  }
`;

/* ===== DESIGN SYSTEM FOURCODERS ===== */

export const FourthTitle = styled.h2`
  font-size: 3.5rem; 
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.04em;
  color: ${(props) => props.theme.colors.gray100 || "#ffffff"};
  margin: 0;

  @media (min-width: 768px) { font-size: 4.5rem; }
  @media (min-width: 1024px) { font-size: 5.5rem; }

  /* O PONTO ROSA */
  .pink-dot {
    color: #ed145b;
  }
`;

export const FourthSub = styled.p`
  font-size: 1.55rem; 
  line-height: 1.5; 
  color: ${(props) => props.theme.colors.gray600 || "#A8A8C0"};
  font-weight: 400;
  margin: 0;

  @media (min-width: 768px) { font-size: 1.5rem; }
  @media (min-width: 1024px) { font-size: 1.75rem; }

  strong {
    color: ${(props) => props.theme.colors.gray100 || "#ffffff"};
    font-weight: 600;
  }
`;

/* ===== ESTRUTURA DO PROGRESSO ===== */

export const ProgressContainer = styled.div`
  display: flex;
  width: 100%;
  max-width: 1200px; /* Limita a expansão em telas Ultra-Wide */
  margin-bottom: 6rem;

  @media (max-width: 1024px) {
    margin-bottom: 3rem;
  }
`;

export const ProgressBarContainer = styled.div`
  width: 15%; /* Reduzi a largura para a barra não empurrar muito os textos pro lado */
  display: flex;
  justify-content: center;
  padding: 2rem 0;

  @media (max-width: 768px) {
    width: 20%; /* Dá um pouco mais de área de clique/toque no mobile */
  }
`;

export const ProgressBar = styled.div`
  height: 100%;
  width: 6px; /* Barra ligeiramente mais fina e elegante */
  background: rgba(255, 255, 255, 0.05); /* Fundo sutil para contrastar com o brilho */
  border-radius: 12px;
  position: relative;
`;

export const ProgressBarColor = styled.div`
  background: linear-gradient(120deg, #ed145b, #fa4f4f);
  box-shadow: 0 0 20px 2px rgba(237, 20, 92, 0.5); /* Glow ajustado para não "sujar" a tela */
  width: 100%;
  transition: height 0.6s cubic-bezier(0.25, 0.1, 0.25, 1); /* Transição mais suave e orgânica */
  border-radius: 12px;
  position: absolute;
  top: 0;
  left: 0;
`;

export const StageContainer = styled.div`
  display: flex;
  flex: 1; /* Ocupa o restante da tela à direita da barra */
  justify-content: center;
  flex-direction: column;
  gap: 6rem; /* Distância de leitura confortável entre as etapas */
  padding: 2rem 0;

  @media (max-width: 768px) {
    gap: 4rem;
    padding: 1rem 0;
  }
`;