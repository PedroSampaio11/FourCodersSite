import { useState } from "react";
import styled, { keyframes } from "styled-components"; // Adicionamos o keyframes aqui
import toast, { Toaster } from "react-hot-toast";

export const Form = () => {
  const FORMSPREE_FORM_URL = "https://formspree.io/f/mgonojkd";

  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    email: "",
    projectType: "aplicação web",
    urgency: "o quanto antes",
    budget: "R$3.000 - R$10.000",
    projectFor: "Próprio",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormState((s) => ({ ...s, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const loadingToast = toast.loading("Enviando sua solicitação...");

    try {
      const response = await fetch(FORMSPREE_FORM_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formState),
      });

      if (response.ok) {
        toast.success(
          "Proposta enviada! Nossa equipe entrará em contato em breve.",
          { id: loadingToast },
        );
        setFormState({
          name: "",
          phone: "",
          email: "",
          projectType: "aplicaçao web",
          urgency: "o quanto antes",
          budget: "R$3.000 - R$10.000",
          projectFor: "Próprio",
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
        <Header>
          <Title>Fale Conosco</Title>
          <Description>
            Conte-nos brevemente sobre o seu projeto. Analisaremos sua demanda e
            retornaremos com uma solução estratégica em até 24h.
          </Description>
        </Header>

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
            <Input
              id="phone"
              name="phone"
              type="tel"
              maxLength={11}
              value={formState.phone}
              onChange={handleChange}
              required
              placeholder="(11) 99999-9999"
            />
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
              <option value="aplicaçao web">Website</option>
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
              <option value="R$3k - R$10k">R$3.000 - R$10.000</option>
              <option value="R$10k - R$30k">R$10.000 - R$30.000</option>
              <option value="acima de R$30k">Acima de R$30.000</option>
              <option value="não definido">Ainda não definido</option>
            </Select>
          </Field>

          <Actions>
            <SubmitButton type="submit">
              Construir Meu Projeto
            </SubmitButton>
          </Actions>
        </FormWrapper>
      </GlassSection>
      <Toaster position="top-center" />
    </Main>
  );
};

// --- STYLED COMPONENTS & ANIMATIONS ---

// 1. Criamos a animação da borda (fluida, vai e volta sutilmente)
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
  padding: 4rem 1rem;
  overflow-x: hidden;
  overflow-x: hidden;
`;

const GlassSection = styled.section`
  width: 100%;
  max-width: 770px;
  background: rgba(255, 255, 255, 0.02);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-radius: 24px;
  padding: 4rem;
  font-family: "Onest", sans-serif;
  position: relative; /* Essencial para a borda animada ficar contida aqui */

  /* 2. O truque Senior: Pseudo-elemento para a borda animada usando MASK */
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 24px; /* Acompanha o shape do form */
    padding: 2px; /* Esta é a grossura da borda animada */

    /* Gradiente gigante que será animado */
    background: linear-gradient(
      60deg,
      rgba(255, 255, 255, 0.03) 10%,
      #fc0f6e 40%,
      #6f00ff 60%,
      rgba(255, 255, 255, 0.03) 90%
    );
    background-size: 300% 300%;
    animation: ${glowingBorder} 8s ease-in-out infinite; /* Lento, elegante e sutil */

    /* CSS Mask: recorta o miolo, deixando o gradiente apenas na área do "padding: 2px" */
    -webkit-mask:
      linear-gradient(#fff 0 0) content-box,
      linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none; /* Evita que a borda bloqueie os cliques no form */
  }

  @media (max-width: 650px) {
    padding: 4rem 2rem;
    max-width: 100%;
  }
`;

const Header = styled.div`
  text-align: left;
  margin-bottom: 3rem;
  display: flex;
  flex-direction: column;
  justify-content: left;
`;

const Title = styled.h1`
  font-size: clamp(2rem, 5vw, 3.2rem); /* Tipografia Fluida mantida */
  font-weight: 800;
  color: #fff;
  line-height: 1.1;
  margin-bottom: 1.2rem;

`;

const Description = styled.p`
  color: #a2a5aa;
  font-size: 1.5rem;
  line-height: 1.6;
  max-width: 75%;
  @media (max-width: 650px) {
    max-width: 100%;
    font-size: 1.15rem;
  }
`;

const FormWrapper = styled.form`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.8rem;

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
  color: #efefef;
  font-size: 1.3rem;
  margin-bottom: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.3px;
`;

const Input = styled.input`
  padding: 1.1rem 1.3rem;
  background: #0c0c2a;
  border: 1px solid rgba(162, 165, 170, 0.44);
  border-radius: 12px;
  color: #a2a5aa;
  font-size: 1.4rem;
  outline: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &:focus {
    border-color: #ed145b;
    background: rgba(255, 255, 255, 0.07);
    box-shadow: 0 0 20px rgba(237, 20, 91, 0.04);
  }

  &::placeholder {
    color: rgba(255, 255, 255, 0.25);
  }
`;

const Select = styled.select`
  padding: 1.1rem 1.3rem;
  background: #0c0c2a;
  border: 1px solid rgba(162, 165, 170, 0.44);
  border-radius: 12px;
  color: #a2a5aa;
  font-size: 1.4rem;
  outline: none;
  cursor: pointer;
  appearance: none;

  option {
    background: #0a0a1a !important;
    color: #fff;
  }
`;

const Actions = styled.div`
  grid-column: 1 / -1;
  margin-top: 1.5rem;
  display: flex;
  justify-content: center;
`;

const SubmitButton = styled.button`
  width: 70%; 
  
  background: linear-gradient(90deg, #fc0f6e 0%, #6f00ff 100%);
  color: #fff;
  border: none;
  padding: 1.4rem;
  border-radius: 12px;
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
