import styled from "styled-components";

export const FirstWrapper = styled.div`
  width: 100%;
  position: relative;
  overflow: hidden;
  background: #000022;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  isolation: isolate; /* Garante que os pseudo-elements fiquem atrás */

  /* Aurora boreal animada */
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(
        ellipse at top left,
        rgba(122, 112, 207, 0.044) 0%,
        transparent 60%
      ),
      radial-gradient(
        ellipse at bottom right,
        rgba(237, 20, 92, 0.22) 0%,
        transparent 70%
      ),
      radial-gradient(
        ellipse at center,
        rgba(0, 128, 255, 0.022) 0%,
        transparent 60%
      );
    animation: auroraMove 30s infinite ease-in-out alternate;
    filter: blur(80px);
    opacity: 0.6;
    z-index: -2;
    pointer-events: none;
  }

  /* Gradient para transição suave com #000022 no final */
  &::after {
    content: "";
    position: absolute;
    bottom: 0;
    height: 200px;
    width: 100%;
    background: linear-gradient(to bottom, transparent, #000022);
    z-index: -1;
    pointer-events: none;
  }

  /* Conteúdo acima dos efeitos */
  > * {
    position: relative;
    z-index: 1;
  }

  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  transition: background 0.5s ease;

  @keyframes auroraMove {
    0% {
      transform: translateY(0%) scale(1);
    }
    100% {
      transform: translateY(-10%) scale(1.1);
    }
  }
`;

export const FirstContainer = styled.section`
  width: 100%;
  padding: 12rem 2rem 0 2rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin-top: 0;

  @media (max-width: 900px) {
    padding: 10rem 0.2rem 4rem 0.2rem;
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

export const FirstTitle = styled.h1`
  font-size: 11rem;
  letter-spacing: -4px;
  margin: 0;
  text-align: center;
  font-weight: bold;
  width: 77%;
  line-height: 1.22;
  background-image: linear-gradient(120deg, #fa4f4f, #ed145b);
  -webkit-background-clip: text;
  color: transparent;
  filter: brightness(1);
  transition: 0.3s ease-in-out;
  padding: 1.2rem 0;
  margin-bottom: 2rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  .static-text {
    font-size: 11rem;
    letter-spacing: -4px;
    line-height: 1.22;
    background-image: linear-gradient(120deg, #fa4f4f, #ed145b);
    -webkit-background-clip: text;
    color: transparent;
  }

  .dynamic-text {
    font-size: 11rem;
    letter-spacing: -3px;
    line-height: 1.22;
  }

  .highlight {
    background: linear-gradient(120deg, #fa4f4f, #ed145b);
    color: ${(props) => props.theme.colors.gray100};
    font-size: 11rem;
    letter-spacing: -3px;
  }
  @media (min-width: 319px) and (max-width: 398px) {
    font-size: 3.1rem;
    line-height: 1.22;
    letter-spacing: -1px;
    padding: 0.4rem 0;
    gap: 0.2rem;
    width: 100%;

    .static-text {
      font-size: 3.1rem;
      letter-spacing: -1px;
    }

    .dynamic-text {
      font-size: 3.1rem;
      letter-spacing: -1px;
    }

    .highlight {
      font-size: 3.1rem;
      letter-spacing: -2px;
      white-space: nowrap;
    }
  }
  @media (min-width: 399px) and (max-width: 499px) {
    font-size: 4rem;
    line-height: 1.22;
    letter-spacing: -2px;
    padding: 1rem 0 1rem 0rem;
    gap: 0.3rem;
width: 100%;

    .static-text {
      font-size: 4.1rem;
      letter-spacing: -2px;
    }

    .dynamic-text {
      font-size: 4rem;
      letter-spacing: -2px;
    }

    .highlight {
      font-size: 4rem;
    }
  }

  @media (min-width: 500px) and (max-width: 900px) {
    font-size: 5rem;
    line-height: 1.1;
    padding: 1rem 0 1rem 0.5rem;
    gap: 0.4rem;
    width: 100%;

    .static-text {
      font-size: 5rem;
      letter-spacing: -2px;
    }

    .dynamic-text {
      font-size: 5rem;
      letter-spacing: -2px;
    }

    .highlight {
      font-size: 5rem;
    }
  }
  @media (min-width: 901px) and (max-width: 1200px) {
    font-size: 5rem;
    line-height: 1.1;
    padding: 1rem 0 1rem 0.5rem;
    width: 70%;
    gap: 0.4rem;

    .static-text {
      font-size: 5rem;
      letter-spacing: -2px;
    }

    .dynamic-text {
      font-size: 5rem;
      letter-spacing: -2px;
    }

    .highlight {
      font-size: 5rem;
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
  font-family: "Unbounded" !important;
  @media (max-width: 932px) {
    width: 100%;
    padding: 0;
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
  font-size: 1.5rem;
  font-weight: 400;
  max-width: 31%;
  color: #A8A8C0;
  padding: 0;
  margin: 0;

  @media (max-width: 900px) {
    max-width: 100%;
    text-align: center;
    font-size: 1.44rem;
  }
  @media (min-width: 901px) and (max-width: 1200px) {
    max-width: 50%;
    font-size: 1.44rem;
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
