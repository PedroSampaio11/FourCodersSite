import { useKeenSlider } from "keen-slider/react";
import { FEEDBACKS, FEEDBACKS_FIX } from "../../constants/feedbacks";
import { useNavigate } from "react-router-dom";
import { Card } from "./Card";
import {
  EighthSectionContainer,
  FeedbackFixContainer,
  FeedbacksCarrouselContainer,
  SubTitle,
  Title,
  TitleBox,
  TitleContainer,
  Button,
} from "./styles";
import { useWindowDimensions } from "../../../utils/useWindowDimensions";
const animation = { duration: 25000, easing: (t: number) => t };

type FixCardsAnimationType = {
  data: string;
  duration: string;
};

const fixCardsAnimation: Record<number, FixCardsAnimationType> = {
  0: {
    data: "fade-left",
    duration: "700",
  },
  1: {
    data: "fade-down",
    duration: "1000",
  },
  2: {
    data: "fade-right",
    duration: "700",
  },
};

export const EighthSection = () => {
  const { width } = useWindowDimensions();
  const navigate = useNavigate();
  const numberOfCards = FEEDBACKS.length;
  const [sliderRef] = useKeenSlider({
    slides: {
      perView: width > 1024 ? 3 : 1,
      spacing: 25,
    },
    loop: true,
    renderMode: "performance",
    mode: "free",
    drag: true,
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
    <EighthSectionContainer
    id="cases"
    >
      <TitleContainer>
        <TitleBox>
          <Title data-aos="fade-right" data-aos-duration="600">
            Our Clients: Success Stories.
          </Title>
          <SubTitle data-aos="fade-right" data-aos-duration="700">
            Na FourCoders, cada parceria é uma história de sucesso. Veja o que
            clientes reais dizem sobre as soluções digitais inovadoras que
            criamos para impulsionar seus negócios, gerando impacto e
            performance que se destacam no mercado.
          </SubTitle>
        </TitleBox>
      </TitleContainer>
      <FeedbackFixContainer>
        {FEEDBACKS_FIX.map((feedback, index) => (
          <Card
            feedback={feedback}
            key={index}
            fix={true}
            dataAos={fixCardsAnimation[index].data}
            dataAosDuration={fixCardsAnimation[index].duration}
          />
        ))}
      </FeedbackFixContainer>
      <FeedbacksCarrouselContainer ref={sliderRef} className="keen-slider">
        {FEEDBACKS.map((feedback, index) => (
          <Card
            feedback={feedback}
            key={index}
            fix={false}
            className="keen-slider__slide"
          />
        ))}
        {width < 1024 ? (
          FEEDBACKS_FIX.map((feedback, index) => (
            <Card
              feedback={feedback}
              key={index}
              fix={false}
              className="keen-slider__slide"
            />
          ))
        ) : (
          <></>
        )}
      </FeedbacksCarrouselContainer>
      <Button onClick={() => navigate("/redirect")}>
        {" "}
        Construa seu sucesso.{" "}
      </Button>
    </EighthSectionContainer>
  );
};
