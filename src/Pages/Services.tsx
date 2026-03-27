import React, { useState } from "react";
import styled from "styled-components";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { useNavigate } from "react-router-dom";
import { TechsSection } from "../Components/Techs";

// ==========================================
// 1. DADOS (Mock Data para SEO e Conteúdo)
// ==========================================

const categories = ["Todos", "IA & Automação", "Engenharia Web", "UX/UI Design", "Ecossistema 360° "];

const servicesList = [
  {
    category: "IA & Automação",
    title: "Agentes Autônomos & LLMs",
    description: "Desenvolvemos assistentes virtuais avançados e integramos modelos de linguagem (LLMs) diretamente no seu produto para automatizar fluxos de trabalho complexos e atendimento em larga escala.",
  },
  {
    category: "IA & Automação",
    title: "Infraestrutura de Dados para IA",
    description: "Criamos a base de dados robusta necessária para sistemas de IA confiáveis. De pipelines de Retrieval-Augmented Generation (RAG) até a orquestração de dados estruturados.",
  },
  {
    category: "Engenharia Web",
    title: "Arquitetura Serverless & Escalabilidade",
    description: "Projetamos sistemas que crescem junto com o seu negócio. Utilizando Node.js, Next.js e AWS, garantimos alta disponibilidade e performance, independentemente do volume de tráfego.",
  },
  {
    category: "Engenharia Web",
    title: "Aplicações Web Customizadas (SaaS)",
    description: "Construímos plataformas completas do zero. Desde o banco de dados até o front-end responsivo, entregamos código limpo, testável e pronto para dominar o mercado.",
  },
  {
    category: "Ecossistema 360° ",
    title: "Integração de Soluções Tecnológicas",
    description: "Oferecemos uma abordagem holística para integrar ferramentas e plataformas, maximizando o valor e a eficiência de suas operações.",
  },
  {
    category: "UX/UI Design",
    title: "Design de Interfaces de Alta Conversão",
    description: "Interfaces não devem ser apenas bonitas, devem converter. Aplicamos heurísticas de usabilidade e psicologia cognitiva para guiar seus usuários até o 'Sim'.",
  },
  {
    category: "Consultoria",
    title: "CTO as a Service & Estratégia",
    description: "Liderança técnica sob demanda. Auditamos códigos legados, definimos o roadmap tecnológico e alinhamos a engenharia com os objetivos financeiros da sua diretoria.",
  },
];

const testimonials = [
  {
    client: "Via Brasil Autos",
    quote: "A FourCoders revolucionou nossa presença digital. A plataforma não só ficou com um design premium, mas a velocidade e a arquitetura nos ajudaram a dobrar a captação de leads.",
    author: "Diretoria de Marketing",
    link: "/cases"
  },
  {
    client: "DuAdesivo",
    quote: "Profissionalismo cirúrgico. Nunca entramos em uma reunião com eles sem que estivessem 100% preparados. O produto final superou as expectativas da nossa operação.",
    author: "CEO",
    link: "/cases"
  },
  {
    client: "Projeto Stealth (IA)",
    quote: "A integração dos modelos de LLM automatizou processos que antes levavam dias. A equipe tem uma visão de negócio rara para engenheiros de software.",
    author: "Product Manager",
    link: "/cases"
  }
];

// ==========================================
// 2. COMPONENTE PRINCIPAL
// ==========================================

