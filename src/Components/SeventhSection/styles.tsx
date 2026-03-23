import styled from "styled-components";

export const SeventhSectionContainer = styled.section`
  position: relative;
  overflow: hidden;
  padding: 7rem 2rem;
  display: flex;
  justify-content: space-between;
  margin-bottom: 2rem;
  margin-top: 6rem;
  background-color: transparent;
  z-index: 0;

  @media (max-width: 932px) {
    padding: 4rem 1rem 0 1rem;
    margin-top: 2rem;
    flex-direction: column;
  }

  &::after {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    height: 1px;
    width: 100%;
    background: linear-gradient(
      to right,
      rgba(255, 255, 255, 0.08) 0%,
      rgba(255, 255, 255, 0.03) 30%,
      rgba(255, 255, 255, 0) 100%
    );
    z-index: 2;
    pointer-events: none;

    @media (max-width: 932px) {
      display: none;
    }
  }

  /* Aqui: desliga o gradiente no mobile */
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to bottom,
      rgba(0, 0, 34, 0.0) 0%,
      rgba(0, 0, 34, 0) 40%,
      rgba(0, 0, 34, 0) 60%,
      rgba(0, 0, 34, 0.8) 100%
    );
    z-index: 1;
    pointer-events: none;

    @media (max-width: 932px) {
      background: transparent;
    }
  }
  .blur-bg {
    position: absolute;
    z-index: -1;
    width: 88rem;
    height: 88rem;
    top: 20rem;
    left: -40rem;
    background: radial-gradient(
      circle at 35% 65%,
      rgba(237, 20, 91, 0.77) 0%,
      rgba(108, 60, 207, 0.77) 30%,
      rgba(148, 74, 87, 0.44) 60%,
      rgba(0, 0, 34, 0.2) 85%,
      rgba(0, 0, 34, 0) 100%
    );
    filter: blur(157px);
    z-index: -1; /* <<< aqui mudou para -1 */
    border-radius: 50%;
    animation: fadeBlur 12s ease-in-out infinite alternate;
    pointer-events: none;
    transition: all 0.3s ease;

    @media (max-width: 932px) {
      width: 45rem;
      height: 45rem;
      bottom: -20rem;
      left: -20rem;
      filter: blur(120px);
      opacity: 0.6;
      animation: none;
      background: radial-gradient(
        circle at 50% 70%,
        rgba(237, 20, 91, 0.44) 0%,
        rgba(108, 60, 207, 0.333) 40%,
        rgba(148, 74, 87, 0.22) 70%,
        rgba(0, 0, 34, 0) 100%
      );
    }
  }

  @keyframes fadeBlur {
    0% {
      transform: scale(1) rotate(0deg);
    }
    50% {
      transform: scale(1.05) rotate(15deg);
    }
    100% {
      transform: scale(1) rotate(-10deg);
    }
  }
`;

export const SeventhSectionLeft = styled.div`
  width: 45%;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  z-index: 100;
  position: relative;
  @media (max-width: 932px) {
    width: 100%;
  }
`;

export const PreTitle = styled.p`
  color: ${(props) => props.theme.colors.purple500};
  font-weight: 800;
  font-size: 2.2rem;
  z-index: 2;
`;

export const InfosContainer = styled.div`
  display: flex;
  flex-direction: column;
  jusify-content: flex-start;
  align-items: flex-start;
  max-width: 80%;
  z-index: 100;

  @media (max-width: 932px) {
    max-width: 100%;
  }
`;

export const Title = styled.h2`
  font-size: 3.3rem;
  font-weight: 800;
  color: ${(props) => props.theme.colors.gray100};
  line-height: 1.2;
`;

export const Description = styled.p`
  font-size: 1.6rem;
  font-weight: 400;
  padding: 0.5rem 0 0 0;
  color: ${(props) => props.theme.colors.gray600};
  line-height: 1.33;
`;

export const Link = styled.a`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 0.5rem;
  text-decoration: none;
  transition:
    gap 0.3s,
    opacity 0.5s,
    transform 0.5s !important;
  cursor: pointer;
  z-index: 10;

  &:hover {
    gap: 1rem;
  }
`;

export const LinkText = styled.a`
  color: ${(props) => props.theme.colors.purple500};
  font-weight: 800;
  font-size: 1.6rem;
  filter: brightness(1.1);
`;

export const LinkIcon = styled.img`
  height: 2.2rem;
  width: 2.2rem;
  filter: brightness(1.1);
`;

export const SeventhSectionRight = styled.div`
  width: 55%;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: flex-start;
    z-index: 100;
  @media (max-width: 932px) {
    width: 100%;
  }
`;

export const AccordionCard = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  border-radius: 12px;
  background-color: transparent;
  color: ${({ theme }) => theme.colors.gray100};
  z-index: 100;
  -moz-user-select: none;
  -khtml-user-select: none;
  -webkit-user-select: none;
  user-select: none;
  -moz-user-drag: none;
  -khtml-user-drag: none;
  -webkit-user-drag: none;
  user-drag: none;

  &::after {
    content: "";
    display: block;
    width: 100%;
    height: 1.4px;
    background: linear-gradient(
      90deg,
      transparent 14%,
      ${({ theme }) => theme.colors.purple500} 50%,
      transparent 86%
    );
    filter: brightness(1.1);
    transition: width 0.4s;
    border-radius: 4px;
  }
`;

export const AccordionCardTitle = styled.h5`
lineheight: 1.33;
font-size: 1.66rem;
  @media (max-width: 932px) {
    font-size: 1.8rem;
  }

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }

  font-weight: 600;
`;

export const AccordionCardIcon = styled.img<{ active: boolean }>`
  width: 3rem;
  height: 3rem;
  transform: rotate(${({ active }) => (active ? "-180deg" : "0")});
  transition: transform 0.4s;
  margin-left: 2rem;
`;

export const AccordionCardPreviewContainer = styled.div`
  z-index: 100;
  padding: 3rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;

  appearance: none;
  -moz-appearance: none;
  -webkit-appearance: none;
`;

export const AccordionCardContent = styled.div<{ active: boolean }>`
  opacity: ${({ active }) => (active ? "1" : "0")};
  height: ${({ active }) => (active ? "auto" : "0")};
  font-size: 1.6rem;
  font-weight: 500;
  color: ${(props) => props.theme.colors.gray600};
  padding: 0 3rem ${({ active }) => (active ? "3rem" : 0)};
  transition: 0.5s linear ${({ active }) => (active ? "" : ", opacity 0s")};
  @media screen and (max-width: 906px) {
    font-size: 1.6rem !important;
  }
`;

export const AccordionPreText = styled.p`
  font-size: 1.8rem;
  letter-spacing: 0.3rem;
  line-height: 1.33;
  color: ${(props) => props.theme.colors.gray600};
`;
