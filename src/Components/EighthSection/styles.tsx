import styled from "styled-components";

export const EighthSectionContainer = styled.section`
  padding: 6rem 5%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 10;
  margin: 4rem 0;

  @media (max-width: 1024px) {
    padding: 5rem 1.5rem;
    margin: 2rem 0;
  }
`;

export const TitleContainer = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 3rem;

  @media (max-width: 1024px) {
    text-align: center;
  }
`;

export const TitleBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 900px;
  gap: 1.5rem;
`;

/* ===== DESIGN SYSTEM FOURCODERS ===== */

export const Title = styled.h2`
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

export const SubTitle = styled.p`
  font-size: 1.25rem;
  line-height: 1.6;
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

/* ===== CARDS E CARROSSEL ===== */

export const FeedbackFixContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 3rem;
  padding: 0 5%;
  margin: 4rem 0;
  max-width: 1400px;

  @media (max-width: 1024px) {
    display: none;
  }
`;

export const CardContainer = styled.div<{ fix: boolean }>`
  width: 33%;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 3rem 2.5rem;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.03); /* Fundo sutil premium */
  border: 1px solid rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.2);
  cursor: ${({ fix }) => (fix ? "default" : "grab")};
  transition: all 0.4s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    transform: translateY(-5px);
  }

  &:active {
    cursor: ${({ fix }) => (fix ? "default" : "grabbing")};
  }

  @media (max-width: 1024px) {
    width: 100%;
  }
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const CardUserInfo = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 1rem;
`;

export const CardUserImage = styled.img`
  border-radius: 50%;
  width: 3.5rem;
  height: 3.5rem;
  object-fit: cover;
`;

export const CardUserName = styled.p`
  font-size: 1.25rem;
  font-weight: 600;
  color: ${(props) => props.theme.colors.gray100 || "#ffffff"};
  margin: 0;
`;

export const CardAvaliationBox = styled.div`
  display: flex;
  align-items: center;
  gap: 0.2rem;
`;

export const CardAvaliationStar = styled.img`
  width: 1.25rem;
  height: 1.25rem;
  object-fit: contain;
`;

export const CardText = styled.p`
  font-size: 1.1rem;
  font-weight: 400;
  color: ${(props) => props.theme.colors.gray600 || "#A8A8C0"};
  line-height: 1.6;
  margin: 0;
`;

export const FeedbacksCarrouselContainer = styled.div`
  max-width: 100vw;
  padding: 2rem 0;
  margin: 0 0 4rem;
`;

export const Button = styled.button`
  border: none;
  font-size: 1.5rem;
  font-weight: 700;
  padding: 1.5rem 4rem;
  letter-spacing: -0.5px;
  cursor: pointer;
  position: relative;
  border-radius: 999px; /* Padrão pílula mais elegante */
  overflow: hidden;
  transition: all 0.3s;
  font-family: "Onest", sans-serif !important;
  background: #ed145b;
  color: #ffffff;
  margin-top: 2rem;

  &:hover {
    transform: scale(1.02);
    box-shadow: 0 10px 30px -10px rgba(237, 20, 91, 0.5);
  }

  &:before {
    content: "";
    position: absolute;
    left: -4em;
    width: 4em;
    height: 100%;
    top: 0;
    transition: transform 0.6s ease-in-out;
    background: linear-gradient(
      to right,
      transparent 1%,
      rgba(255, 255, 255, 0.4) 40%,
      rgba(255, 255, 255, 0.4) 60%,
      transparent 100%
    );
  }

  &:hover:before {
    transform: translateX(30em);
  }

  @media (max-width: 1024px) {
    font-size: 1.25rem;
    padding: 1.25rem 3rem;
  }
`;