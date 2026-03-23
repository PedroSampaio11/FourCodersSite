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
      title: "O que diferencia a FourCoders de uma agência de UX ou fábrica de software comum?",
      content:
        "A maioria das agências foca apenas no visual (UX/UI) ou apenas no código. Como um Studio, entregamos uma Engenharia de Alta Performance integrada à estratégia de negócio. Unimos design de conversão a um código limpo (React/Node) e auditável, garantindo que o software seja um patrimônio real da sua empresa, e não apenas um sistema funcional.",
    },
    {
      title: "Vocês trabalham com empresas em estágio inicial ou Startups?",
      content:
        "Sim. Oferecemos o modelo de CTO as a Service, que permite que startups acessem liderança técnica sênior para definir roadmaps rentáveis sem o custo de uma contratação fixa de alto nível. Além disso, nosso processo de Discovery é ideal para validar ideias rapidamente, reduzindo desperdícios e encurtando o caminho para o sucesso.",
    },
    {
      title: "A FourCoders pode nos ajudar a redesenhar e modernizar um software legado?",
      content:
        "Com certeza. Somos especialistas em Modernização de Sistemas, transformando arquiteturas antigas em soluções modernas em nuvem (AWS/GCP). Nosso foco é eliminar débitos técnicos e garantir que seu software seja escalável, seguro e esteja em total conformidade com a LGPD.",
    },
    {
      title: "Qual processo devo esperar ao contratar o Studio para um projeto ponta a ponta?",
      content:
        "Você passará pelo nosso Ecossistema 360°. Isso inclui o Discovery Estratégico (para mitigar riscos), Arquitetura de Experiência (Design Premium) e Digital Crafting (Engenharia end-to-end). Tudo é gerido por Sprints quinzenais, garantindo transparência, documentação técnica rigorosa e entregas constantes de valor.",
    },
    {
      title: "Como vocês garantem que o sistema suporte um alto volume de usuários?",
      content:
        "Utilizamos uma stack tecnológica de vanguarda, com Node.js para escalabilidade em tempo real e infraestrutura elástica em nuvem. Nossa engenharia de ponta é desenhada para suportar alto volume de transações com baixa latência global, assegurando que sua plataforma cresça sem gargalos técnicos.",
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