export const Services: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Todos");
  
  const filteredServices = servicesList.filter(
    (service) => activeTab === "Todos" || service.category === activeTab
  );

  const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>({
    initial: 0,
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel);
    },
    breakpoints: {
      "(min-width: 768px)": {
        slides: { perView: 2, spacing: 30 },
      },
      "(min-width: 1024px)": {
        slides: { perView: 2.5, spacing: 40 },
      },
    },
    slides: { perView: 1, spacing: 20 },
  });
  const [currentSlide, setCurrentSlide] = useState(0);

  return (
    <PageWrapper>
      <HeroSection>
        <HeroTitle data-aos="fade-up">
          Engenharia de Elite<span className="pink">,</span><br />
          Construída para Escalar<span className="pink">.</span>
        </HeroTitle>
        <HeroSubtitle data-aos="fade-up" data-aos-delay="100">
          Do aumento de receita à modernização de sistemas legados, nossos serviços são desenhados para resolver desafios críticos. Nós somos a ponte técnica entre a sua complexidade e a execução perfeita.
        </HeroSubtitle>
      </HeroSection>

      <ServicesSection>
        <TabsContainer data-aos="fade-in">
          {categories.map((cat) => (
            <TabButton 
              key={cat} 
              $active={activeTab === cat} 
              onClick={() => setActiveTab(cat)}
            >
              {cat}
            </TabButton>
          ))}
        </TabsContainer>

        <ServicesList>
          {filteredServices.map((item, index) => (
            <ServiceRow 
              key={index} 
              data-aos="fade-up" 
              data-aos-delay={index * 50}
              onClick={() => navigate('/form')} // Pode direcionar para o formulário ou página específica
            >
              <ServiceTitleArea>
                <h3>{item.title}</h3>
                <Tag>{item.category}</Tag>
              </ServiceTitleArea>
              
              <ServiceDescArea>
                <p>{item.description}</p>
                
                {/* O LINK MAGNÉTICO (Estilo Goji Labs) */}
                <SaberMaisLink>
                  Falar com especialista 
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </SaberMaisLink>
              </ServiceDescArea>
            </ServiceRow>
          ))}
        </ServicesList>
      </ServicesSection>
      <TechsSection/>

      <TestimonialsSection>
        <TestimonialsHeader>
          <h2 data-aos="fade-right">O que nossos parceiros estão dizendo<span className="pink">:</span></h2>
          <ArrowsContainer>
            <ArrowBtn 
              onClick={() => instanceRef.current?.prev()} 
              disabled={currentSlide === 0}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"></polyline></svg>
            </ArrowBtn>
            <ArrowBtn 
              onClick={() => instanceRef.current?.next()}
              disabled={instanceRef.current ? currentSlide === instanceRef.current.track.details.slides.length - 1 : false}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </ArrowBtn>
          </ArrowsContainer>
        </TestimonialsHeader>

        <div ref={sliderRef} className="keen-slider" style={{ overflow: "visible" }}>
          {testimonials.map((test, idx) => (
            <TestimonialCard className="keen-slider__slide" key={idx}>
              <div className="content">
                <ClientLogo>{test.client}</ClientLogo>
                <Quote>"{test.quote}"</Quote>
                <Author>
                  <div className="avatar" />
                  <div className="info">
                    <strong>{test.author}</strong>
                    <span>{test.client}</span>
                  </div>
                </Author>
              </div>
              <TestimonialFooter onClick={() => navigate(test.link)}>
                Saber mais
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </TestimonialFooter>
            </TestimonialCard>
          ))}
        </div>
      </TestimonialsSection>

      <div style={{ paddingBottom: "10rem" }} />
    </PageWrapper>
  );
};

// ==========================================
// 3. STYLED COMPONENTS (A Mágica Visual)
// ==========================================

const PageWrapper = styled.main`
  width: 100%;
  color: #ffffff;
  font-family: "Manrope", sans-serif;
  overflow-x: hidden;
`;

const HeroSection = styled.header`
  max-width: 1200px;
  margin: 0 auto;
  padding: 15rem 2rem 5rem 2rem;
  @media (max-width: 768px) { padding: 12rem 1.5rem 3rem 1.5rem; }
`;

const HeroTitle = styled.h1`
  font-family: "Onest", sans-serif;
  font-size: 5rem;
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.03em;
  margin-bottom: 2.5rem;
  max-width: 900px;

  .pink { color: #ED145B; }
  @media (max-width: 768px) { font-size: 3.5rem; }
`;

const HeroSubtitle = styled.p`
  font-size: 1.8rem;
  line-height: 1.33;
  color: rgba(255, 255, 255, 0.65);
  max-width: 700px;
  @media (max-width: 768px) { font-size: 1.55rem; 
  line-height: 1.5;  }
`;

const ServicesSection = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: 5rem 2rem;
`;

const TabsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 4rem;
  padding-bottom: 2rem;
`;

const TabButton = styled.button<{ $active: boolean }>`
  background: ${({ $active }) => ($active ? "#ED145B" : "transparent")};
  border: 1px solid ${({ $active }) => ($active ? "#ED145B" : "rgba(255, 255, 255, 0.44)")};
  color: ${({ $active }) => ($active ? "#f1f1f1" : "rgba(255, 255, 255, 0.6)")};
  padding: 1rem 2rem;
  border-radius: 100px;
  font-family: "Manrope", sans-serif;
  font-size: 1.55rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    color: #f1f1f1;
    border-color: ${({ $active }) => ($active ? "#ED145B" : "rgba(255, 255, 255, 0.5)")};
  }
`;

const ServicesList = styled.div`
  display: flex;
  flex-direction: column;
`;

// --- O CARD PRINCIPAL (Modificado para o Efeito Círculo Expansivo) ---
const ServiceRow = styled.article`
  position: relative;
  overflow: hidden; /* CRÍTICO: Não deixa a cor de fundo vazar para fora das bordas */
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 4rem;
  padding: 4rem 2rem; /* Adicionei 2rem nas laterais para o fundo colorido envelopar bem os textos */
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 1.6rem; /* O arredondamento dá o aspecto de "Card de Software" */
  cursor: pointer;
  transition: border-color 0.4s ease, transform 0.4s ease;
  margin-bottom: 1rem;

  /* A MÁGICA: O pseudoelemento que cria o preenchimento circular */
  &::before {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 100%;
    /* Gradiente sutil usando o seu rosa escurecido, garantindo concordância visual */
    background: linear-gradient(135deg, rgba(237, 20, 91, 0.99) 0%, rgba(237, 20, 91, 0.02) 100%);
    
    /* Começa no canto inferior esquerdo (0% 100%) com tamanho 0% */
    clip-path: circle(0% at 0% 100%); 
    transition: clip-path 0.7s cubic-bezier(0.25, 1, 0.5, 1);
    z-index: 0;
    pointer-events: none;
  }

  &:hover {
    border-color: rgba(237, 20, 91, 0.3);
    transform: translateY(-2px); /* Micro salto sutil */
  }

  /* Quando em hover, o círculo cresce para 150%, engolindo o card inteiro */
  &:hover::before {
    clip-path: circle(150% at 0% 100%);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
    padding: 3rem 1.5rem;
  }
`;

