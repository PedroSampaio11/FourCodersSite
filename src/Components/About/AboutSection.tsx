import { Right, Container, Infos, Title, SubTitle, Video } from "./styles";

export const AboutSection = () => {
  return (
    <Container id="about">
      <Infos>
        <Title>Where creativity meets technology to build the future.</Title>
        <SubTitle>
          Não somos apenas desenvolvedores; somos o Studio Criativo de
          Tecnologia que transforma ideias em soluções digitais que inspiram,
          inovam e lideram o mercado. Nossa essência é a arte de moldar o
          amanhã, onde cada linha de código e cada pixel de design são
          orquestrados para dar vida à sua visão. Da concepção estratégica de
          cada projeto à construção impecável e à evolução contínua, construímos
          o futuro digital com inteligência e paixão, assegurando que sua
          inovação não apenas nasça, mas mas atinja seu potencial máximo.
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
