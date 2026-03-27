import { Typewriter } from "react-simple-typewriter";
import { Buttons } from "../Button/buttons";
import { Buttons2 } from "../Button/buttons2";
import DarkVeil from "./DarkVeil"; 
import { Carrousel } from "./Carrousel";
import {
  FirstButtonContainer,
  FirstContainer,
  FirstInfo,
  FirstTitle,
  FirstWrapper,
  DarkVeilContainer, CarrouselSection,
  CarrouselText
} from "./styles";
export const FirtsSection = () => {
  const typewriterWords = [
    "a Alta Performance",
    "a Escalabilidade",
    "o Resultado",
  ];

  return (
    <FirstWrapper>
      {/* CAMADA DO FUNDO */}
      <DarkVeilContainer>
        <DarkVeil 
          hueShift={-4} 
          noiseIntensity={0} 
          scanlineIntensity={0} 
          speed={0.7} 
          scanlineFrequency={0} 
          warpAmount={1} 
        />
      </DarkVeilContainer>

      {/* CAMADA DA FRENTE */}
      <FirstContainer>
        <FirstInfo>
          <FirstTitle data-aos="fade-right" data-aos-duration="700">
            <div className="pre-title">Projete</div>
            <div className="dynamic-text">
              <span className="highlight">
                <Typewriter
                  words={typewriterWords}
                  loop={0}
                  cursor
                  cursorStyle={<span className="pink-cursor">|</span>}
                  typeSpeed={90}
                  deleteSpeed={50}
                  delaySpeed={2000}
                />
              </span>
            </div>
            <div className="sub-title">que seu negócio merece.</div>
          </FirstTitle>

          <FirstButtonContainer>
            <Buttons txt="Explorar Mais" />
            <Buttons2 txt="Entre em contato" />
          </FirstButtonContainer>
        </FirstInfo>

        {/* ESTRUTURA DO CARROSSEL COM TEXTO LATERAL */}
        <CarrouselSection>
          <div className="carrousel-text">
            <CarrouselText>
  Além de uma software house, somos um studio de design criativo. Unimos Discovery tecnológico, UX de alta conversão e arquitetura de software sob medida para construir produtos estratégicos e escaláveis.
            </CarrouselText>
          
          </div>
          <div className="carrousel-track">
            <Carrousel />
          </div>
        </CarrouselSection>

      </FirstContainer>
    </FirstWrapper>
  );
};