// É vital adicionar position e z-index para que o texto não suma embaixo da animação
const ServiceTitleArea = styled.div`
  position: relative;
  z-index: 1; 
  h3 {
    font-family: "Onest", sans-serif;
    font-size: 2.7rem;
    font-weight: 600;
    color: #f1f1f1;
    margin-bottom: 1.5rem;
    line-height: 1.2;
    @media (max-width: 768px) { font-size: 2.2rem; }
  }
`;

const Tag = styled.span`
  display: inline-block;
  font-size: 1.2rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #ED145B;
  background: rgba(237, 20, 91, 0.1);
  padding: 0.4rem 1.2rem;
  border-radius: 4px;
  transition: all 0.4s ease;

  /* Quando o CARD PAI (ServiceRow) recebe o mouse, a Tag reage */
  ${ServiceRow}:hover & {
    background-color: rgba(241, 241, 241, 0.15); /* Fundo branco translúcido */
    color: #f1f1f1; /* Letra branca */
  }
`;
const ServiceDescArea = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  p {
    font-size: 1.6rem;
    line-height: 1.6;
    color: rgba(255, 255, 255, 0.65);
    @media (max-width: 768px) { font-size: 1.5rem; }
  }
`;

// --- O LINK ANIMADO (Referência Goji Labs) ---
const SaberMaisLink = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  margin-top: 2rem;
  font-size: 1.4rem;
  font-weight: 600;
  font-family: "Onest", sans-serif;
  color: rgba(255, 255, 255, 0.4);
  transition: all 0.3s ease;

  svg {
    transition: transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
  }

  /* O pulo do gato: A ação só acontece quando faz hover no PAI (ServiceRow) */
  ${ServiceRow}:hover & {
    color: #f1f1f1; /* Acende com a cor da marca */
    
    /* A flecha voa na diagonal */
    svg {
      transform: translate(4px, -4px); 
    }
  }
`;

// --- TESTIMONIALS ---
const TestimonialsSection = styled.section`
  max-width: 1200px;
  margin: 2rem auto 0 auto;
  padding: 0 2rem;
  overflow: hidden; 
`;

const TestimonialsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 4rem;

  h2 {
    font-family: "Onest", sans-serif;
    font-size: 3rem;
    font-weight: 700;
    color: #ffffff;
    max-width: 500px;
    line-height: 1.1;
    @media (max-width: 768px) { font-size: 2.8rem; margin-bottom: 2rem; }
  }

  @media (max-width: 768px) { flex-direction: column; align-items: flex-start; }
`;

const ArrowsContainer = styled.div`
  display: flex;
  gap: 1rem;
`;

const ArrowBtn = styled.button`
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #ffffff;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover:not(:disabled) {
    background: #ffffff;
    color: #000020;
  }
  
  &:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }
`;

const TestimonialCard = styled.article`
  background: rgba(255, 255, 255, 0.02);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 1.6rem;
  
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 420px; /* Aumentei um pouco para dar mais respiro aos textos maiores */

  .content { 
    padding: 4rem 3rem; 
    flex-grow: 1; 
    
    /* A MÁGICA ACONTECE AQUI: Transforma o interior do card em uma coluna flexível */
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }
  
  @media (max-width: 768px) { .content { padding: 3rem 2rem; } }
`;

const ClientLogo = styled.div`
  font-family: "Onest", sans-serif;
  font-size: 2.2rem;
  font-weight: 800;
  color: #f1f1f1;
  margin-bottom: 2.5rem;
`;

const Quote = styled.blockquote`
  font-size: 1.7rem;
  line-height: 1.33;
  color: ${(props) => props.theme.colors.gray600};
  margin: 0 0 3rem 0;
  font-weight: 500;
  @media (max-width: 768px) { font-size: 1.6rem; }
`;

const Author = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  
  /* CRÍTICO: Essa linha empurra o autor sempre para o extremo sul da .content, 
     alinhando todos os avatares na mesma linha horizontal, independente do texto acima! */
  margin-top: auto; 

  .avatar {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.1);
  }

  .info {
    display: flex;
    flex-direction: column;
    strong { font-size: 1.5rem; color: #ffffff; font-weight: 700; }
    span { font-size: 1.3rem; color: rgba(255, 255, 255, 0.5); }
  }
`;

const TestimonialFooter = styled.button`
  background: rgba(255, 255, 255, 0.03);
  border: none;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  width: 100%;
  padding: 2rem 3rem;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 1rem;
  color: #ffffff;
  font-family: "Onest", sans-serif;
  font-size: 1.4rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  border-radius: 0 0 1.6rem 1.6rem;

  svg { transition: transform 0.3s ease; }

  &:hover {
    background: rgba(255, 255, 255, 0.06);
    svg { transform: translateX(5px); color: #ED145B; }
  }
`;