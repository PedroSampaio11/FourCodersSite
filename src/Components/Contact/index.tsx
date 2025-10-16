import styled from "styled-components";
import toast, { Toaster } from "react-hot-toast";
import { useGlobalTranslation } from "../../hooks/useGlobalTranslation";

export const Contact = () => {
  const { t } = useGlobalTranslation();
  const FORMSPREE_FORM_URL = "https://formspree.io/f/xrbkvzlj";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // MUITO IMPORTANTE: Previne o redirecionamento padrão do formulário

    // Coleta o valor do campo de e-mail
    const emailInput = (e.target as HTMLFormElement).elements.namedItem(
      "email"
    ) as HTMLInputElement;
    const email = emailInput.value;

    try {
      const response = await fetch(FORMSPREE_FORM_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json", // Importante para o Formspree com AJAX
          Accept: "application/json", // Indica que esperamos uma resposta JSON
        },
        body: JSON.stringify({ email: email }), // Envia o e-mail como JSON
      });

      if (response.ok) {
        toast.success(
          "E-mail enviado com sucesso! Em breve entraremos em contato."
        ); // Toast de sucesso
        emailInput.value = ""; // Limpa o campo de e-mail
      } else {
        // Tenta ler a resposta de erro do Formspree, se disponível
        const data = await response.json();
        const errorMessage = data.errors
          ? data.errors.map((err: any) => err.message).join(", ")
          : "Erro desconhecido.";
        toast.error(
          `Ocorreu um erro ao enviar o e-mail: ${errorMessage}. Por favor, tente novamente.`
        ); // Toast de erro
        console.error("Erro no envio do Formspree:", data);
      }
    } catch (error) {
      toast.error(
        "Houve um problema de conexão. Por favor, verifique sua internet e tente novamente."
      ); // Toast para erros de rede
      console.error("Erro na requisição:", error);
    }
  };

  return (
    <Container id="contact">
      <Title>{String(t("contact.title"))}</Title>
      {/* O onSubmit agora chama nossa função handleSubmit */}
      <Form onSubmit={handleSubmit}>
        <Row>
          {/* O atributo 'name="email"' ainda é crucial para o Formspree */}
          <EmailInput
            type="email"
            name="email"
            placeholder={String(t("contact.placeholder"))}
            required
          />
          <SubmitButton type="submit">
            {String(t("contact.button"))}
          </SubmitButton>
        </Row>
        <ConsentText>{String(t("contact.consent"))}</ConsentText>
      </Form>
      <Toaster />{" "}
      {/* Adicione o Toaster em algum lugar do seu componente root ou onde o toast deve aparecer */}
    </Container>
  );
};

// ---
// Estilos (Mantidos exatamente como no último ajuste, com as sintaxes corrigidas)

const Container = styled.section`
  margin: 0;
  padding: 7rem 1rem;
  text-align: center;
  margin-bottom: 4rem;
  background-color: #0d0d2b;
  background: linear-gradient(to bottom, #0d0d2b, transparent);
  color: #fff9f6;
  position: relative;
  overflow: hidden;
  font-family: "Onest", sans-serif;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 90%;
    height: 2px;
    background: linear-gradient(
      to right,
      transparent,
      #fc0f6e 10%,
      #6f00ff 90%,
      transparent
    );
    background-size: 100% 100%;
    background-repeat: no-repeat;
    background-position: center;
    box-shadow: 0 0 8px rgba(252, 15, 110, 0.5);
  }
`;

const Title = styled.h2`
  font-size: 2.2rem;
  margin-bottom: 2rem;
  color: #fff;
  font-weight: 600;
  line-height: 1.3;

  @media (max-width: 768px) {
    font-size: 1.8rem;
  }
`;

const Form = styled.form`
  max-width: 600px;
  margin: 0 auto;
  padding: 0;
  background-color: transparent;
  border-radius: 0;
  box-shadow: none;
`;

const Row = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  flex-wrap: nowrap;
  margin-bottom: 1rem;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;

const EmailInput = styled.input`
  padding: 1rem 1.2rem;
  border: 1px solid #a2a5aa;
  border-radius: 6px;
  font-size: 1.22rem;
  width: 100%;
  max-width: 400px;
  flex-grow: 1;
  flex-shrink: 1;
  background-color: #0c0c2a;
  color: #fff9f6;
  outline: none;
  transition:
    border-color 0.3s ease,
    box-shadow 0.3s ease;
  font-family: "Onest", sans-serif;

  &::placeholder {
    color: #a2a5aa;
  }

  &:focus {
    border-color: #ed145b;
    box-shadow: 0 0 0 2px rgba(237, 20, 92, 0.125);
  }
  @media (max-width: 500px) {
    padding: 0.8rem 1rem;
    font-size: 1.11rem;
  }
`;

const SubmitButton = styled.button`
  background: linear-gradient(90deg, #fc0f6e 0%, #6f00ff 100%);
  color: #fff;
  border: none;
  padding: 1rem 2rem;
  border-radius: 6px;
  font-size: 1.22rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
  min-width: 120px;
  flex-shrink: 0;
  font-family: "Onest", sans-serif;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.4);
  }

  &:active {
    transform: translateY(0);
    box-shadow: none;
  }
  @media (max-width: 500px) {
    padding: 0.8rem 1.2rem;
    font-size: 1.11rem;
    min-width: unset;
  }
`;

const ConsentText = styled.p`
  font-size: 1rem;
  color: #999;
  max-width: 400px;
  margin: 1rem auto 0;
  line-height: 1.4;
`;
