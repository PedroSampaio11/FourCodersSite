import React, { useState, ChangeEvent, FormEvent } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import styled, { css, keyframes } from "styled-components";
import { Player } from "@lottiefiles/react-lottie-player";

// ==========================================
// 1. DADOS ESTÁTICOS
// ==========================================

const advantagesData = [
  {
    bgColor: "#ED145B",
    category: "Liberdade",
    title: "Autonomia e Remote-first",
    description: "Trabalhe de onde quiser. Micro-gerenciamento não existe aqui, focamos na excelência das suas entregas e no impacto do seu código.",
    colSpan: 2,
    rowSpan: 2,
  },
  {
    bgColor: "#A855F7",
    category: "Tecnologia",
    title: "Stack Moderna",
    description: "Trabalhe diariamente com Next.js, React, IA e arquiteturas Serverless.",
  },
  {
    bgColor: "#640AD5",
    category: "Time",
    title: "Elite Squad",
    description: "Aprenda, ensine e code ao lado dos melhores engenheiros e designers.",
  },
  {
    bgColor: "#344ac7",
    category: "Evolução",
    title: "Crescimento Acelerado",
    description: "Avaliações diretas e plano de carreira estruturado para high-performers.",
  },
  {
    bgColor: "#FA4F4F",
    category: "Desafios",
    title: "Projetos de Alto Impacto",
    description: "De interfaces imersivas a integrações com LLMs. Aqui você constrói a ponta da lança digital.",
    colSpan: 2,
  },
];

const hiringPositions = [
  {
    title: "Fullstack Developer",
    description: "Nós buscamos engenheiros de elite que dominam a Stack JS da cabeça aos pés para construir produtos escaláveis.",
    tags: ["Node.js", "React.js", "Next.js", "Typescript", "CI/CD", "Supabase"],
    colorTheme: "#ED145B"
  },
  {
    title: "Designer de Produto UX/UI",
    description: "Procuramos obsessivos por design centrado no usuário, pixel-perfect e protótipos de alta conversão no Figma.",
    tags: ["Figma", "Design System", "User Research", "Prototipagem"],
    colorTheme: "#FA4F4F"
  },
  {
    title: "AI Engineer & Machine Learning Specialist",
    description: "Para mentes brilhantes que vivem de LLMs, Python, LangChain e amam resolver problemas complexos com IA.",
    tags: ["Python", "OpenAI/LangChain", "LLMs", "TensorFlow", "Fine-Tuning"],
    colorTheme: "#A855F7"
  },
  {
    title: "Engineering Manager / Technical PO",
    description: "Líderes técnicos que traduzem visão de negócio em roadmap de engenharia de alta performance.",
    tags: ["Scrum/Agile", "Liderança Técnica", "Product Management", "Clickup"],
    colorTheme: "#344ac7"
  }
];

// ==========================================
// 2. ANIMAÇÕES (Keyframes)
// ==========================================

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(1rem); }
  to { opacity: 1; transform: translateY(0); }
`;

const overlayIn = keyframes`
  from { opacity: 0; backdrop-filter: blur(0px); }
  to { opacity: 1; backdrop-filter: blur(20px); }
`;

// ==========================================
// 3. ESTILOS BASE & LAYOUT SEMÂNTICO
// ==========================================

const TalentsContainer = styled.main`
  width: 100%;
  background: transparent;
  color: ${({ theme }) => theme?.colors?.white || "#ffffff"};
  font-family: "Manrope", sans-serif;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
`;

// Container Base substituindo o "Section" genérico
const BaseSectionContainer = styled.section`
  display: flex;
  height: auto;
  flex-direction: column;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 1rem; // Ajuste mobile-first
  
  @media (min-width: 768px) {
    padding: 6rem 1rem;
  }
`;

const HeroSection = styled(BaseSectionContainer)`
  padding-top: 9rem;
  @media (min-width: 768px) { padding-top: 11rem; }
`;

const CultureSection = styled(BaseSectionContainer)``;
const AdvantagesSection = styled(BaseSectionContainer)``;
const HiringSection = styled(BaseSectionContainer)``;

// ==========================================
// 4. ESTILOS DE TIPOGRAFIA (SEO FOCADO)
// ==========================================

const titleStyles = css`
  font-family: "Onest", sans-serif;
  font-weight: 700;
  color: ${({ theme }) => theme?.colors?.gray100 || "#ffffff"};
  
  .pink { color: ${({ theme }) => theme?.colors?.purple500 || "#ED145B"}; }
