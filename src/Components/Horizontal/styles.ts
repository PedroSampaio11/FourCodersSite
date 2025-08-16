// src/components/Horizontal/styles.ts
import styled from "styled-components";

export const ScrollWrapper = styled.section`
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  margin: 4rem 0;
  z-index: 100;
  border-radius: 22px;
  pointer-events: none;

  @media screen and (max-width: 768px) {
    height: auto;
    overflow: visible;
    pointer-events: all;
    margin-bottom: 6rem;
  }
`;

export const ScrollContent = styled.div`
  display: flex;
  height: 100%;
  width: max-content;

  @media screen and (max-width: 768px) {
    flex-direction: column;
    gap: 2rem;
    width: 100%;
    height: auto;
  }
`;

//  reutilizavel
const basePanel = `
  min-width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  textalign: center;
  font-weight: bold;
  border-radius: 22px;
  flex-direction: column;
  gap: 2rem;
  padding: 2rem;
  pointer-events: all;

  @media (max-width: 768px) {
    min-width: 100%;
    font-size: 2.8rem;
    height: auto;
    padding: 4rem 1rem;
    font-size: 2rem;
  }
`;
//  reutilizavel
export const Panel = styled.div`
  ${basePanel}
  background: linear-gradient(145deg, #000022, #000020);
  color: white;
`;

export const Panel2 = styled.div`
  ${basePanel}
  background-color: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  color: #fff;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
  transition: background 0.5s ease-in-out;
`;

export const Panel3 = styled.div`
  ${basePanel}
  background: linear-gradient(145deg, #fff9f6, #fff);
  color: black;
  transition: background 0.5s ease-in-out;
  @media (max-width: 768px) {
    background: none;
    background-color: rgba(255, 255, 255, 0.11);
    color: white;
  }
`;

export const Panel4 = styled.div`
  ${basePanel}
  background-color: #ed145b;
  color: black;
  transition: background 0.5s ease-in-out;
  p{
    color: #000022;
  }
`;

export const GradientText = styled.span`
  background: linear-gradient(90deg, #ed145b, #ff6f61, #ed145b);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
`;

export const WhiteText = styled.span`
  background: linear-gradient(90deg, #e7e7e7, #fff9f6, #e7e7e7);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  font-weight: bold;
`;

export const PinkText = styled.span`
  background: linear-gradient(90deg, #c5114d, #ed145b, #ed145b, #c5114d);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  font-weight: bold;

    @media (max-width: 768px) {
  background: linear-gradient(90deg, #fff9f6, #ed145b,#ed145b, #fff9f6);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  font-weight: bold;
  }
`;

export const DarkBlueText = styled.span`
  background: linear-gradient(90deg, #000022, #000044, #000022);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  font-weight: bold;
`;

export const CTAButton = styled.button`
  font-size: 2rem;
  font-weight: bold;
  padding: 2rem 5rem;
  letter-spacing: -1px;
  cursor: pointer;
  position: relative;
  border-radius: 28px;
  overflow: hidden;
  transition: all 0.3s;
  font-family: "Onest" !important;
  background-color: #fff9f6;
  color: #ed145b;
  margin-top: 4rem;
  border: none;
  &:hover {
    font-weight: bolder;
    filter: brightness(1);
    box-shadow:
      inset 0 0 10px rgba(237, 20, 92, 0.44),
      0 0 9px 3px rgba(237, 20, 92, 0.44);
    border: 2px solid #ed145c;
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
      #ed145b 40%,
      rgb(253, 21, 99) 60%,
      transparent 100%
    );
  }

  &:hover:before {
    transform: translateX(27em);
  }
`;

export const Sub = styled.p`
  width: 44%;
  text-align: center;
  font-size: 1.88rem;
  @media (max-width: 768px) {
    font-size: 1.77rem;
    width: 77%;
  }
`;
