import styled from "styled-components";
import { useEffect } from "react";
// @ts-ignore
declare const fbq: (...args: any[]) => void;

export const Redirect = () => {
  useEffect(() => {
    // Envia os eventos para o Facebook Pixel
    if (typeof fbq !== "undefined") {
      fbq("track", "Lead");
      fbq("track", "FICHA");
      fbq("track", "CompleteRegistration");
      fbq("track", "ViewContent");
    }

    // Redireciona após 1.2s
    const timer = setTimeout(() => {
      window.location.replace("https://wa.link/msk91b");
      
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Container>
      <Logo src="/logo.svg" />
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${(props) => props.theme.colors.background};
`;

const Logo = styled.img`
  height: 144px;
  width: auto;
  animation: pulseImage 2s ease infinite;
  @keyframes pulseImage {
    0% {}
    50% {
      transform: scale(1.1);
    }
    100% {}
  }
`;