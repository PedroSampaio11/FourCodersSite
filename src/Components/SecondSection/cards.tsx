import React, { useState } from "react";
import styled from "styled-components";
import { motion, useMotionValue, useSpring } from "framer-motion";

// ---------------------------------------------------------
// 1. Tipagem de Dados
// ---------------------------------------------------------
interface CardData {
  title: string;
  subtitle: string;
  subtitle2: string;
  image: string;
  hoverImage: string; // A imagem flutuante para cada card
  bgColor: string;
  textColor: string;
  subTextColor: string;
  bottomText: string;
  isFullWidth?: boolean;
}

// ---------------------------------------------------------
// 2. O Subcomponente (O "Cérebro" de cada Card)
// ---------------------------------------------------------
const ServiceCard: React.FC<{ card: CardData }> = ({ card }) => {
  const [isHovered, setIsHovered] = useState(false);

  // Motores físicos do Framer Motion para o mouse
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // useSpring cria aquele efeito de "arraste com elástico" premium
  const mouseX = useSpring(x, { stiffness: 400, damping: 28 });
  const mouseY = useSpring(y, { stiffness: 400, damping: 28 });

  // Calcula a posição do mouse em relação ao card
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  };

  return (
    <CardStyled
      bgColor={card.bgColor}
      isFullWidth={card.isFullWidth}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* A IMAGEM FLUTUANTE DE PREVIEW */}
      <HoverImage
        src={card.hoverImage}
        alt={`Preview ${card.title}`}
        style={{
          x: mouseX,
          y: mouseY,
          opacity: isHovered ? 0.8 : 0, // Opacidade 0.8 para dar um ar de "fantasma"
          scale: isHovered ? 1 : 0.5,
          rotate: isHovered ? (x.get() > 200 ? 5 : -5) : 0, // Inclina suavemente dependendo de onde o mouse está
        }}
      />

      {/* Todo o texto precisa ficar dentro desse wrapper para ficar por cima da imagem */}
      <ContentWrapper>
        <IconWrapper>
          <img src={card.image} alt={card.title} />
        </IconWrapper>

        <Text color={card.textColor}>{card.title}</Text>
        <SubText color={card.subTextColor}>{card.subtitle}</SubText>
        <SubText2 color={card.textColor}>{card.subtitle2}</SubText2>

        <BottomText color={card.textColor}>{card.bottomText}</BottomText>
      </ContentWrapper>
    </CardStyled>
  );
};

// ---------------------------------------------------------
// 3. O Componente Principal
// ---------------------------------------------------------
export const Cards = () => {
  const cards: CardData[] = [
    {
      title: "Inteligência Artificial & LLMs",
      subtitle: "Automação e vanguarda tecnológica",
      subtitle2: "Agentes Autônomos • Redução de Custos",
      image: "./icons/software.svg",
      hoverImage: "../../../public/images/cards/ai.avif", 
      bgColor: "linear-gradient(180deg, #120B2E 0%, #1A104A 100%)",
      textColor: "#FFF9F6",
      subTextColor: "rgba(255, 255, 255, 0.75)",
      bottomText:
        "Integramos IA sob medida para o seu ecossistema. Automatizamos processos operacionais críticos para colocar sua marca na liderança tecnológica.",
    },
    {
      title: "UX/UI Design de Conversão",
      subtitle: "Interfaces magnéticas que geram vendas",
      subtitle2: "Alta Fidelidade • Foco no Usuário",
      image: "./icons/brain.svg",
      hoverImage: "../../../public/images/cards/ux.avif", // COLOQUE SUA IMAGEM AQUI
      bgColor: "linear-gradient(180deg, #7B2CBF 0%, #5A1996 100%)",
      textColor: "#FFF9F6",
      subTextColor: "rgba(255, 255, 255, 0.8)",
      bottomText:
        "Design é a ciência do 'sim'. Unimos jornadas intuitivas a gatilhos de conversão para transformar visitantes em compradores desde o primeiro clique.",
    },
    {
      title: "Apps e Plataformas Web",
      subtitle: "Ecossistemas de alta performance",
      subtitle2: "React & TS • Código Limpo",
      image: "./icons/smart.svg",
      hoverImage: "../../../public/images/cards/web.avif",  // COLOQUE SUA IMAGEM AQUI
      bgColor: "linear-gradient(180deg, #590FB7 0%, #3C0A7C 100%)",
      textColor: "#FFF9F6",
      subTextColor: "rgba(255, 249, 246, 0.85)",
      bottomText:
        "Plataformas desenhadas para suportar alto volume de transações. Entregamos engenharia de ponta que acompanha o crescimento da sua empresa.",
    },
    {
      title: "Consultoria & Estratégia Tech",
      subtitle: "Visão executiva para o negócio",
      subtitle2: "Auditoria • Roadmap Técnico",
      image: "./icons/idea.svg",
      hoverImage: "../../../public/images/cards/consultoria.avif", // COLOQUE SUA IMAGEM AQUI
      bgColor: "linear-gradient(180deg, #F05A28 0%, #C83E12 100%)",
      textColor: "#FFF9F6",
      subTextColor: "rgba(255, 249, 246, 0.85)",
      bottomText:
        "A visão técnica que falta na diretoria. Auditamos arquiteturas legadas e definimos o caminho mais rentável para o seu investimento digital.",
    },
    {
      title: "Ecossistema 360°",
      subtitle: "Transformação digital definitiva",
      subtitle2: "Reposicionamento • Design Premium • Engenharia End-to-End",
      image: "./icons/brain.svg",
      hoverImage: "../../../public/images/cards/social.avif",  // COLOQUE SUA IMAGEM AQUI
      bgColor: "linear-gradient(180deg, #ED145B 0%, #C20B44 100%)",
      textColor: "#FFF9F6",
      subTextColor: "rgba(255, 255, 255, 0.9)",
      bottomText:
        "Nosso estúdio atua como o seu braço tecnológico em tempo integral. Assumimos toda a jornada de ponta a ponta: da interface magnética à infraestrutura de código. A solução definitiva para marcas que exigem um reposicionamento absoluto e de alto padrão.",
      isFullWidth: true,
    },
  ];

  return (
    <CardsContainer>
      {cards.map((card, index) => (
        <ServiceCard key={index} card={card} />
      ))}
    </CardsContainer>
  );
};

