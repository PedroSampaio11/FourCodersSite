import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import styled from "styled-components";
export const Cards = () => {
  const animation = { duration: 40000, easing: (t: number) => t };

  const cards = [
    {
      title: "SAAS",
      subtitle: "Software as a Service",
      subtitle2: "Fast • Scalable • Cloud • Secure",
      image: "./icons/idea.svg",
      bgColor: "#FFF9F6",
      textColor: "#000022",
      subTextColor: "#444456",
      bottomText:
        "SaaS que impulsiona seu futuro. Desenvolvemos plataformas sob medida, otimizadas para a nuvem, seguras e eficientes. Transforme sua operação digital com soluções criativas e escaláveis.",
    },
    {
      title: "APP's",
      subtitle: "Web & Mobile Applications",
      subtitle2: "Modern • Responsive • UI/UX • Agile",
      image: "./icons/smart.svg",
      bgColor: "#ED145B",
      textColor: "#FFF9F6",
      subTextColor: "rgba(255, 249, 246, 0.85)",
      bottomText:
        "Criamos aplicativos web e mobile que encantam e performam. Interfaces intuitivas e responsivas, desenvolvidas com agilidade para engajar seu público e impulsionar sua marca.",
    },
    {
      title: "Softwares",
      subtitle: "Custom Internal Systems",
      subtitle2: "Reliable • Tailored • Fast • Stable",
      image: "./icons/software.svg",
      bgColor: "#1C1C40",
      textColor: "#FFF9F6",
      subTextColor: "rgba(255, 255, 255, 0.75)",
      bottomText:
        "Construímos sistemas internos sob medida para otimizar seus processos. Soluções confiáveis, rápidas e estáveis, projetadas para aprimorar a eficiência e a gestão do seu negócio.",
    },
    {
      title: "Discovery",
      subtitle: "Strategic Idea Validation",
      subtitle2: "Precision • Data • Purpose • Innovation",
      image: "./icons/brain.svg",
      bgColor: " #8c52ff",
      textColor: "#FFF9F6",
      subTextColor: "rgba(255, 255, 255, 0.8)",
      bottomText:
        "Before you build, discover. Our Discovery process transforms your ideas into successful products based on data and validation. Avoid rework and invest with precision, ensuring your innovation doesn't just happen, but succeeds.",
    },
    {
      title: "AI",
      subtitle: "Intelligent Automations & Chatbots",
      subtitle2: "Smart • Fast • Accurate • Evolving",
      image: "./icons/ai.svg",
      bgColor: " #c548aa",
      textColor: "#FFF9F6",
      subTextColor: "rgba(255, 255, 255, 0.82)",
      bottomText:
        "Integramos inteligência artificial para automações e chatbots inteligentes. Soluções rápidas e precisas que aprendem e evoluem, otimizando interações e processos.",
    },
    {
      title: "Automations",
      subtitle: "Workflows, APIs & Integrations",
      subtitle2: "Efficient • Integrated • Fast • Seamless",
      image: "./icons/aut.svg",
      bgColor: "#8647C6",
      textColor: "#FFF9F6",
      subTextColor: "rgba(255, 255, 255, 0.82)",
      bottomText:
        "Criamos automações eficientes, workflows otimizados e integrações via API. Conectamos seus sistemas para um fluxo de trabalho rápido e contínuo, sem atritos.",
    },
    {
      title: "Digital Products",
      subtitle: "End-to-End Solutions & Consulting",
      subtitle2: "Strategy • Innovation • Delivery",
      image: "./icons/paint.svg",
      bgColor: "linear-gradient(135deg, #3a066f, #7d21c2)",
      textColor: "#FFF9F6",
      subTextColor: "rgba(255, 255, 255, 0.82)",
      bottomText:
        "Desenvolvemos e oferecemos consultoria em soluções digitais com as tecnologias que impulsionam gigantes do mercado, entregando performance e inovação de verdade. Sua estratégia digital com a força que define o futuro.",
    },
  ];

  const numberOfCards = cards.length;

  const [sliderRef] = useKeenSlider<HTMLDivElement>({
    loop: true,
    renderMode: "performance",
    drag: true,
    mode: "free",
    slides: {
      perView: 1.2,
      spacing: 16,
    },
    breakpoints: {
      "(max-width: 640px)": {
        slides: {
          perView: 1,
          spacing: 21,
        },
      },
      "(min-width: 1024px)": {
        slides: {
          perView: 2,
          spacing: 22,
        },
      },
    },
    created(s) {
      s.moveToIdx(numberOfCards - 1, true, animation);
    },
    updated(s) {
      s.moveToIdx(s.track.details.abs + numberOfCards - 1, true, animation);
    },
    animationEnded(s) {
      s.moveToIdx(s.track.details.abs + numberOfCards - 1, true, animation);
    },
  });

  return (
    <>
      <CardsContainer ref={sliderRef} className="keen-slider">
        {cards.map((card, index) => (
          <div className="keen-slider__slide" key={index}>
            <CardStyled
              bgColor={card.bgColor}
              textColor={card.textColor}
              subTextColor={card.subTextColor}
            >
              <Top>
                <TopLeft>
                  <Text color={card.textColor}>{card.title}</Text>
                  <SubText color={card.subTextColor}>{card.subtitle}</SubText>
                  <SubText2 color={card.textColor}>{card.subtitle2}</SubText2>
                </TopLeft>
                <TopRight>
                  <ImageRight src={card.image} />
                </TopRight>
              </Top>
              <Bottom>
                <BottomText color={card.textColor}>
                  {card.bottomText}
                </BottomText>
              </Bottom>
            </CardStyled>
          </div>
        ))}
      </CardsContainer>
    </>
  );
};
// Styled Components
const CardsContainer = styled.div`
  width: 100%;
  max-width: 1200px;
  margin-bottom: 4rem;
  padding: 1rem 0;
  overflow: visible;

  @media (max-width: 777px) {
    width: 100%;
    max-width: 100%;
    margin-bottom: 1rem;
  }
`;

