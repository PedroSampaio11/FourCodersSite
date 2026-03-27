import React from "react";
import styled, { css } from "styled-components";
import OrbitingCircles from "../Components/OrbitingCircles"; // Verifique se o caminho está correto

// ==========================================
// 1. DADOS (MOCK)
// ==========================================
const casesData = [
  {
    title: "Via Brasil Autos",
    description:
      "Plataforma automotiva de alta performance para gestão inteligente de vendas, controle de estoque e conversão de leads.",
    image: "./images/cases/VIA.png",
    url: "https://viabrasilautos.com",
  },
  {
    title: "DuAdesivo",
    description:
      "Redesign estratégico de e-commerce focado em otimização da jornada do usuário (UX) e maximização de taxas de conversão.",
    image: "./images/cases/DU.png",
    url: "https://duadesivo.com",
  },
  {
    title: "Cryptograma X Intelligence",
    description:
      "Desenvolvimento de LLM proprietário e arquitetura de IA para análise preditiva e inteligência de dados no mercado cripto.",
    image: "./images/cases/CRYPTO.png",
    url: "https://www.instagram.com/cryptograma.io/",
  },
  {
    title: "Nizai.ai (Projeto Nizan Guanaes)",
    description:
      "Concepção de UI/UX avançada para plataforma de inteligência artificial aplicada à comunicação estratégica e marketing em escala.",
    image: "./images/cases/NIZAI.png",
    url: "https://www.instagram.com/nizai.ai/",
  },
  {
    title: "SF Empreendimentos",
    description:
      "Landing page de alta conversão estruturada para captação de leads qualificados no setor de construção e incorporação imobiliária.",
    image: "./images/cases/SFEM.png",
    url: "https://www.sfempreendimentos.com/",
  },
  {
    title: "Garagem Conceito",
    description:
      "Presença digital premium e vitrine automotiva projetada para transmitir exclusividade e acelerar vendas de veículos de alto padrão.",
    image: "./images/cases/GARAGEM.png",
    url: "https://garagemconceito.com.br",
  },
  {
    title: "Felipe Motors",
    description:
      "Plataforma de vendas automotivas otimizada para velocidade de carregamento, garantindo navegação fluida e foco na conversão.",
    image: "./images/cases/FELIPE.png",
    url: "https://felipemotors.com",
  },
  {
    title: "Vizion Marketing",
    description:
      "Website institucional imersivo com design focado em estabelecer autoridade de marca e geração de demanda B2B.",
    image: "./images/cases/VIZION.png",
    url: "https://vizionmarketing.com.br/",
  },
  {
    title: "S Conceito",
    description:
      "Experiência digital sofisticada, traduzindo o posicionamento premium da marca através de uma interface minimalista e responsiva.",
    image: "./images/cases/SC.png",
    url: "https://sconceito.com.br",
  },
  {
    title: "Strino App",
    description:
      "Interface de aplicativo SaaS desenvolvida com foco em usabilidade e retenção de usuários, garantindo uma jornada sem fricções.",
    image: "./images/cases/STRINO.png",
    url: "https://www.strino.app/",
  },
  {
    title: "SnapBlend App",
    description:
      "Design de interface intuitiva para WebApp, priorizando a performance do lado do cliente e a facilidade de interação com ferramentas visuais.",
    image: "./images/cases/SNAP.png",
    url: "https://www.snapblend.app/",
  },
  {
    title: "Portal Story Plus",
    description:
      "Desenvolvimento de dashboard seguro e escalável, focado em gestão de acessos e clareza na visualização de dados complexos.",
    image: "./images/cases/PORTAL.png",
    url: "https://portalstoryplus.com/login",
  },
  {
    title: "Ella by Essence",
    description:
      "E-commerce projetado para oferecer uma experiência de compra imersiva, com checkout otimizado e design pixel-perfect.",
    image: "./images/cases/ELLA.png",
    url: "https://www.ellabyessence.com/",
  },
  {
    title: "ORO PAY Fintech",
    description:
      "Arquitetura de UI/UX robusta para plataforma financeira, unindo segurança em nível bancário com uma experiência de usuário moderna.",
    image: "./images/cases/ORO.png",
    url: "#",
  },
  {
    title: "Trut",
    description:
      "Solução digital estruturada com foco em performance extrema e arquitetura escalável, garantindo uma navegação responsiva e sem atritos.",
    image: "./images/cases/TRUT.png",
    url: "https://www.trut.com.br/",
  },
  {
    title: "Trinity AI",
    description:
      "Ecossistema de inteligência artificial projetado para automação de processos complexos e tomada de decisão estratégica baseada em dados.",
    image: "./images/cases/TRINITY.png",
    url: "https://trinityai.com.br/",
  },
  {
    title: "Mayra Rickmann",
    description:
      "Plataforma de marca pessoal focada na construção de autoridade, com UI/UX refinado para alto engajamento e conversão de serviços premium.",
    image: "./images/cases/MAY.png",
    url: "https://www.mayrarickmann.com.br/",
  },
];

// ==========================================
// 2. STYLED COMPONENTS PREMIUM
// ==========================================
const CaseContainer = styled.div`
  min-height: 100vh;
  background-color: #000020;
  background-image: radial-gradient(
      at 50% 0%,
      rgba(140, 82, 255, 0.11) 0px,
      transparent 50%
    ),
    radial-gradient(at 100% 0%, rgba(237, 20, 92, 0.044) 0px, transparent 50%);
  color: ${({ theme }) => theme?.colors?.white || "#ffffff"};
  font-family: "Manrope", sans-serif;
  overflow-x: hidden;
  width: 100%;
`;

