import { SecondContainer, TitleContainer, Title, Subtitle } from "./styles";
import { Buttons } from "../Button/buttons";
import { Cards } from "./cards"; // Presumo que este componente já esteja estilizado

export const SecondSection = () => {
  return (
    <SecondContainer id="services">
      <TitleContainer>
        <Title data-aos="fade-right" data-aos-duration="700">
          Serviços<span className="pink-dot">.</span>
        </Title>
        <Subtitle data-aos="fade-left" data-aos-duration="500">
          <strong>Discovery, validação e escala.</strong> Com nossa visão estratégica,
          desenvolvemos seu produto digital transformando desafios em
          <strong> oportunidades de venda</strong>. Criamos soluções inteligentes e escaláveis que
          não apenas funcionam, mas garantem <strong>documentação técnica</strong> para redefinir
          o futuro do seu negócio.
        </Subtitle>
      </TitleContainer>

      {/* Grid de Serviços */}
      <Cards />

      <Buttons txt="Experimente a Inovação" />
    </SecondContainer>
  );
};