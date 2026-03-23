import styled from "styled-components";

export const Container = styled.section`
  width: 100%;
  min-height: 100vh;
  padding: 4rem 5%; 
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 4rem; 
  position: relative;
  background: #000020;

  /* RESPONSIVO PERFEITO: Tablet e Mobile */
  @media (max-width: 1024px) {
    flex-direction: column; /* Empilha: Texto em cima, Vídeo embaixo */
    padding: 2rem 1rem;
    gap: 3rem; /* Respiro entre o texto e o vídeo no celular */
    min-height: auto;
  }
`;

export const Infos = styled.div`
  flex: 1;
  max-width: 650px; 
  display: flex;
  flex-direction: column;
  justify-content: center;

  @media (max-width: 1024px) {
    max-width: 100%; /* No mobile, o texto solta a amarra e usa todo o espaço */
    align-items: flex-start; 
  }
`;

export const Title = styled.h2`
  font-size: 3.5rem; 
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.04em;
  color: ${(props) => props.theme.colors.gray100 || "#ffffff"};
  margin: 0 0 1.5rem 0;

  @media (min-width: 768px) { font-size: 4.5rem; }
  @media (min-width: 1024px) { font-size: 5.5rem; }

  /* PADRÃO DA MARCA: O Ponto Rosa */
  .pink-dot {
    color: #ed145b;
  }
`;

export const SubTitle = styled.p`
  font-size: 1.25rem; 
  line-height: 1.6; 
  color: ${(props) => props.theme.colors.gray600 || "#a0aec0"};
  margin: 0;

  @media (min-width: 768px) { font-size: 1.5rem; } 
  @media (min-width: 1024px) { font-size: 1.75rem; } 

  /* HIGHLIGHTS (Palavras em negrito) */
  strong {
    color: ${(props) => props.theme.colors.gray100 || "#ffffff"};
    font-weight: 600;
  }
`;

export const Right = styled.div`
  flex: 1;
  max-width: 550px; 
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;

  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 24px;
  padding: 8px; 
  box-shadow: 0 20px 50px -10px rgba(0, 0, 32, 0.8);

  /* No mobile, a moldura do vídeo assume a largura total sem quebrar a tela */
  @media (max-width: 1024px) {
    max-width: 100%;
    width: 100%;
  }
`;

export const Video = styled.video`
  width: 100%;
  height: auto;
  border-radius: 16px; 
  object-fit: cover;
  display: block; 
`;