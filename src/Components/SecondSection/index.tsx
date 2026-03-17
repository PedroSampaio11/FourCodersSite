import { SecondContainer, TitleContainer, Title, Subtitle } from "./styles";
import { Buttons } from "../Button/buttons";
import { Cards } from "./cards";

export const SecondSection = () => {
  return (
    <SecondContainer id="services">
      <TitleContainer>
        <Title data-aos="fade-right" data-aos-duration="700">
          Crafting Digital Solutions
        </Title>
        <Subtitle data-aos="fade-left" data-aos-duration="500">
          Na Four Coders, suas ideias ganham forma no ambiente digital. Da visão
          estratégica à materialização de ponta, criamos experiências que
          transformam desafios em oportunidades e impulsionam seu negócio. Nosso
          estúdio desenha e constrói soluções inteligentes e escaláveis que não
          apenas funcionam, mas redefinem a presença da sua marca no futuro.
        </Subtitle>
      </TitleContainer>
      <Cards />
      <Buttons txt="Experimente a Inovação" />
    </SecondContainer>
  );
};
