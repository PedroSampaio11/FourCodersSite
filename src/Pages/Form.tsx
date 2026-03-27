import { useState } from "react";
import styled, { keyframes } from "styled-components";
import toast, { Toaster } from "react-hot-toast";

export const Form = () => {
  const FORMSPREE_FORM_URL = "https://formspree.io/f/mgonojkd";

  const [formState, setFormState] = useState({
    name: "",
    countryCode: "+55", // <-- Novo estado para o código do país (padrão Brasil)
    phone: "",
    email: "",
    projectType: "aplicação web",
    urgency: "o quanto antes",
    budget: "R$3.000 - R$10.000",
    projectFor: "Próprio",
    consent: false,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const target = e.target as HTMLInputElement;
    const value = target.type === "checkbox" ? target.checked : target.value;
    
    setFormState((s) => ({ ...s, [target.name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const loadingToast = toast.loading("Enviando sua solicitação...");

    // Concatena o código do país com o número antes de enviar para o Formspree
    const fullPhone = `${formState.countryCode} ${formState.phone}`;

    // Cria um payload específico para envio, mascarando o telefone completo no campo que importa
    const payloadForFormspree = {
      ...formState,
      phone: fullPhone, // Substitui o 'phone' simples pelo número com DDI
    };

    try {
      const response = await fetch(FORMSPREE_FORM_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payloadForFormspree), // Envia o payload modificado
      });

      if (response.ok) {
        toast.success(
          "Proposta enviada! Nossa equipe entrará em contato em breve.",
          { id: loadingToast }
        );
        // Reseta o estado
        setFormState({
          name: "",
          countryCode: "+55",
          phone: "",
          email: "",
          projectType: "aplicação web",
          urgency: "o quanto antes",
          budget: "R$3.000 - R$10.000",
          projectFor: "Próprio",
          consent: false,
        });
      } else {
        toast.error("Ops! Algo deu errado. Tente novamente.", {
          id: loadingToast,
        });
      }
    } catch (error) {
      toast.error("Erro de conexão. Verifique sua internet.", {
        id: loadingToast,
      });
    }
  };

  return (
    <Main>
      <GlassSection>
        <LayoutContainer>
          {/* TEXTO NA DIREITA (Desktop) / CIMA (Mobile) */}
          <TextSection>
            <Header>
              <Title>
                Eleve
                <br />
                o Seu Nível
                <br />
                Digital<span className="pink">.</span>
              </Title>
              <Description>
                De Landing Pages a sistemas impulsionados por Inteligência
                Artificial. Unimos design de ponta e arquitetura robusta para
                colocar sua empresa no futuro.
              </Description>
            </Header>
          </TextSection>

          {/* FORMULÁRIO NA ESQUERDA (Desktop) / BAIXO (Mobile) */}
          <FormSection>
            <FormWrapper onSubmit={handleSubmit}>
              <Field>
                <Label htmlFor="name">Como podemos te chamar? *</Label>
                <Input
                  id="name"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  required
                  placeholder="Seu nome ou empresa"
                />
              </Field>

    <Field>
                <Label htmlFor="phone">WhatsApp para contato *</Label>
                {/* Novo layout flex para o telefone. 
                    Sugiro criar um styled.div chamado 'PhoneInputWrapper' 
                    com display: flex, gap: 0.5rem e width: 100% 
                */}
                <div style={{ display: 'flex', gap: '0.8rem', width: '100%' }}>
                  <Select
                    id="countryCode"
                    name="countryCode"
                    value={formState.countryCode}
                    onChange={handleChange}
                    style={{ width: '35%', minWidth: '80px' }} // Ajuste visual do Select
                  >
                    <option value="+55">🇧🇷 +55</option>
                    <option value="+1">🇺🇸 +1</option>
                    <option value="+351">🇵🇹 +351</option>
                    <option value="+44">🇬🇧 +44</option>
                    {/* Adicione outros DDI comuns conforme o seu foco de clientes */}
                    <option value="Outro">Outro</option>
                  </Select>
                  
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formState.phone}
                    onChange={handleChange}
                    required
                    style={{ flex: 1 }} // O input ocupa o restante do espaço
                    placeholder="(11) 99999-9999"
                  />
                </div>
              </Field>

              <FieldFull>
                <Label htmlFor="email">Seu melhor e-mail *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formState.email}
                  onChange={handleChange}
                  required
                  placeholder="exemplo@dominio.com"
                />
              </FieldFull>

              <FieldFull>
                <Label htmlFor="projectType">O que você precisa hoje?</Label>
                <Select
                  id="projectType"
                  name="projectType"
                  value={formState.projectType}
                  onChange={handleChange}
                >
                  <option value="aplicação web">Website</option>
                  <option value="aplicativo">App Mobile (iOS & Android)</option>
                  <option value="IA/LLM">Inteligência Artificial & LLMs</option>
                  <option value="site">Landing Page de Alta Conversão</option>
                </Select>
              </FieldFull>

              <Field>
                <Label htmlFor="urgency">Prazo estimado</Label>
                <Select
                  id="urgency"
                  name="urgency"
                  value={formState.urgency}
                  onChange={handleChange}
                >
                  <option value="o quanto antes">O quanto antes</option>
                  <option value="1 a 2 semanas">1 a 2 semanas</option>
                  <option value="30 dias+">30 dias ou mais</option>
                </Select>
              </Field>

              <Field>
                <Label htmlFor="budget">Investimento previsto</Label>
                <Select
                  id="budget"
                  name="budget"
                  value={formState.budget}
                  onChange={handleChange}
                >
                  <option value="R$3k - R$10k">R$2.999 - R$9.999</option>
                  <option value="R$10k - R$30k">R$9.999 - R$29.999</option>
                  <option value="acima de R$30k">Acima de R$29.999</option>
                  <option value="não definido">Ainda não definido</option>
                </Select>
              </Field>

              {/* CHECKBOX LGPD */}
              <CheckboxContainer>
                <input
                  type="checkbox"
                  id="consent"
                  name="consent"
                  checked={formState.consent}
                  onChange={handleChange}
                  required
                />
                <Label htmlFor="consent" className="checkbox-label">
                  Seus dados estão seguros conosco. Seguimos as diretrizes da LGPD para garantir sua privacidade. 
                </Label>
              </CheckboxContainer>

              <Actions>
                <SubmitButton type="submit">Construir Meu Projeto</SubmitButton>
              </Actions>
            </FormWrapper>
          </FormSection>
        </LayoutContainer>
      </GlassSection>
      <Toaster position="top-center" />
    </Main>
  );
};

// --- STYLED COMPONENTS & ANIMATIONS ---

const glowingBorder = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const Main = styled.main`
  min-height: 100vh;
  width: 100vw;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6rem 1rem;
  overflow-x: hidden;
  margin-bottom: 4rem;
    @media (max-width: 700px) {
    padding: 2rem 1re !important;
    min-height: 50vh;
      }
`;

const GlassSection = styled.section`
  width: 100%;
  max-width: 1150px;
  background: rgba(255, 255, 255, 0.022);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-radius: 28px;
  padding: 6rem 4rem;
  font-family: "Onest", sans-serif;
  position: relative;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 24px;
    padding: 2px;
    background: linear-gradient(
      60deg,
      rgba(255, 255, 255, 0.03) 10%,
      #ed145b 40%,
      #5708C9 60%,
      rgba(255, 255, 255, 0.03) 90%
    );
    background-size: 300% 300%;
    animation: ${glowingBorder} 8s ease-in-out infinite;
    -webkit-mask:
      linear-gradient(#fff 0 0) content-box,
      linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
  }

  @media (max-width: 650px) {
    padding: 4rem 2rem;
    max-width: 100%;
  }
`;

const LayoutContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 6rem;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 3rem;
  }
