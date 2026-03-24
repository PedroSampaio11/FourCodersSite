import React from "react";
import { BtnProps } from "./types";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";

export const Buttons: React.FC<BtnProps> = ({
  txt,
  onClick,
  type = "button",
}) => {
  const navigate = useNavigate();
  return (
    <StyledWrapper onClick={() => navigate("/redirect")}>
      <StyledButton
        onClick={onClick}
        type={type}
        data-aos="zoom-in"
        data-aos-duration="600"
      >
        {txt}
      </StyledButton>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  z-index: 9999;
  display: flex;
  justify-content: center;
  align-items: center;
  animation: float1 4s ease-in-out infinite;
  font-family: "Onest" !important;
  @keyframes float1 {
    0% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-1px);
    }
    100% {
      transform: translateY(0);
    }
  }
`;

const StyledButton = styled.button`
  font-size: 2.8rem;
  font-weight: bold;
  padding: 2rem 7rem;
  letter-spacing: -1px;
  cursor: pointer;
  position: relative;
  border-radius: 33px;
  overflow: hidden;
  transition: all 0.3s;
  font-family: "Onest" !important;
  border: 2px solid #ed145b;
  background-color: #ed145b;
  color: #fff9f6;
  margin-top: 2rem;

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
      rgba(255, 240, 245, 0.99) 40%,
      rgba(255, 246, 249, 0.99) 60%,
      transparent 100%
    );
  }

  &:hover:before {
    transform: translateX(27em);
  }

  @media (max-width: 932px) {
 padding: 1.3rem 2rem ;
    font-size: 1.9rem;
    border-radius: 22px;
  }
`;
