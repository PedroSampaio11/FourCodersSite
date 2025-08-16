import {
  FifthSectionContainer,
  FifthSubTitle,
  FifthTitle,
  FifthTitleContainer,
  FormContainer,
  SelectField,
  Options,
  SelectContainer,
  Form,
  FormButton,
  SelectFieldSecond,
} from "./styles";
import { InputField } from "./input";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";

export const FifthSection = () => {
  const serviceId = import.meta.env.VITE_SERVICE_ID;
  const templateId = import.meta.env.VITE_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    console.log(serviceId);
    event.preventDefault();
    emailjs
      .sendForm(serviceId, templateId, event.currentTarget, {
        publicKey: publicKey,
      })
      .then(
        () => {
          toast.success("Mensagem enviada com sucesso!");
        },
        (error) => {
          console.log(error);
          toast.error("Ocorreu um erro ao enviar a mensagem.");
        }
      );
    event.currentTarget.reset();
  };


  return (
    <FifthSectionContainer id="form">
      <FifthTitleContainer>
        <FifthTitle data-aos="fade-right" data-aos-duration="600">
          Compartilhe sua ideia com a gente
        </FifthTitle>
        <FifthSubTitle data-aos="fade-left" data-aos-duration="600">
          Preencha o formulário abaixo e vamos transformar sua visão em uma
          solução digital incrível. Estamos prontos para ouvir, planejar e criar
          algo único ao seu lado.
        </FifthSubTitle>
      </FifthTitleContainer>
      <Form>
        <FormContainer onSubmit={handleSubmit}>
          <InputField type="text" placeholder="Digite seu nome" id="nome" name="nome" required/>
          <InputField type="email" placeholder="Digite seu email" id="email" name="email" required />
          <InputField type="text" placeholder="Nome da empresa (Opcional)" id="empresa" name="empresa" />

          <SelectContainer>
            <SelectField id="servico" name="servico" required>
              <Options value="">Qual serviço você precisa?</Options>
              <Options value="site">Desenvolvimento de Site</Options>
              <Options value="landing_page">Landing Page</Options>
              <Options value="software">Software Personalizado</Options>
              <Options value="consultoria">Consultoria Tech</Options>
              <Options value="suporte">Suporte e Manutenção</Options>
              <Options value="chatbot">Chatbot</Options>
              <Options value="agente_ia">Agentes</Options>
              <Options value="prototipagem">Prototipagem</Options>
              <Options value="crm">CRM</Options>
              <Options value="agregador_links">Agregador </Options>
              <Options value="idv">Identidade Visual</Options>
            </SelectField>
            <SelectFieldSecond id="tamanho_empresa" name="tamanho_empresa">
              <Options value="">Selecione seu segmento</Options>
              <Options value="tecnologia">Tecnologia</Options>
              <Options value="varejo">Varejo</Options>
              <Options value="saude">Saúde</Options>
              <Options value="educacao">Educação</Options>
              <Options value="consultoria">Consultoria</Options>
              <Options value="ecommerce">E-commerce</Options>
              <Options value="financas">Finanças</Options>
              <Options value="marketing">Marketing e Publicidade</Options>
              <Options value="industria">Indústria</Options>
              <Options value="agencia">Agência</Options>
              <Options value="startups">Startups</Options>
              <Options value="freelancer">Freelancer</Options>
              <Options value="outro">Outro</Options>
            </SelectFieldSecond>
          </SelectContainer>
          <FormButton>ENVIAR</FormButton>
        </FormContainer>
      </Form>
    </FifthSectionContainer>
  );
};