// ---------------------------------------------------------
// 4. Styled Components Premium
// ---------------------------------------------------------

const CardsContainer = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  margin-bottom: 4rem;
  padding: 1rem 2rem;
  
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;

  @media (max-width: 777px) {
    grid-template-columns: 1fr;
    padding: 1rem;
    gap: 2rem;
  }
`;

const CardStyled = styled.div<{
  bgColor: string;
  isFullWidth?: boolean;
}>`
  position: relative; /* CRÍTICO: prende a imagem dentro do card */
  overflow: hidden; /* CRÍTICO: corta a imagem se ela passar da borda */
  border-radius: 24px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  padding: 3rem;
  background: ${({ bgColor }) => bgColor};
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.5rem; 

  ${({ isFullWidth }) =>
    isFullWidth &&
    `
    grid-column: 1 / -1;
  `}

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.25);
  }

  @media (max-width: 777px) {
    padding: 2.5rem 1.5rem;
    grid-column: 1 / -1; 
  }
`;

// Wrapper para jogar os textos acima da imagem
const ContentWrapper = styled.div`
  position: relative;
  z-index: 2; /* Fica acima da imagem flutuante */
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
  pointer-events: none; /* Permite que o mouse interaja com o card no fundo sem engasgar no texto */
  
  /* Restaura o pointer-events se tiver algum botão dentro depois */
  > * {
    pointer-events: auto;
  }
`;

// A Mágica Flutuante
const HoverImage = styled(motion.img)`
  position: absolute;
  top: 0;
  left: 0;
  width: 333px;
  height: 222px; /* Tamanho do hover preview */
  object-fit: cover;
  border-radius: 12px;
  background-color: transparent;
  pointer-events: none; /* Mouse atravessa a imagem */
  z-index: 1; /* Fica abaixo do texto e acima do background */
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  
  /* Centraliza a imagem exatamente no bico do cursor */
  transform: translate(-20%, -20%); 
`;

const IconWrapper = styled.div`
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  margin-bottom: 1rem;

  img {
    width: 32px;
    height: 32px;
    object-fit: contain;
    filter: brightness(0) invert(1); 
  }
`;

const Text = styled.h2<{ color: string }>`
  font-size: 2.5rem;
  font-weight: 800;
  line-height: 1.1;
  color: ${({ color }) => color};
  margin: 0;

  @media (max-width: 777px) {
    font-size: 2.2rem;
  }
`;

const SubText = styled.p<{ color: string }>`
  font-size: 1.3rem;
  font-weight: 500;
  color: ${({ color }) => color};
  margin: 0;
`;

const SubText2 = styled.p<{ color: string }>`
  font-size: 1.1rem;
  font-weight: 600;
  color: ${({ color }) => color};
  border: 1px dashed rgba(255, 255, 255, 0.4);
  border-radius: 100px;
  padding: 0.6rem 1.2rem;
  display: inline-block;
  background-color: rgba(255, 255, 255, 0.05);
  margin: 0.5rem 0;
`;

const BottomText = styled.p<{ color: string }>`
  font-size: 1.4rem;
  line-height: 1.6;
  font-weight: 400;
  color: ${({ color }) => color};
  opacity: 0.9;
  margin-top: 1rem;
  width: 80%;
  
  @media (max-width: 777px) {
    font-size: 1.3rem;
    width: 100%;
  }
`;