`;

const TextSection = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const FormSection = styled.div`
  flex: 1.3;
  width: 100%;
`;

const Header = styled.div`
  text-align: left;
  display: flex;
  flex-direction: column;
  justify-content: left;
`;

const Title = styled.h1`
  color: ${(props) => props.theme?.colors?.gray100 || "#fff"}; 
  font-size: clamp(3.2rem, 4.5vw, 5.2rem);
  font-weight: 800;
  line-height: 0.91;
  margin-bottom: 2rem;
  text-transform: initial;
  letter-spacing: -1px;
  width: 100%;

  .pink {
    color: #ed145b;
  }

  @media (max-width: 900px) {
    width: 100%;
    line-height: 1.1; 
    br {
      display: none; 
    }
  }
`;

const Description = styled.p`
  color: #A8A8C0;
  font-size: 1.6rem;
  line-height: 1.33;
  font-weight: 400;
  max-width: 100%;

  @media (max-width: 650px) {
    max-width: 100%;
  font-size: 1.55rem; 
  line-height: 1.5; 
  }
`;

const FormWrapper = styled.form`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
`;

const FieldFull = styled(Field)`
  grid-column: 1 / -1;
`;

const Label = styled.label`
  color: ${(props) => props.theme?.colors?.gray300 || "#d1d5db"};
  font-size: 1.5rem;
  margin-bottom: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.1px;
