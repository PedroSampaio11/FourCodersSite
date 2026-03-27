import React, { useState } from "react";
import styled, { keyframes } from "styled-components";

// ==========================================
// 1. DADOS DE VALOR (Conteúdo para SEO e UX)
// ==========================================
const newsletterPillars = [
  {
    category: "Engenharia Web",
    title: "Arquitetura & Código",
    description: "Casos de estudo reais sobre escalabilidade, React, Next.js e decisões de infraestrutura que impactam o ROI.",
  },
  {
    category: "Inteligência Artificial",
    title: "Integração de LLMs",
    description: "Como estamos aplicando agentes autônomos na prática. Saia da teoria e veja a IA gerando valor em produtos reais.",
  },
  {
    category: "UX/UI Design",
    title: "Design de Conversão",
    description: "Análises de usabilidade, psicologia cognitiva em interfaces e estratégias de design que transformam cliques em clientes.",
  }
];

// ==========================================
// 2. COMPONENTE PRINCIPAL
// ==========================================
export const Newsletter: React.FC = () => {
  const FORMSPREE_NEWSLETTER_URL = "https://formspree.io/f/xrbkvzlj";

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // Validação em Tempo Real (UX Premium)
  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validação de front-end
    if (!validateEmail(email)) {
      setStatus("error");
      setErrorMessage("Por favor, insira um e-mail válido.");
      return;
    }

    setStatus("loading");
    
    try {
      const response = await fetch(FORMSPREE_NEWSLETTER_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ 
          email: email,
          _subject: "Nova inscrição na Newsletter FourCoders!" 
        }),
      });

      if (response.ok) {
        setStatus("success");
        setEmail(""); // Limpa o campo após o sucesso
        
        // Opcional: Volta o formulário ao estado inicial após 5 segundos 
        // caso a mesma pessoa queira cadastrar outro e-mail
        setTimeout(() => {
          setStatus("idle");
        }, 5000);

      } else {
        const data = await response.json();
        setStatus("error");
        
        // Tratamento de erros do próprio Formspree
        if (data && data.errors) {
          const formspreeError = data.errors.map((err: any) => err.message).join(", ");
          setErrorMessage(`Erro: ${formspreeError}`);
        } else {
          setErrorMessage("Ops! Ocorreu um erro no servidor. Tente novamente mais tarde.");
        }
      }
    } catch (error) {
      setStatus("error");
      setErrorMessage("Erro de conexão. Verifique sua internet e tente novamente.");
    }
  };

  return (
    <PageWrapper>
      <HeroSection>
        <Badge data-aos="fade-down">Conteúdo Exclusivo</Badge>
        <HeroTitle data-aos="fade-up">
          Descodifique o futuro dos <br />
          <span className="pink">Produtos Digitais.</span>
        </HeroTitle>
        <HeroSubtitle data-aos="fade-up" data-aos-delay="100">
          Junte-se a CTOs, Founders e Product Managers de elite. Receba quinzenalmente nossos melhores insights sobre engenharia de software, design estratégico e IA diretamente na sua caixa de entrada.
        </HeroSubtitle>

        <FormContainer data-aos="fade-up" data-aos-delay="200" onSubmit={handleSubmit} noValidate>
          <InputWrapper $isError={status === "error"}>
            <label htmlFor="emailInput" className="sr-only">Seu melhor e-mail corporativo</label>
            <EmailInput
              id="emailInput"
              type="email"
              name="email"
              placeholder="Seu melhor e-mail corporativo..."
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                // Reseta o estado de erro assim que o usuário volta a digitar
                if (status === "error") setStatus("idle");
              }}
              disabled={status === "loading" || status === "success"}
            />
            <SubmitButton 
              type="submit" 
              disabled={status === "loading" || status === "success" || !email}
            >
              {status === "loading" ? <Spinner /> : status === "success" ? "Inscrito!" : "Assinar Newsletter"}
            </SubmitButton>
          </InputWrapper>
          
          {/* Feedback Visual de Erro ou Sucesso */}
          {status === "error" && <FeedbackMessage $type="error">{errorMessage}</FeedbackMessage>}
          {status === "success" && <FeedbackMessage $type="success">Bem-vindo ao futuro! Verifique sua caixa de entrada.</FeedbackMessage>}
          
          <MicroCopy>Zero spam. Cancele a assinatura quando quiser.</MicroCopy>
        </FormContainer>
      </HeroSection>

      <PillarsSection>
        <PillarsHeader data-aos="fade-in">
          <h2>O que chega no seu e-mail<span className="pink">?</span></h2>
          <p>Sem jargões vazios. Apenas conhecimento técnico aplicável e estratégico.</p>
        </PillarsHeader>

        <CardsGrid>
          {newsletterPillars.map((pillar, idx) => (
            <ValueCard key={idx} data-aos="fade-up" data-aos-delay={idx * 100}>
              <CardTag>{pillar.category}</CardTag>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </ValueCard>
          ))}
        </CardsGrid>
      </PillarsSection>
    </PageWrapper>
  );
};

// ==========================================
// 3. STYLED COMPONENTS (Design System & Microinterações)
// ==========================================

const PageWrapper = styled.main`
  width: 100%;
  color: #ffffff;
  font-family: "Manrope", sans-serif;
  overflow-x: hidden;
`;

const HeroSection = styled.section`
  max-width: 800px;
  margin: 0 auto;
  padding: 15rem 2rem 8rem 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  @media (max-width: 768px) { padding: 10rem 1.5rem 5rem 1.5rem; }
`;

