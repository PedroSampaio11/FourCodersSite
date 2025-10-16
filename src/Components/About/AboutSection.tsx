import { Right, Container, Infos, Title, SubTitle, Video } from "./styles";
import { useGlobalTranslation } from "../../hooks/useGlobalTranslation";

export const AboutSection = () => {
  const { t } = useGlobalTranslation();

  return (
    <Container id="about">
      <Infos>
        <Title>{String(t("about.title"))}</Title>
        <SubTitle>{String(t("about.subtitle"))}</SubTitle>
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
