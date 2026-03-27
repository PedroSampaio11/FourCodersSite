import styled, { keyframes } from "styled-components";

export const FirstWrapper = styled.div`
  width: 100%;
  position: relative;
  overflow: hidden;
  min-height: 95vh; /* Garante que a seção tenha altura para o Canvas respirar */
  background: #000020; /* A sua cor base perfeita */
  isolation: isolate;
  @media (max-width: 1200px) {
    min-height: auto; 
    height: auto;
    padding-bottom: 2rem; 
  }
`;

export const DarkVeilContainer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%; /* Altura total no Desktop */
  z-index: -1;
  pointer-events: none;
  mix-blend-mode: screen;
  opacity: 0.9;

  @media (max-width: 900px) {
    height: 40vh; /* Pega 50% da altura da viewport */
    
    mask-image: linear-gradient(to bottom, black 70%, transparent 100%);
    -webkit-mask-image: linear-gradient(to bottom, black 70%, transparent 100%);
  }
`;

export const FirstContainer = styled.section`
  position: relative;
  z-index: 10; /* Garante que o texto fique acima do canvas */
  width: 100%;
  padding: 12rem 2rem 0 2rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin-top: 0;

  @media (max-width: 900px) {
    padding: 10rem 0.2rem 1rem 0.2rem;
    margin-top: 0;
  }
  @media (min-width: 901px) and (max-width: 1200px) {
    padding: 6rem 2rem 4rem 2rem;
    margin-top: 0;
  }
`;

export const FirstInfo = styled.div`
  width: auto;
  padding: 1rem 0 0 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  @media (max-width: 932px) {
    max-width: 100%;
    margin-bottom: 1rem;
  }
  @media (min-width: 901px) and (max-width: 1200px) {
    padding: 1rem 2rem;
  }
`;


const shineEffect = keyframes`
  to {
    background-position: 200% center;
  }
`;

export const FirstTitle = styled.h1`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 0 0 2rem 0;
  z-index: 20;

  /* 1. PRE-TITLE (Responsivo) */
  .pre-title {
    /* Mobile */
    margin: 0;
    font-size: 1.44rem; 
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.11em;
    color: ${(props) => props.theme.colors.gray100 || "#ffffff"};
    
    /* Design do Badge */
    border: 1px solid rgba(255, 255, 255, 0.11);
    border-radius: 999px;
    padding: 0.4rem 1.2rem;
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(4px);

    /* Tablet e Desktop */
    @media (min-width: 768px) {
      font-size: 2rem;
      padding: 0.5rem 1.5rem;
      margin: 0 0 1rem 0;
    }
  }

  /* Container para evitar pulos de layout */
  .dynamic-text {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 62px; /* Mobile */
    margin: 0;
    padding: 1rem 0;
    
    @media (min-width: 768px) { min-height: 120px; }
    @media (min-width: 1024px) { min-height: 130px; }
  }

  /* 2. HIGHLIGHT (Gigante no Desktop, Fluido no Mobile) */
  .highlight {
    /* MOBILE: Usa 'vw' para a fonte encolher/crescer junto com a tela do celular */
    /* Isso garante que a palavra "Escalabilidade" nunca estoure a lateral */
    font-size: 11vw; 
    font-weight: 800;
    letter-spacing: -0.03em;
    line-height: 1;
    white-space: nowrap;
    margin: 0;
    
    /* TABLET e DESKTOP: Tamanhos fixos que você curtiu */
    @media (min-width: 768px) {
      font-size: 6rem;
    }
    @media (min-width: 1024px) {
      font-size: 9.5rem; /* Ajustado para ficar gigante sem quebrar em telas médias */
    }

    /* O EFEITO SHINY */
    background: linear-gradient(
      120deg,
      ${(props) => props.theme.colors.gray100 || "#e2e8f0"} 20%,
      #ffffff 50%,
      ${(props) => props.theme.colors.gray100 || "#e2e8f0"} 80%
    );
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: ${shineEffect} 4s linear infinite;
    text-shadow: 0px 0px 11px rgba(255, 255, 255, 0.1);

    /* A MÁGICA DO CURSOR ROSA */
    /* Sobrescreve o texto transparente imposto pelo gradiente acima */
    .pink-cursor {
      -webkit-text-fill-color: #ed145b !important;
      color: #ed145b !important;
      font-weight: 300; /* Deixa o traço mais elegante */
      text-shadow: 0px 0px 10px rgba(237, 20, 91, 0.5); /* Glow rosa opcional */
    }
  }

  /* 3. SUB-TITLE (Hierarquia correta) */
  .sub-title {
    /* Mobile */
    font-size: 1.7rem; 
    font-weight: 400;
    color: rgba(255, 255, 255, 0.65);
    margin-top: -0.2rem; 

    /* Tablet e Desktop */
    @media (min-width: 768px) {
      font-size: 2.7rem;
      margin-top: -1rem; /* Mais próximo no desktop para o bloco ficar denso */
    }
    @media (min-width: 1024px) {
      font-size: 3.5rem;
    }
  }
