import React, { useState } from "react";
import styled from "styled-components";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useNavigate } from "react-router-dom"; // <-- ADICIONE ISTO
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
  const navigate = useNavigate(); // <-- ADICIONE ISTO

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 400, damping: 28 });
  const mouseY = useSpring(y, { stiffness: 400, damping: 28 });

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
      <HoverImage
        src={card.hoverImage}
        alt={`Preview ${card.title}`}
        style={{
          x: mouseX,
          y: mouseY,
          opacity: isHovered ? 0.8 : 0,
          scale: isHovered ? 1 : 0.5,
          rotate: isHovered ? (x.get() > 200 ? 5 : -5) : 0,
        }}
      />

      <ContentWrapper data-aos="fade-in" data-aos-duration="700">
        <IconWrapper>
          <img src={card.image} alt={card.title} />
        </IconWrapper>

        <Text color={card.textColor}>{card.title}</Text>
        <SubText color={card.subTextColor}>{card.subtitle}</SubText>
        <SubText2 color={card.textColor}>{card.subtitle2}</SubText2>

        <BottomText color={card.textColor}>{card.bottomText}</BottomText>

        {/* <-- NOVO: O LINK PREMIUM ANIMADO --> */}
        <ExploreButton 
          color={card.textColor} 
          onClick={() => navigate('/servicos')}
        >
          Explorar Solução
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </ExploreButton>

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
      title: "Inteligência Artificial & LLMs:",
      subtitle: "O Motor da Sua Vanguarda Tecnológica",
      subtitle2: "Agentes • LLMs corporativos • IA sob medida • Redução de Custos",
      image: "./icons/software.svg",
      hoverImage: "./images/cards/ai.avif", 
      bgColor: "linear-gradient(180deg, #120B2E 0%, #1A104A 100%)",
      textColor: "#FFF9F6",
      subTextColor: "rgba(255, 255, 255, 0.75)",
      bottomText:
        "Integramos IA sob medida para o seu ecossistema. Automatize processos operacionais críticos com agentes autônomos de última geração e alcance uma redução de custos sem precedentes. Posicione sua marca na liderança da era digital.",
    },
    {
      title: "UX/UI Design de Conversão:",
      subtitle: "A Ciência por Trás do 'Sim'",
      subtitle2: "Design de conversão • CRO • Alta Fidelidade • Design de conversão ",
      image: "./icons/brain.svg",
      hoverImage: "./images/cards/ux.avif", // COLOQUE SUA IMAGEM AQUI
      bgColor: "linear-gradient(180deg, #283CAF 0%, #1d309a 100%)",
      textColor: "#FFF9F6",
      subTextColor: "rgba(255, 255, 255, 0.8)",
      bottomText:
        "Criamos interfaces magnéticas focadas na jornada do usuário e na maximização de vendas. Unimos alta fidelidade visual a gatilhos de conversão para transformar visitantes em clientes fiéis. Design estratégico para marcas que não aceitam o comum.",
    },
    {
      title: "Apps e Plataformas Web:",
      subtitle: "Engenharia que Escala o seu Sucesso",
      subtitle2: " Desenvolvimento Web • Software Sob Medida • Código Limpo • Sistemas Escaláveis",
      image: "./icons/smart.svg",
      hoverImage: "./images/cards/web.avif",  // COLOQUE SUA IMAGEM AQUI
      bgColor: "linear-gradient(180deg, #590FB7 0%, #3C0A7C 100%)",
      textColor: "#FFF9F6",
      subTextColor: "rgba(255, 249, 246, 0.85)",
      bottomText:
        "Desenvolvemos ecossistemas de alta performance com React e TypeScript. Entregamos engenharia de ponta com código limpo, desenhada para suportar alto volume de transações e garantir a escalabilidade que o seu negócio exige.",
    },
    {
      title: "Consultoria & Estratégia Tech:",
      subtitle: "A Visão Executiva que Falta na sua Diretoria",
      subtitle2: "CTO as a Service • Roadmap Tecnológico • Consultoria Tech Estratégica",
      image: "./icons/idea.svg",
      hoverImage: "./images/cards/consultoria.avif", // COLOQUE SUA IMAGEM AQUI
      bgColor: "linear-gradient(180deg, #F05A28 0%, #C83E12 100%)",
      textColor: "#FFF9F6",
      subTextColor: "rgba(255, 249, 246, 0.85)",
      bottomText:
        "Auditamos arquiteturas legadas e definimos o roadmap técnico mais rentável para o seu negócio. Com nosso CTO as a Service, sua empresa conta com liderança técnica sênior para alinhar tecnologia e estratégia corporativa com foco em inovação.",
    },
    {
      title: "Ecossistema 360°:",
      subtitle: "A Transformação Digital Definitiva para sua Marca",
      subtitle2: "Transformação Digital 360 • Branding • Engenharia End-to-End",
      image: "./icons/brain.svg",
      hoverImage: "./images/cards/social.avif",  // COLOQUE SUA IMAGEM AQUI
      bgColor: "linear-gradient(180deg, #ED145B 0%, #C20B44 100%)",
      textColor: "#FFF9F6",
      subTextColor: "rgba(255, 255, 255, 0.9)",
      bottomText:
        ": Atuamos como seu braço tecnológico em tempo integral. Assumimos toda a jornada: da interface magnética à infraestrutura de código escalável. A solução definitiva para marcas que exigem posicionamento absoluto e design premium.",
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
  position: relative; 
  overflow: hidden; 
  border-radius: 24px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  padding: 3rem; /* Recomendo 3rem para dar um respiro mais premium */
  background: ${({ bgColor }) => bgColor};
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.5rem; 
  height: 100%; /* CRÍTICO: Força o card a esticar junto com os outros da mesma linha */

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

const ContentWrapper = styled.div`
  position: relative;
  z-index: 2; 
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
  pointer-events: none; 
  
  height: 100%; /* CRÍTICO: Faz o conteúdo ocupar toda a altura do card */
  width: 100%;
  flex-grow: 1; /* Permite que o wrapper expanda para empurrar o botão */
  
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
  font-size: 2.8rem;
  font-weight: 800;
  line-height: 1.1;
  color: ${({ color }) => color};
  margin: 0;

  @media (max-width: 777px) {
    font-size: 2.2rem;
  }
`;

const SubText = styled.p<{ color: string }>`
  font-size: 1.33rem;
  font-weight: 500;
  color: ${({ color }) => color};
  margin: 0;
`;

const SubText2 = styled.p<{ color: string }>`
  font-size: 1.33rem;
  font-weight: 600;
  color: ${({ color }) => color};
  border: 1px dashed rgba(255, 255, 255, 0.4);
  border-radius: 100px;
  padding: 0.6rem 1.2rem;
  display: inline-block;
  background-color: rgba(255, 255, 255, 0.05);
  margin: 0.5rem 0;
 @media (max-width: 777px) {
    font-size: 1.3rem;
    width: 100%;
    padding: 1rem 2rem;
    margin: 0;
  }

`;

const BottomText = styled.p<{ color: string }>`
  font-size: 1.6rem;
  line-height: 1.55;
  font-weight: 400;
  color: ${({ color }) => color};
  opacity: 0.88;
  margin-top: 1rem;
  width: 80%;
  margin-bottom: 2rem;
  
  @media (max-width: 777px) {
    font-size: 1.5rem;
    width: 100%;
  }
`;
const ExploreButton = styled.button<{ color: string }>`
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  
  /* A MÁGICA DO ALINHAMENTO: Joga o botão pro fundo do card, não importa o texto acima */
  margin-top: auto; 
  align-self: flex-start; 
  
  /* ESTÉTICA PREMIUM (Glass Pill) */
  background: rgba(255, 255, 255, 0.22); /* Fundo branco quase transparente */
  border: 1px solid rgba(255, 255, 255, 0.33); /* Borda de vidro */
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  padding: 1rem 2rem;
  border-radius: 100px; /* Formato de pílula */
  
  /* TIPOGRAFIA */
  color: #f1f1f1;
  font-family: "Onest", "Manrope", sans-serif;
  font-size: 1.2rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  cursor: pointer;
  pointer-events: auto; 
  
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  svg {
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  &:hover {
    /* Acende o botão e dá a sensação tátil */
    background: rgba(255, 255, 255, 0.33);
    border-color: rgba(255, 255, 255, 0.55);
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
    
    svg {
      transform: translateX(4px); /* Micro-interação da flecha */
    }
  }
`;