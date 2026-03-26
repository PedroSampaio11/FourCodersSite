import styled from "styled-components";
import { motion } from "framer-motion";

export const FooterContainer = styled.footer`
  width: 100%;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  /* Altura muito menor agora, visual focado e compacto */
  padding: 3rem 4rem 1.5rem 4rem; 
  min-height: 220px; /* Reduzido de 380px para 220px! */
  margin: 0 auto;
  background: ${(props) => props.theme.colors.background || '#07070a'}; 
  border-top: 1px solid rgba(255, 255, 255, 0.05);

  @media (max-width: 1180px) {
    padding: 2.5rem 2rem 1.5rem 2rem;
    min-height: 260px; /* Um pouco mais alto no mobile para não encavalar tudo */
  }
`;

export const PillsBackground = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none; /* Permite clicar através da div de fundo... */
  
  & > * {
    pointer-events: auto; /* ...mas mantém o rato ativo em cada pílula individual! */
  }
`;

interface PillProps {
  $pillColor: string;
}

export const Pill = styled(motion.div)<PillProps>`
  /* Reduzi o padding e o font-size para ficarem mais elegantes (Premium UX) */
  padding: 0.5rem 1.2rem; 
  border-radius: 9999px;
  
  background: ${(props) => props.$pillColor};
  border: 1px solid ${(props) => props.$pillColor.replace("0.2", "0.5")}; 
  box-shadow: 0 4px 20px 0 ${(props) => props.$pillColor.replace("0.2", "0.05")};
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  
  color: #f8fafc;
  font-size: 0.8rem; /* Fonte menor, visual mais limpo */
  font-weight: 500;
  letter-spacing: 0.5px; /* Adiciona respiro às letras */
  cursor: grab;
  user-select: none;
  white-space: nowrap;
  transition: box-shadow 0.3s ease;

  &:active {
    cursor: grabbing;
  }

  &:hover {
    box-shadow: 0 0 15px ${(props) => props.$pillColor.replace("0.2", "0.6")}; 
  }
`;

export const FooterBottom = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  z-index: 10; /* Assegura que fica por cima das pílulas que passem por baixo */
  
  @media screen and (max-width: 777px){
    flex-direction: column;
    gap: 1.5rem;
    text-align: center;
  }
`;

/* O restante mantém-se igual... */
export const FooterInformation = styled.p`
  color: #fff;
  font-size: 1.1rem;
  opacity: 0.7;
`;

export const FooterSocialMediasContainer = styled.div`
  display: flex;
  gap: 1.2rem;
`;

export const FooterSocialMediaLink = styled.a`
  cursor: pointer;
  opacity: 0.7;
  transition: all 0.4s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    opacity: 1;
    transform: translateY(-3px);
  }
`;

export const FooterSocialMediaIcon = styled.img`
  height: 2.8rem;
  width: 2.8rem;
`;