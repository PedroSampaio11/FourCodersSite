import { Typewriter } from "react-simple-typewriter";
import { Carrousel } from "./Carrousel";
import {
  CarrouselText,
  // CarrouselTextStrong,
  EmpresasContainer,
  FirstButtonContainer,
  FirstContainer,
  FirstInfo,
  FirstSub,
  FirstTitle,
  FirstWrapper,
} from "./styles";
import { Buttons } from "../Button/buttons";
import { useGlobalTranslation } from "../../hooks/useGlobalTranslation";

export const FirtsSection = () => {
  const { t } = useGlobalTranslation();

  const typewriterWords = {
    pt: [
      "Com Descoberta.",
      "Com Estratégia.",
      "Com Validação.",
      "Com Resultado.",
    ],
    en: [
      "With Discovery.",
      "With Strategy.",
      "With Validation.",
      "With Results.",
    ],
    es: [
      "Con Descubrimiento.",
      "Con Estrategia.",
      "Con Validación.",
      "Con Resultados.",
    ],
  };

  const currentWords =
    typewriterWords[
      String(t("common.language")).toLowerCase() as keyof typeof typewriterWords
    ] || typewriterWords.pt;

  return (
    <FirstWrapper>
      <FirstContainer>
        <FirstInfo>
          <FirstTitle data-aos="fade-right" data-aos-duration="700">
            <div className="static-text">{String(t("hero.title1"))}</div>
            <div className="dynamic-text">
              <span className="highlight">
                <Typewriter
                  words={currentWords}
                  loop={0}
                  cursor
                  cursorStyle="|"
                  typeSpeed={111}
                  deleteSpeed={77}
                  delaySpeed={2222}
                />
              </span>
            </div>
          </FirstTitle>

          <FirstSub data-aos="fade-up-right" data-aos-duration="800">
            {String(t("hero.subtitle"))}
          </FirstSub>

          <FirstButtonContainer>
            <Buttons txt={String(t("hero.button"))} />
          </FirstButtonContainer>
        </FirstInfo>

        <EmpresasContainer>
          <CarrouselText>{String(t("hero.carrousel"))}</CarrouselText>
          <Carrousel />
        </EmpresasContainer>
      </FirstContainer>
    </FirstWrapper>
  );
};