`;

const HeroTitle = styled.h1`
  ${titleStyles}
  font-size: 3.5rem;
  line-height: 1.1;
  letter-spacing: -0.04em;

  @media (min-width: 768px) { font-size: 5rem; }
  @media (min-width: 1024px) { font-size: 6.1rem; line-height: 1.07; }
`;

const SectionTitle = styled.h2`
  ${titleStyles}
  font-size: 2.8rem;
  line-height: 1.2;
  letter-spacing: -0.03em;
  margin-bottom: 1rem;

  @media (min-width: 768px) { font-size: 4rem; }
`;

const SectionSubtitle = styled.p`
  font-size: 1.55rem; 
  line-height: 1.5; 
  color: ${({ theme }) => theme?.colors?.gray600 || "#A8A8C0"};
  max-width: 750px;
  font-weight: 400;
  margin-bottom: 3rem;

  @media (min-width: 768px) { font-size: 1.7rem; }
`;

// ==========================================
// 5. ESTILOS DOS COMPONENTES VISUAIS
// ==========================================

// Hero
const HeroRow = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  width: 100%;
  gap: 3rem;
  @media (min-width: 1024px) { flex-direction: row; align-items: center; }
`;
const HeroContent = styled.div` flex: 1.2; display: flex; flex-direction: column; gap: 1rem; `;
const HeroAnimationWrapper = styled.div` flex: 0.8; width: 100%; max-width: 500px; margin: 0 auto; `;

// Culture
const CultureGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  @media (min-width: 768px) { grid-template-columns: repeat(3, 1fr); gap: 3rem; }
`;
const glassEffect = css`
  background: rgba(255, 255, 255, 0.02);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 1rem 4rem rgba(0, 0, 0, 0.4);
`;
const CultureCard = styled.article`
  ${glassEffect}
  padding: 3rem 2rem;
  border-radius: 2rem;
  transition: all 0.4s ease;
  &:hover { border-color: ${({ theme }) => theme?.colors?.purple500 || "#ED145B"}; transform: translateY(-1rem); }
  @media (min-width: 768px) { padding: 4rem 3rem; }
`;
const CardAccent = styled.div` width: 5rem; height: 0.5rem; background-color: ${({ theme }) => theme?.colors?.purple500 || "#ED145B"}; margin-bottom: 3rem; border-radius: 1rem; `;
const CardTitle = styled.h3` font-family: "Onest", sans-serif; font-size: 2.4rem; font-weight: 700; margin-bottom: 1.5rem; @media (min-width: 768px) { font-size: 2.7rem; margin-bottom: 2rem; }`;
const CardText = styled.p` font-size: 1.55rem; 
  line-height: 1.5;  color: rgba(255, 255, 255, 0.6); @media (min-width: 768px) { font-size: 1.6rem; }`;

// Bento
const BentoGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  margin-top: 2rem;
  @media (min-width: 768px) { grid-template-columns: repeat(2, 1fr); }
  @media (min-width: 1024px) { grid-template-columns: repeat(3, 1fr); grid-auto-rows: 250px; }
`;
const BentoCard = styled.article<{ $colSpan?: number; $rowSpan?: number; $bgColor: string }>`
  background: ${({ $bgColor }) => $bgColor};
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 1rem 4rem rgba(0, 0, 0, 0.3);
  padding: 2.5rem;
  border-radius: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1rem;
  transition: all 0.4s ease;
  &:hover { transform: scale(1.02); box-shadow: 0 1.5rem 5rem rgba(0, 0, 0, 0.4); }
  @media (min-width: 1024px) {
    grid-column: span ${({ $colSpan }) => $colSpan || 1};
    grid-row: span ${({ $rowSpan }) => $rowSpan || 1};
    padding: 3rem;
  }
  .content {
    h3 { font-family: "Onest", sans-serif; font-size: 2.4rem; font-weight: 700; margin-bottom: 2rem; color: #fff; @media (min-width: 768px) { font-size: 2.7rem; } }
    p { font-size: 1.5rem; color: rgba(255, 255, 255, 0.8); @media (min-width: 768px) { font-size: 1.6rem; } }
  }
`;
const CategoryTag = styled.div`
  display: inline-flex; align-items: center; align-self: flex-start; background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.2);
  color: #ffffff; padding: 0.6rem 1.4rem; border-radius: 5rem; font-size: 1.2rem; font-weight: 600;
  text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 2rem;
`;