`;

export const FirstSub = styled.p`
  font-size: 2.4rem;
  font-weight: 300;
  color: ${(props) => props.theme.colors.gray600};
  width: 66%;
  letter-spacing: -0.4px;
  margin: 0;
  line-height: 1.33;
  text-align: center;
  strong {
    color: #ed145b;
    font-weight: bold;
  }
  @media (min-width: 319px) and (max-width: 398px) {
    font-size: 1.6rem;
    width: 100%;
  }
  @media (min-width: 399px) and (max-width: 900px) {
    width: 100%;
    font-size: 1.8rem;
    padding: 0;
  }
  @media (min-width: 901px) and (max-width: 1200px) {
    font-size: 1.8rem;
    padding: 0;
    width: 70%;
  }
`;

export const FirstButtonContainer = styled.div`
  margin-top: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  font-family: "Unbounded" !important;
  @media (max-width: 932px) {
    width: 100%;
    padding: 0;
    gap: 0.77rem;
  }
`;

export const EmpresasContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  padding: 3rem 0;

  @media (max-width: 900px) {
    flex-direction: column;
    padding: 3rem 0 0 0;
  }
  @media (min-width: 901px) and (max-width: 1200px) {
    margin-bottom: 0;
  }
`;

export const CarrouselText = styled.p`
  font-size: 1.44rem;
  font-weight: 400;
  max-width: 100%;
  line-height: 1.33;
  color: #a8a8c0;
  padding: 0;
  margin: 0;

  @media (max-width: 762px) {
    max-width: 100%;
    text-align: center;
    display: none !important;
  }
  @media (min-width: 763px) and (max-width: 1200px) {
    max-width: 90%;
    font-size: 1.6rem;
    padding: 0;
  }
`;

export const CarrouselContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 4rem;
  min-height: 5rem;
  width: 100%;
  @media (min-width: 901px) and (max-width: 1200px) {
    width: 50%;
  }
`;

export const CarrouselCardContainer = styled.div`
  min-height: 2.5rem;
  height: 100%;
`;

export const CarrouselCardImage = styled.img`
  height: 2.5rem;
  width: 2.5rem;
  border-radius: 999999px;
  filter: brightness(0.7);
  transition: filter 0.5s;

  &:hover {
    filter: brightness(2);
    cursor: pointer;
  }

  -moz-user-select: none;
  -khtml-user-select: none;
  -webkit-user-select: none;
  user-select: none;
  -moz-user-drag: none;
  -khtml-user-drag: none;
  -webkit-user-drag: none;
  user-drag: none;
`;

export const CarrouselSection = styled.div`
  width: 100%;
  max-width: 1400px;
  margin-top: 4rem; /* Espaço generoso após o botão */
  display: flex;
  align-items: center;
  gap: 3rem;
  padding: 2rem 0;

  @media (max-width: 1024px) {
    flex-direction: column;
    text-align: center;
    margin-top: 1rem;
    padding: 1rem 0;
    gap: 2rem;
  }

  .carrousel-text {
    flex: 0 0 707px; /* Largura fixa para o texto não esticar demais */
    font-size: 1.44rem;
    line-height: 1.33;
    color: ${(props) => props.theme.colors.gray600 || "rgba(255,255,255,0.5)"};
    font-weight: 400;

    @media (max-width: 1024px) {
      flex: 1;
      max-width: 500px;
      font-size: 1rem;
    }
  }

  .carrousel-track {
    flex: 1;
    width: 100%;
    overflow: hidden;
    /* Máscara de transparência nas bordas para o carrossel sumir suavemente */
    mask-image: linear-gradient(
      to right, 
      transparent, 
      black 10%, 
      black 90%, 
      transparent
    );
    -webkit-mask-image: linear-gradient(
      to right, 
      transparent, 
      black 10%, 
      black 90%, 
      transparent
    );
  }
`;