const Badge = styled.span`
  display: inline-block;
  font-size: 1.22rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: #ED145B;
  background: rgba(237, 20, 91, 0.1);
  padding: 0.6rem 1.6rem;
  border-radius: 100px;
  margin-bottom: 2rem;
  border: 1px solid rgba(237, 20, 91, 0.2);
`;

const HeroTitle = styled.h1`
  font-family: "Onest", sans-serif;
  font-size: 5.5rem;
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.03em;
  margin-bottom: 2rem;

  .pink { color: #ED145B; }
  @media (max-width: 768px) { font-size: 3.5rem; }
`;

const HeroSubtitle = styled.p`
  font-size: 1.8rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.65);
  max-width: 650px;
  margin-bottom: 4rem;
  @media (max-width: 768px) { font-size: 1.55rem;  }
`;

// --- FORMULÁRIO DE ALTA CONVERSÃO ---
const FormContainer = styled.form`
  width: 100%;
  max-width: 550px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const InputWrapper = styled.div<{ $isError: boolean }>`
  display: flex;
  width: 100%;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid ${({ $isError }) => ($isError ? "#ff4d4d" : "rgba(255, 255, 255, 0.1)")};
  border-radius: 100px;
  padding: 0.6rem;
  transition: all 0.3s ease;
  position: relative;

  &:focus-within {
    border-color: #ED145B;
    background: rgba(255, 255, 255, 0.05);
    box-shadow: 0 0 0 4px rgba(237, 20, 91, 0.15);
  }

  /* Acessibilidade para Screen Readers */
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    border: 0;
  }

  @media (max-width: 500px) {
    flex-direction: column;
    border-radius: 16px;
    padding: 2rem 1rem;
    gap: 2rem;
    background: transparent;
    border: none;
    
    &:focus-within { box-shadow: none; }
  }
`;

const EmailInput = styled.input`
  flex: 1;
  background: transparent;
  border: none;
  color: #fff;
  font-family: "Manrope", sans-serif;
  font-size: 1.6rem;
  padding: 0 2rem;
  outline: none;

  &::placeholder { color: rgba(255, 255, 255, 0.3); }

  @media (max-width: 500px) {
    width: 100%;
    height: 77px;
    padding: 1rem 2rem;
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }
`;

const SubmitButton = styled.button`
  background: #ED145B;
  color: #ffffff;
  font-family: "Onest", sans-serif;
  font-size: 1.5rem;
  font-weight: 600;
  border: none;
  border-radius: 100px;
  padding: 0 3rem;
  height: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 160px;

  &:hover:not(:disabled) {
    background: #ff1a6b;
    transform: translateY(-2px);
  }

  &:disabled {
    background: rgba(237, 20, 91, 0.5);
    cursor: not-allowed;
  }

  @media (max-width: 500px) {
    width: 100%;
    border-radius: 8px;
    height: 50px;
  }
`;

const FeedbackMessage = styled.span<{ $type: "success" | "error" }>`
  margin-top: 1.5rem;
  font-size: 1.4rem;
  font-weight: 500;
  color: ${({ $type }) => ($type === "success" ? "rgba(19, 237, 40, 0.99)" : "#ff4d4d")};
`;

const MicroCopy = styled.p`
  margin-top: 1.5rem;
  font-size: 1.3rem;
  color: rgba(255, 255, 255, 0.4);
`;

// Animação do Spinner
const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const Spinner = styled.div`
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255,255,255,0.3);
  border-top: 2px solid #fff;
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`;

// --- SEÇÃO DOS CARDS (Estilo Goji Labs Adaptado) ---
const PillarsSection = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: 5rem 2rem 10rem 2rem;
`;

const PillarsHeader = styled.div`
  text-align: center;
  margin-bottom: 5rem;

  h2 {
    font-family: "Onest", sans-serif;
    font-size: 3.5rem;
    font-weight: 700;
    margin-bottom: 1rem;
    .pink { color: #ED145B; }
  }

  p {
    font-size: 1.6rem;
    color: rgba(255, 255, 255, 0.6);
  }
`;

const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3rem;

  @media (max-width: 1024px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 768px) { grid-template-columns: 1fr; }
`;

const ValueCard = styled.article`
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 1.6rem;
  padding: 4rem 3rem;
  position: relative;
  overflow: hidden;
  transition: all 0.4s ease;
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  /* O mesmo efeito de envelopamento do seu componente de Serviços */
  &::before {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, rgba(237, 20, 91, 0.15) 0%, rgba(237, 20, 91, 0) 100%);
    clip-path: circle(0% at 0% 100%);
    transition: clip-path 0.7s cubic-bezier(0.25, 1, 0.5, 1);
    z-index: 0;
  }

  &:hover {
    border-color: rgba(237, 20, 91, 0.4);
    transform: translateY(-5px);
    &::before { clip-path: circle(150% at 0% 100%); }
  }

  h3, p, span { position: relative; z-index: 1; }

  h3 {
    font-family: "Onest", sans-serif;
    font-size: 2.2rem;
    font-weight: 700;
    margin-bottom: 1.5rem;
    color: #f1f1f1;
  }

  p {
    font-size: 1.5rem;
    line-height: 1.6;
    color: rgba(255, 255, 255, 0.65);
  }
`;

const CardTag = styled.span`
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #ED145B;
  margin-bottom: 2rem;
  display: block;
`;