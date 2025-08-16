import React, { useEffect, useState } from "react";
import styled from "styled-components";

const SplashScreenWrapper = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background:#000020;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  opacity: 1;
  transition: opacity 0.5s ease-out;
`;

const Logo = styled.img`
  width: auto;
  height: 122px;
  background-size: cover;
  object-fit: cover;
  animation: fadeOut 2s ease infinite;
  
  @keyframes fadeOut {
    0% {
      opacity: 1;
    }50%{
      transform: scale(1.1);
    }
    100% {
      opacity: 1;
    }
  }
`;

const SplashScreen: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2000); 

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <SplashScreenWrapper>
      <Logo src="/logo.svg" alt="Splash Logo" />
    </SplashScreenWrapper>
  );
};

export default SplashScreen;
