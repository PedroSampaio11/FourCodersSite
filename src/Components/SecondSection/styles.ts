import styled from "styled-components";

export const SecondContainer = styled.section`
  width: 100%;
  padding: 6rem 5%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 100;
  background: #000020; /* Mantendo a consistência do fundo escuro */
  gap: 4rem; /* Controla perfeitamente o espaço entre Título, Cards e Botão */

  /* Responsivo: Tablet e Mobile */
  @media (max-width: 1024px) {
    padding: 5rem 1.5rem;
    gap: 3rem;
  }
`;

export const TitleContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  /* Trava a largura do texto para elegância e leitura (UX) */
  max-width: 800px; 
  gap: 1.5rem; /* Substitui os antigos paddings e margins confusos */

  /* A MÁGICA DA UX MOBILE AQUI */
  @media (max-width: 768px) {
    align-items: flex-start; /* Alinha os blocos de texto à esquerda no Flexbox */
    text-align: left; /* Garante que as quebras de linha respeitem a esquerda */
  }
`;

/* ===== PADRÃO EXATO DO "QUEM SOMOS" ===== */

export const Title = styled.h2`
  font-size: 3.5rem; 
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.04em;
  color: ${(props) => props.theme.colors.gray100 || "#ffffff"};
  margin: 0;

  @media (min-width: 768px) { font-size: 4.5rem; }
  @media (min-width: 1024px) { font-size: 5.5rem; }

  /* PADRÃO DA MARCA: O Ponto Rosa */
  .pink-dot {
    color: #ed145b;
  }
`;

export const Subtitle = styled.p`
  font-size: 1.25rem; /* 20px no mobile */
  line-height: 1.6; 
  color: ${(props) => props.theme.colors.gray600 || "#a0aec0"};
  margin: 0;

  @media (min-width: 768px) { font-size: 1.5rem; } /* 24px no Tablet */
  @media (min-width: 1024px) { font-size: 1.75rem; } /* 28px no Desktop */

  /* HIGHLIGHTS (Palavras em negrito) */
  strong {
    color: ${(props) => props.theme.colors.gray100 || "#ffffff"};
    font-weight: 600;
  }
`;

export const BgImage = styled.img`
  position: absolute;
  height: 100%;
  z-index: -1;
  width: 100%;
  opacity: 0.44;
  left: -77px;
  bottom: -333px;
  /* Recomendo usar object-fit caso essa imagem quebre em telas grandes */
  object-fit: cover; 
`;