const HeroSection = styled.section`
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 8rem 2rem 4rem;
  max-width: 1200px;
  margin: 0 auto;

  @media (max-width: 768px) {
    padding: 12rem 2rem 6rem;
    gap: 4rem;
    flex-direction: column;
  }
`;

const HeroContent = styled.div`
  flex: 1;
  text-align: left; /* Garante UX fluida em todos os dispositivos */
`;

/* ===== DESIGN SYSTEM FOURCODERS ===== */

const HeroTitle = styled.h1`
  font-family: "Onest", sans-serif;
  font-size: 3.5rem; 
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.04em;
  margin-bottom: 2rem;
  color: ${(props) => props.theme.colors.gray100 || "#ffffff"};

  @media (min-width: 768px) { font-size: 4.5rem; }
  @media (min-width: 1024px) { font-size: 5.5rem; }

  /* O PONTO ROSA PADRÃO */
  .pink-dot {
    color: #ed145b;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.55rem; 
  line-height: 1.5; 
  color: ${(props) => props.theme.colors.gray600 || "#A8A8C0"};
  font-weight: 400;
  margin: 0;
  max-width: 600px;

  @media (min-width: 768px) { font-size: 1.5rem; }
  @media (min-width: 1024px) { font-size: 1.75rem; }

  strong {
    color: ${(props) => props.theme.colors.gray100 || "#ffffff"};
    font-weight: 600;
  }
`;

const HeroImage = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 300px; 
  width: 100%;
  max-width: 100vw;
`;

const CasesGrid = styled.section`
  padding: 4rem 2rem 8rem;
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const glassEffect = css`
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.11);
`;

const CardContainer = styled.a`
  display: flex;
  flex-direction: column;
  border-radius: 1.5rem;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);

  ${glassEffect}

  &:hover {
    transform: translateY(-0.1rem) scale(1.01);
    border-color: rgba(255, 255, 255, 0.4);
  }
`;

const CardImage = styled.div`
  aspect-ratio: 16 / 9;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    border-radius: 0.5rem;
    transition: transform 0.4s ease;
  }

  ${CardContainer}:hover & img {
    transform: scale(1.01);
  }
`;

const CardContent = styled.div`
  padding: 2rem;
  background: transparent;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
`;

const CardTitle = styled.h3`
  font-family: "Onest", sans-serif;
  font-size: 2rem;
  font-weight: 700;
  color: ${({ theme }) => theme?.colors?.white || "#ffffff"};
  margin-bottom: 1rem;
  letter-spacing: -0.02em;
`;

const CardDescription = styled.p`
  font-size: 1.6rem;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.33;
  margin-bottom: 2.5rem;
  flex-grow: 1;
`;

const LearnMoreButton = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.2rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${({ theme }) => theme?.colors?.purple500 || "#c084fc"};
  text-decoration: none;
  transition: all 0.3s ease;

  svg {
    width: 14px;
    height: 14px;
    fill: currentColor;
    transition: transform 0.3s ease;
  }

  ${CardContainer}:hover & {
    color: ${({ theme }) => theme?.colors?.purple500 || "#d8b4fe"};
    text-shadow: 0 0 10px rgba(120, 80, 255, 0.5);

    svg {
      transform: translate(3px, -3px);
    }
  }
`;

// ==========================================
// 3. COMPONENTES REACT
// ==========================================

interface CaseCardProps {
  caseData: {
    title: string;
    description: string;
    image: string;
    url: string;
  };
}

const CaseCard: React.FC<CaseCardProps> = ({ caseData }) => {
  return (
    <CardContainer
      href={caseData.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <CardImage data-aos="fade-in" data-aos-duration="700">
        <img src={caseData.image} alt={caseData.title} />
      </CardImage>
      <CardContent>
        <CardTitle>{caseData.title}</CardTitle>
        <CardDescription>{caseData.description}</CardDescription>
        <LearnMoreButton>
          Saiba Mais
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">
            <path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"></path>
          </svg>
        </LearnMoreButton>
      </CardContent>
    </CardContainer>
  );
};

const Case = () => {
  return (
    <CaseContainer>
      {/* Hero Section */}
      <HeroSection>
        <HeroContent>
          {/* APLICANDO O PONTO ROSA NA CHAMADA */}
          <HeroTitle data-aos="right" data-aos-duration="700">
            Cases que realmente fazem a diferença<span className="pink-dot">.</span>
          </HeroTitle>
          <HeroSubtitle data-aos="fade-left" data-aos-duration="700">
            Reduzimos riscos e aceleramos o seu crescimento através de
            engenharia robusta e UX/UI de alta conversão.
          </HeroSubtitle>
        </HeroContent>

        {/* Órbita Mágica */}
        <HeroImage>
          <OrbitingCircles data-aos="fade-in" data-aos-duration="700"/>
        </HeroImage>
      </HeroSection>

      {/* Cases Grid */}
      <CasesGrid>
        {casesData.map((caseItem, index) => (
          <CaseCard key={index} caseData={caseItem} />
        ))}
      </CasesGrid>
    </CaseContainer>
  );
};

export default Case;