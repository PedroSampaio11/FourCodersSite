import styled from "styled-components";

export const TenthSectionContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center; /* Centraliza conteúdo no eixo cruzado */
  gap: 4rem;
  border-radius: 12px;
  margin: 0 auto;
  background: url("/images/bannerGlass.png") no-repeat center center;
  background-size: cover;
  height: 500px;
  width: 100%;

  @media (max-width: 1180px) {
    height: 380px;
    gap: 3rem;
  }

  @media (max-width: 932px) {
    height: 280px;
    gap: 2rem;
  }

  @media (max-width: 768px) {
    height: 220px;
    padding: 0 1.5rem;
    gap: 1.5rem;
  }

  @media (max-width: 480px) {
    height: 180px;
    padding: 0 1rem;
  }
`;

export const Info = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2rem;
  flex-wrap: wrap;
  text-align: center;

  @media (max-width: 768px) {
    gap: 1rem;
  }
`;

export const Text = styled.h2`
  font-size: 8rem;
  letter-spacing: -2.2px;
  font-weight: 500;
  color: #fff6f6;
  text-align: center;

  strong {
    font-weight: bolder;
  }

  @media (max-width: 1180px) {
    font-size: 5rem;
  }

  @media (max-width: 768px) {
    font-size: 3rem;
  }

  @media (max-width: 480px) {
    font-size: 2.44rem;
    letter-spacing: -1px;
  }
`;

export const Logo = styled.img`
  height: 77px;
  width: 77px;
  filter: brightness(0) invert(1);

  @media (max-width: 768px) {
    width: 40px;
    height: 40px;
  }

  @media (max-width: 480px) {
    width: 22px;
    height: 22px;
  }
`;

export const Container = styled.div`
  display: flex;
  justify-content: center;
  padding: 0 8rem 0 0;

  @media (max-width: 768px) {
    padding: 0;
  }
`;

export const Button = styled.button`
  border: none;
  font-size: 2.8rem;
  font-weight: bold;
  padding: 2.2rem 7rem;
  text-align: center;
  letter-spacing: -1px;
  cursor: pointer;
  position: absolute;
  z-index: 10;
  border-radius: 22px;
  font-family: "Onest", sans-serif !important;
  overflow: hidden;
  transition: all 0.3s ease-in-out;

  display: flex;
  justify-content: center;
  align-items: center;
  /* Glassmorphism */
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(14px) saturate(180%);
  -webkit-backdrop-filter: blur(14px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: #ffffff;
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);

  &:hover {
    font-weight: bolder;
    background: rgba(255, 255, 255, 0.15);
  }

  &:before {
    content: "";
    position: absolute;
    left: -4em;
    width: 4em;
    height: 100%;
    top: 0;
    transition: transform 0.4s ease-in-out;
    background: linear-gradient(
      to right,
      transparent 1%,
      rgba(255, 255, 255, 0.77) 40%,
      rgba(255, 255, 255, 0.77) 60%,
      transparent 100%
    );
    z-index: 0;
  }

  &:hover:before {
    transform: translateX(27em);
  }

  @media (max-width: 678px) {
    font-size: 1.4rem;
  padding: 1rem 2rem;
  border-radius: 22px;
  }
`;
