import React from "react";
import styled from "styled-components";
import { TypesProps } from "./types";

const CardContainer = styled.div`
  width: 320px;
  height: 350px;
  border: 2px solid ${(props) => props.theme.colors.purple500};
  border-radius: 22px;
  box-shadow: 0px 0px 11px 4px rgba(237, 20, 92, 0.77);
  
  padding: 1rem 4rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  justify-content: center;
  img {
    width: 55px;
    height: auto;
    margin: 0;
    animation: float 4s ease-in-out infinite;
  }

  @keyframes float {
    0% {
      transform: translateY(0) scale(1);
    }
    50% {
      transform: translateY(-10px) scale(1.05);
      filter: brightness(1.7);
    }
    100% {
      transform: translateY(0) scale(1);
    }
  }
  transition: all 0.3s ease-in-out;
  &:hover {
    transform: scale(1.05) !important;
    box-shadow: 0px 0px 22px 0px #ed145b !important;
  }

  @media (max-width: 932px) {
    width: 100%;
  }
`;
const CardTitle = styled.h2`
  font-size: 2.2rem;
  padding: 0.5rem 2rem;
  color: transparent;
  background-image: linear-gradient(144deg,  #fff9f6 , #DFDEE3);
 
  -webkit-background-clip: text;
  font-weight: bold;
  margin: 0;
`;

const CardSub = styled.p`
  color: transparent;
  background-image: linear-gradient(144deg,  #fff9f6 , #DFDEE3);
  -webkit-background-clip: text;
  font-size: 1.7rem;
  margin: 0;
  padding: 2rem 0;
`;

export const TemplateCard: React.FC<TypesProps> = ({
  title,
  subtitle,
  img,
  variant = "default"
}) => {
  return (
    <CardContainer
      className={variant}
      data-aos="fade-down"
      data-aos-duration="700"
    >
      <img className={`card-image ${variant}`} src={img} alt={title} />
      <CardTitle>{title}</CardTitle>
      <CardSub>{subtitle}</CardSub>
    </CardContainer>
  );
};