// Hiring List
const HiringListContainer = styled.div` display: flex; flex-direction: column; gap: 2rem; margin-top: 3rem; `;
const HiringCard = styled.article<{ $accentColor: string }>`
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid ${({ $accentColor }) => `${$accentColor}44`};
  box-shadow: 0 0 1.5rem ${({ $accentColor }) => `${$accentColor}4`};
  padding: 2.5rem 2rem;
  border-radius: 1rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
  animation: ${fadeIn} 0.5s ease-out;
  cursor: pointer;

  &:hover {
    transform: scale(1.015);
    background: rgba(255, 255, 255, 0.04);
    box-shadow: 0 1rem 4rem ${({ $accentColor }) => `${$accentColor}7`};
    filter: brightness(1.14);
    border: 1px solid ${({ $accentColor }) => $accentColor};
  }

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 3rem 4rem;
  }

  .position-info {
    flex: 1;
    width: 100%;
    h3 { font-family: "Onest", sans-serif; font-size: 2.2rem; font-weight: 700; color: ${({ $accentColor }) => $accentColor}; margin-bottom: 1rem; @media (min-width: 768px){font-size: 2.7rem;} }
    p { font-size: 1.55rem; 
  line-height: 1.5;  color: rgba(255, 255, 255, 0.7); max-width: 800px; line-height: 1.5; @media (min-width: 768px){font-size: 1.5rem;} }
  }
  .cta-area { display: none; margin-left: 2rem; @media (min-width: 768px) { display: block; } }
`;
const TagList = styled.div` display: flex; flex-wrap: wrap; gap: 0.8rem; margin-top: 2rem; `;
const Tag = styled.span<{ $accentColor: string }>`
  font-size: 1.22rem; font-weight: 600; color: #fff; background: ${({ $accentColor }) => `${$accentColor}15`};
  border: 1px solid ${({ $accentColor }) => `${$accentColor}12`}; padding: 0.5rem 1.2rem; border-radius: 5rem;
  transition: 0.3s ease;
  @media (min-width: 768px){ font-size: 1.2rem; }
  ${HiringCard}:hover & { background: ${({ $accentColor }) => `${$accentColor}30`}; }
`;
const ExpertCardButton = styled.button<{ $accentColor: string }>`
  display: inline-flex; align-items: center; justify-content: center; gap: 1rem;
  background: ${({ $accentColor }) => $accentColor}; border: 1px solid ${({ $accentColor }) => $accentColor};
  color: #fff; padding: 1.2rem 2.8rem; border-radius: 0.5rem; cursor: pointer;
  font-family: 'Onest', sans-serif; font-size: 1.4rem; font-weight: 600; text-transform: uppercase;
  transition: all 0.3s ease;
  &:hover { transform: translateY(-0.3rem) scale(1.02); box-shadow: 0 0.5rem 1.5rem ${({ $accentColor }) => `${$accentColor}7`}; }
  &:disabled { opacity: 0.7; cursor: not-allowed; transform: none; box-shadow: none; }
`;
const MobileCta = styled(ExpertCardButton)`
  display: flex; width: 100%; margin-top: 2rem;
  @media (min-width: 768px) { display: none; }
`;

// Modal Form
const Overlay = styled.div`
  position: fixed; top: 0; left: 0; width: 100%; height: 100vh; background: rgba(0, 0, 32, 0.9);
  display: flex; justify-content: center; align-items: center; z-index: 10000; animation: ${overlayIn} 0.3s ease; padding: 1rem;
`;
const ModalContent = styled.div<{ $accentColor: string }>`
  background: ${({ theme }) => theme?.colors?.background || "#000020"}; border: 1px solid ${({ $accentColor }) => $accentColor};
  padding: 3rem 2rem; border-radius: 1.5rem; width: 100%; max-width: 600px; position: relative;
  box-shadow: 0 2rem 6rem rgba(0, 0, 0, 0.5);
  @media (min-width: 768px) { padding: 5rem; }
`;
const CloseModalBtn = styled.button`
  position: absolute; top: 1.5rem; right: 2rem; background: transparent; border: none;
  color: rgba(255, 255, 255, 0.444); font-size: 3rem; cursor: pointer; &:hover { color: white; }
`;
const Form = styled.form` display: flex; flex-direction: column; gap: 1.5rem; margin-top: 3rem; `;
const FormGroup = styled.div<{ $accentColor: string }>`
  display: flex; flex-direction: column; gap: 0.8rem;
  label { font-size: 1.3rem; color: rgba(255, 255, 255, 0.77); font-weight: 500; }
  input {
    background: ${({ theme }) => theme?.colors?.offBlack || "#1B1B1B"}; border: 1px solid rgba(255, 255, 255, 0.1);
    color: #ffffff; padding: 1.2rem; border-radius: 0.5rem; font-size: 1.5rem; transition: 0.2s;
    &:focus { outline: none; border-color: ${({ $accentColor }) => $accentColor}; background: rgba(255, 255, 255, 0.05); }
    &:disabled { opacity: 0.6; cursor: not-allowed; }
  }
`;
const SubmitButton = styled(ExpertCardButton)` width: 100%; margin-top: 1rem; padding: 1.5rem; font-size: 1.5rem; `;


