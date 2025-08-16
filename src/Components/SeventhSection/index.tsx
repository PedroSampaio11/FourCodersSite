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
  Title
} from "./styles";
import { DUVIDAS } from "../../constants/duvidas";

export const SeventhSection: React.FC = () => {
  const [active, setActive] = useState<number>();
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
          <LinkText onClick={() => window.open("https://wa.link/tgulps")}>WhatsApp</LinkText>
          <LinkIcon src="/icons/arrow-right-share.svg" />
        </Link>
      </SeventhSectionLeft>
      <SeventhSectionRight>
        {DUVIDAS.map(({ title, content }, index) => (
          <AccordionCard
            key={index}
            onClick={() =>
              active === index ? setActive(undefined) : setActive(index)
            }
            data-aos="fade-left"
            data-aos-duration={index + 3 + "00"}
          >
            <AccordionCardPreviewContainer>
              <AccordionCardTitle>{title}</AccordionCardTitle>
              <AccordionCardIcon
                src="./icons/simple-arrow-bottom.svg"
                active={index === active}
              />
            </AccordionCardPreviewContainer>
            <AccordionCardContent active={active === index}>
              {content}
            </AccordionCardContent>
          </AccordionCard>
        ))}
      </SeventhSectionRight>
    </SeventhSectionContainer>
  );
};
