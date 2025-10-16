import { SecondContainer, TitleContainer, Title, Subtitle } from "./styles";
import { Buttons } from "../Button/buttons";
import { Cards } from "./cards";
import { useGlobalTranslation } from "../../hooks/useGlobalTranslation";

export const SecondSection = () => {
  const { t } = useGlobalTranslation();

  return (
    <SecondContainer id="services">
      <TitleContainer>
        <Title data-aos="fade-right" data-aos-duration="700">
          {String(t("services.title"))}
        </Title>
        <Subtitle data-aos="fade-left" data-aos-duration="500">
          {String(t("services.subtitle"))}
        </Subtitle>
      </TitleContainer>
      <Cards />
      <Buttons txt={String(t("services.button"))} />
    </SecondContainer>
  );
};