// ==========================================
// 6. COMPONENTES SEPARADOS (Arquitetura)
// ==========================================

const Hero = () => (
  <HeroSection>
    <HeroRow>
      <HeroContent data-aos="fade-up" data-aos-duration="800">
        <HeroTitle>
          Construa o Futuro <span className="pink">,</span><br />
          Trabalhe com Liberdade<span className="pink">.</span>
        </HeroTitle>
      </HeroContent>
      <HeroAnimationWrapper data-aos="fade-left" data-aos-duration="800">
        <Player src="/assets/CODING.json" loop autoplay style={{ width: "100%", height: "100%" }} />
      </HeroAnimationWrapper>
    </HeroRow>
  </HeroSection>
);

const Culture = () => (
  <CultureSection>
    <CultureGrid>
      <CultureCard>
        <CardAccent />
        <CardTitle>Propósito</CardTitle>
        <CardText>Impulsionar a inovação e o crescimento de negócios ao transformar ideias complexas em soluções digitais intuitivas, escaláveis e de alta performance.</CardText>
      </CultureCard>
      <CultureCard>
        <CardAccent />
        <CardTitle>Visão</CardTitle>
        <CardText>Ser o studio de desenvolvimento e inovação digital mais ágil e estratégico do mercado, reconhecido pela excelência técnica e parceria genuína.</CardText>
      </CultureCard>
      <CultureCard>
        <CardAccent />
        <CardTitle>Valores</CardTitle>
        <CardText>Inovação Constante, Excelência, Transparência, Agilidade, Design Centrado no Humano, Co-criação e Foco em ROI.</CardText>
      </CultureCard>
    </CultureGrid>
  </CultureSection>
);

const Advantages = () => (
  <AdvantagesSection>
    <SectionTitle data-aos="fade-right">Vantagens do Squad<span className="pink">.</span></SectionTitle>
    <SectionSubtitle data-aos="fade-right">O ecossistema que criamos para você focar apenas em construir o futuro.</SectionSubtitle>
    <BentoGrid>
      {advantagesData.map((adv) => (
        <BentoCard key={adv.category} $bgColor={adv.bgColor} $colSpan={adv.colSpan} $rowSpan={adv.rowSpan}>
          <CategoryTag>{adv.category}</CategoryTag>
          <div className="content">
            <h3>{adv.title}</h3>
            <p>{adv.description}</p>
          </div>
        </BentoCard>
      ))}
    </BentoGrid>
  </AdvantagesSection>
);