const CardStyled = styled.div<{
  bgColor: string;
  textColor: string;
  subTextColor: string;
}>`
overflow: hidden;
  margin-top: 8px;
  height: 90vh;
  border-radius: 22px;
  box-shadow: 0 0 4px 2px #000;
  width: 100%;
  padding: 2rem 1rem;
  background: ${({ bgColor }) => bgColor};
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
  cursor: grab;

  @media (max-width: 777px) {
    padding: 1rem 0.4rem;
    height: 60vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
`;

const Top = styled.div`
  height: 75%;
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  @media (max-width: 777px) {
    height: 60%;
  }
`;

const TopLeft = styled.div`
  width: 40%;
  height: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Text = styled.h2<{ color: string }>`
  font-size: 4.2rem;
  font-weight: bolder;
  padding: 0;
  color: ${({ color }) => color};
  @media (max-width: 777px) {
    font-size: 3rem;
  }
`;

const SubText = styled.p<{ color: string }>`
  font-size: 1.55rem;
  font-weight: 500;
  color: ${({ color }) => color};
  @media (max-width: 777px) {
    font-size: 1.44rem;
  }
`;
const SubText2 = styled.p<{ color: string }>`
  font-size: 1.55rem;
  font-weight: 500;
  color: ${({ color }) => color};
  border: 2px dashed;
  margin-top: 4rem;
  border-radius: 22px;
  padding: 2rem 1.5rem;
  width: 100%;
  @media (max-width: 777px) {
    padding: 1rem;
    font-size: 1.4rem;
  }
`;

const TopRight = styled.div`
  display: flex;
  justify-content: center;
  width: 55%;
`;

const ImageRight = styled.img`
  height: 77%;
  width: auto;
  pointer-events: none;
  @media (max-width: 777px) {
    height: 44%;
  }
`;

const Bottom = styled.div`
  height: 25%;
  @media (max-width: 777px) {
    height: 40%;
  }
`;

const BottomText = styled.p<{ color: string }>`
  padding: 1rem 2rem;
  font-size: 1.8rem;
  font-weight: 500;
  color: ${({ color }) => color};
  @media (max-width: 777px) {
    padding: 1rem;
  }
`;
