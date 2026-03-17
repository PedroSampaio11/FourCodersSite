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

export const FirtsSection = () => {
  const typewriterWords = [
    "Com Descoberta.",
    "Com Estratégia.",
    "Com Validação.",
    "Com Resultado.",
  ];

  return (
    <FirstWrapper>
      <FirstContainer>
        <FirstInfo>
          <FirstTitle data-aos="fade-right" data-aos-duration="700">
            <div className="static-text">Da visão à inovação</div>
            <div className="dynamic-text">
              <span className="highlight">
                <Typewriter
                  words={typewriterWords}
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
            Gerando o futuro das suas ideias em soluções digitais que inspiram,
            inovam e lideram o mercado, do Discovery Estratégico à Evolução
            Contínua.
          </FirstSub>

          <FirstButtonContainer>
            <Buttons txt="Inove conosco" />
          </FirstButtonContainer>
        </FirstInfo>

        <EmpresasContainer>
          <CarrouselText>
            Nossas soluções são moldadas por estratégia e tecnologias de escala
            global, entregando inovação de impacto e criatividade.
          </CarrouselText>
          <Carrousel />
        </EmpresasContainer>
      </FirstContainer>
    </FirstWrapper>
  );
};