`;

const Input = styled.input`
  padding: 1.2rem;
  background: #0c0c2a;
  border: 1.4px solid rgba(168, 168, 192, 0.55);
  border-radius: 12px;
  color: #a8a8c0;
  font-size: 1.5rem;
  outline: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &:focus {
    border-color: #ed145b;
    background: rgba(255, 255, 255, 0.055);
  }

  &::placeholder {
    color: rgba(168, 168, 192, 0.628) !important;
  }
`;

const Select = styled.select`
  padding: 1.1rem 1.3rem;
  background: #0c0c2a;
  border: 1.4px solid rgba(168, 168, 192, 0.55);
  border-radius: 12px;
  color: rgba(168, 168, 192, 0.628) !important;
  font-size: 1.4rem;
  outline: none;
  cursor: pointer;
  appearance: none;

  option {
    background: #0a0a1a !important;
    color: #a8a8c0 !important;
  }
`;

// --- NOVO COMPONENTE DO CHECKBOX ---
const CheckboxContainer = styled.div`
  grid-column: 1 / -1;
  display: flex;
  align-items: flex-start;
  gap: 1.2rem;
  margin-top: 0.5rem;

  input[type="checkbox"] {
    appearance: none;
    background-color: #0c0c2a;
    margin: 0;
    font: inherit;
    color: currentColor;
    width: 2.2rem;
    height: 2.2rem;
    border: 1.4px solid rgba(168, 168, 192, 0.55);
    border-radius: 6px;
    display: grid;
    place-content: center;
    cursor: pointer;
    transition: all 0.2s ease-in-out;
    flex-shrink: 0;
    margin-top: 0.1rem;
  }

  input[type="checkbox"]::before {
    content: "";
    width: 1.2rem;
    height: 1.2rem;
    transform: scale(0);
    transition: 120ms transform ease-in-out;
    background-color: #ed145b;
    transform-origin: center;
    clip-path: polygon(14% 44%, 0 65%, 50% 100%, 100% 16%, 80% 0%, 43% 62%);
  }

  input[type="checkbox"]:checked::before {
    transform: scale(1);
  }

  input[type="checkbox"]:checked {
    border-color: #ed145b;
  }

  .checkbox-label {
    margin-bottom: 0;
    font-size: 1.3rem;
    color: #8b8b9f;
    line-height: 1.5;
    font-weight: 400;
    cursor: pointer;

    a {
      color: #ed145b;
      text-decoration: none;
      font-weight: 600;
      transition: all 0.2s ease;

      &:hover {
        filter: brightness(1.2);
        text-decoration: underline;
      }
    }
  }
`;

const Actions = styled.div`
  grid-column: 1 / -1;
  margin-top: 1.5rem;
  display: flex;
  justify-content: center;
`;

const SubmitButton = styled.button`
  width: 100%;
  background: linear-gradient(90deg, #ed145b 0%, #5708C9 100%);
  color: #fff;
  border: none;
  padding: 2rem 1rem;
  border-radius: 22px;
  font-size: 1.7rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.4s ease;

  &:hover {
    transform: translateY(-1px);
    filter: brightness(1.1);
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: 600px) {
    width: 100%;
  }
`;