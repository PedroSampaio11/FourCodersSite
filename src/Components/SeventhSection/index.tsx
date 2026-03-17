import { useState } from "react";
import {
  AccordionCard,
  AccordionCardContent,
  AccordionCardIcon,
  AccordionCardPreviewContainer,
  AccordionCardTitle,
  Description,
  InfosContainer,
  Link,
  LinkIcon,
  LinkText,
  PreTitle,
  SeventhSectionContainer,
  SeventhSectionLeft,
  SeventhSectionRight,
  Title,
} from "./styles";

export const SeventhSection: React.FC = () => {
  const [active, setActive] = useState<number>();

  const questions = [
    {
      title: "What types of projects do you develop?",
      content:
        "Desenvolvemos soluções digitais completas e personalizadas, que vão desde aplicativos mobile e plataformas web de alta performance até sistemas complexos, automações e consultoria estratégica. Nosso foco é em design, inovação e resultados que impulsionam seu negócio.",
    },
    {
      title: "Do you only serve technology companies?",
      content:
        "Não! Nosso slogan 'Not only for coders' reflete exatamente isso. Atendemos empresas de diversos segmentos que buscam se destacar com soluções digitais eficientes, criativas e bem-estruturadas, independentemente da área de atuação.",
    },
    {
      title: "How long does a project take to be delivered?",
      content:
        "O prazo de desenvolvimento varia conforme a complexidade e o escopo do projeto. Um site institucional pode levar algumas semanas, enquanto um aplicativo ou software personalizado exige mais tempo. Trabalhamos com metodologias ágeis para garantir entregas eficientes e transparentes.",
    },
    {
      title: "What is FourCoders' differential?",
      content:
        "Somos um Studio Criativo de Tecnologia. Isso significa que unimos engenharia de ponta, design imersivo e estratégia inteligente para criar soluções digitais com identidade, propósito e alto impacto, feitas sob medida para posicionar sua marca no futuro.",
    },
    {
      title: "What technologies do you use?",
      content:
        "Trabalhamos com as tecnologias mais modernas e robustas do mercado, como React Native, Next.js, Node.js, Python, entre outras. A escolha da stack é sempre estratégica para garantir a performance, escalabilidade e segurança ideais para o seu projeto.",
    },
    {
      title: "What is the Discovery process?",
      content:
        "O Discovery é essencial para qualquer projeto que busca inovação e resultados concretos. É recomendado para quem tem uma ideia de produto, mas precisa de validação de mercado, clareza sobre o escopo e segurança para investir. Ele garante que sua solução digital será construída com propósito e direcionamento.",
    },
    {
      title: "Do you work with an MVP (Minimum Viable Product)?",
      content:
        "Sim. O conceito de MVP está no centro da nossa metodologia ágil. Após a fase de Discovery, definimos as funcionalidades essenciais para construir a primeira versão do seu produto, garantindo um lançamento rápido e eficiente. Isso permite validar a ideia com usuários reais e evoluir a solução de forma inteligente e gradual.",
    },
  ];

  return (
    <SeventhSectionContainer id="duvidas">
      <div className="blur-bg" />
      <SeventhSectionLeft>
        <PreTitle data-aos="fade-right" data-aos-duration="400">
          FAQ
        </PreTitle>
        <InfosContainer>
          <Title data-aos="fade-right" data-aos-duration="500">
            Dúvidas? aqui vão algumas das mais frequentes
          </Title>
          <Description data-aos="fade-right" data-aos-duration="600">
            Não achou uma resposta para sua pergunta? Entre em contato
            diretamente através de nosso WhatsApp, telefone ou e-mail.
          </Description>
        </InfosContainer>
        <Link data-aos="fade-right" data-aos-duration="700">
          <LinkText onClick={() => window.open("https://wa.link/tgulps")}>
            WhatsApp
          </LinkText>
          <LinkIcon src="/icons/arrow-right-share.svg" />
        </Link>
      </SeventhSectionLeft>
      <SeventhSectionRight>
        {questions.map((question, index) => (
          <AccordionCard
            key={index}
            onClick={() =>
              active === index ? setActive(undefined) : setActive(index)
            }
            data-aos="fade-left"
            data-aos-duration={index + 3 + "00"}
          >
            <AccordionCardPreviewContainer>
              <AccordionCardTitle>{question.title}</AccordionCardTitle>
              <AccordionCardIcon
                src="./icons/simple-arrow-bottom.svg"
                active={index === active}
              />
            </AccordionCardPreviewContainer>
            <AccordionCardContent active={active === index}>
              {question.content}
            </AccordionCardContent>
          </AccordionCard>
        ))}
      </SeventhSectionRight>
    </SeventhSectionContainer>
  );
};
