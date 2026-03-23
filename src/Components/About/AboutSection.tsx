import { Right, Container, Infos, Title, SubTitle, Video } from "./styles";

export const AboutSection = () => {
  return (
    <Container id="about">
      <Infos>
        {/* AQUI ESTÁ O PADRÃO PARA TODAS AS SEÇÕES */}
        <Title>Quem Somos<span className="pink-dot">.</span></Title>
        <SubTitle>
          Somos um Studio focado em desenvolvimento e design, entregamos desde <strong>websites</strong> a <strong>desenvolvimentos sob medida</strong>. Com um time de <strong>especialistas</strong> e metodologia própria de Discovery e Documentação, garantimos a clareza técnica de cada etapa preparado para evoluir com <strong>segurança e performance</strong>.
        </SubTitle>
      </Infos>
      
      <Right>
        <Video autoPlay muted loop playsInline>
          <source src="./video/hero.mp4" type="video/mp4" />
          Seu navegador não suporta vídeos.
        </Video>
      </Right>
    </Container>
  );
};