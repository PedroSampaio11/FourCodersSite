import React from "react";
import { ConnectButton } from "../styles";
import { ConnectButtonProps } from "../types";

export const ConnectButtonComponent: React.FC<ConnectButtonProps> = ({
  onClick,
}) => {
  const handleClick = () => {
    // Por enquanto, vamos rolar para a seção de contato
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      const navbarHeight = 100;
      const elementPosition = contactSection.offsetTop - navbarHeight;

      window.scrollTo({
        top: elementPosition,
        behavior: "smooth",
      });
    }

    if (onClick) {
      onClick();
    }
  };

  return <ConnectButton onClick={handleClick}>Vamos Conectar</ConnectButton>;
};