const ApplicationModal = ({ position, onClose }: { position: any, onClose: () => void }) => {
  const FORMSPREE_FORM_URL = "https://formspree.io/f/mykbzwaw";

  const [formData, setFormData] = useState({ 
    name: "", 
    email: "", 
    whatsapp: "", 
    linkedin: "" 
  });
  
  // Estado para prevenir múltiplos envios e dar feedback visual
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (isSubmitting) return; // Trava de segurança
    setIsSubmitting(true);
    
    // Inicia o toast de loading e captura o ID
    const loadingToast = toast.loading("Enviando seu perfil...");

    // Prepara os dados, adicionando o nome da vaga no corpo do e-mail e no assunto
    const payload = {
      ...formData,
      Vaga_Desejada: position.title,
      _subject: `Candidatura FourCoders: ${position.title} - ${formData.name}`,
    };

    try {
      const response = await fetch(FORMSPREE_FORM_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        toast.success("Perfil enviado com sucesso! Entraremos em contato.", {
          id: loadingToast,
        });
        
        setFormData({ name: "", email: "", whatsapp: "", linkedin: "" });
        onClose();
      } else {
        const data = await response.json();
        if (data && data.errors) {
          const errorMessage = data.errors.map((error: any) => error.message).join(", ");
          toast.error(`Erro: ${errorMessage}`, { id: loadingToast });
        } else {
          toast.error("Ops! Ocorreu um erro ao enviar. Tente novamente.", {
            id: loadingToast,
          });
        }
      }
    } catch (error) {
      toast.error("Erro de conexão. Verifique sua internet.", {
        id: loadingToast,
      });
    } finally {
      setIsSubmitting(false); // Libera o form independente do resultado
    }
  };

  return (
    <Overlay onClick={onClose}>
      <ModalContent $accentColor={position.colorTheme} onClick={(e) => e.stopPropagation()}>
        <CloseModalBtn onClick={onClose} disabled={isSubmitting}>&times;</CloseModalBtn>
        <SectionTitle style={{ fontSize: "2.4rem", marginBottom: "0.5rem" }}>
          Candidatar-se:<br />
          <span style={{ color: position.colorTheme }}>{position.title}</span>
        </SectionTitle>
        <Form onSubmit={handleSubmit}>
          <FormGroup $accentColor={position.colorTheme}>
            <label>Nome Completo</label>
            <input 
              type="text" 
              name="name" 
              value={formData.name} 
              onChange={handleInputChange} 
              required 
              placeholder="Ex: João Silva" 
              disabled={isSubmitting}
            />
          </FormGroup>
          <FormGroup $accentColor={position.colorTheme}>
            <label>Email Profissional</label>
            <input 
              type="email" 
              name="email" 
              value={formData.email} 
              onChange={handleInputChange} 
              required 
              placeholder="dev@expert.com" 
              disabled={isSubmitting}
            />
          </FormGroup>
          <FormGroup $accentColor={position.colorTheme}>
            <label>WhatsApp (com DDD)</label>
            <input 
              type="tel" 
              name="whatsapp" 
              value={formData.whatsapp} 
              onChange={handleInputChange} 
              required 
              placeholder="11 99999-9999" 
              disabled={isSubmitting}
            />
          </FormGroup>
          <FormGroup $accentColor={position.colorTheme}>
            <label>Link do LinkedIn</label>
            <input 
              type="url" 
              name="linkedin" 
              value={formData.linkedin} 
              onChange={handleInputChange} 
              required 
              placeholder="https://linkedin.com/in/perfil" 
              disabled={isSubmitting}
            />
          </FormGroup>
          
          <SubmitButton $accentColor={position.colorTheme} type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Enviando perfil..." : "Enviar Perfil para Análise"}
          </SubmitButton>
        </Form>
      </ModalContent>
    </Overlay>
  );
};

// ==========================================
// 7. COMPONENTE PRINCIPAL (Orquestrador)
// ==========================================

export const Talents: React.FC = () => {
  const [selectedPosition, setSelectedPosition] = useState<any | null>(null);

  return (
    <TalentsContainer>
      <Hero />
      <Culture />
      <Advantages />
      
      <HiringSection>
        <SectionTitle>Perfis Estratégicos que Mapeamos<span className="pink">.</span></SectionTitle>
        <SectionSubtitle>Não temos vagas ativas no momento, mas procuramos mentes brilhantes para nosso banco de elite.</SectionSubtitle>
        
        <HiringListContainer>
          {hiringPositions.map((pos, index) => (
            <HiringCard key={index} $accentColor={pos.colorTheme} onClick={() => setSelectedPosition(pos)}>
              <div className="position-info">
                <h3>{pos.title}</h3>
                <p>{pos.description}</p>
                <TagList>
                  {pos.tags.map(tag => <Tag key={tag} $accentColor={pos.colorTheme}>{tag}</Tag>)}
                </TagList>
                <MobileCta $accentColor={pos.colorTheme}>Enviar Perfil</MobileCta>
              </div>
              <div className="cta-area">
                <ExpertCardButton $accentColor={pos.colorTheme} onClick={(e: React.MouseEvent) => {
                  e.stopPropagation(); 
                  setSelectedPosition(pos);
                }}>
                  Enviar Perfil
                </ExpertCardButton>
              </div>
            </HiringCard>
          ))}
        </HiringListContainer>
      </HiringSection>

      {selectedPosition && (
        <ApplicationModal position={selectedPosition} onClose={() => setSelectedPosition(null)} />
      )}

      <div style={{ paddingBottom: "10rem" }} />
      
      {/* Garantindo que o Toast sempre renderize por cima de tudo e no topo */}
      <Toaster position="top-center" reverseOrder={false} />
    </TalentsContainer>
  );
};