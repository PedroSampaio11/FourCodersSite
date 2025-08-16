import {
  CarrouselCardContainer,
  CarrouselCardImage,
  CarrouselContainer
} from "./styles";
import "keen-slider/keen-slider.min.css";
import { useKeenSlider } from "keen-slider/react";
import { EMPRESAS } from "../../constants/empresas";
import { useWindowDimensions } from "../../../utils/useWindowDimensions";

const animation = { duration: 18000, easing: (t: number) => t };

export const Carrousel: React.FC = () => {
  const { width } = useWindowDimensions();
  const numberOfCards = EMPRESAS.length;
  const [sliderRef] = useKeenSlider({
    slides: {
      perView: width > 932 ? 11 : 5,
      spacing: 11
    },
    loop: true,
    renderMode: "performance",
    drag: false,
    created(s) {
      s.moveToIdx(numberOfCards - 1, true, animation);
    },
    updated(s) {
      s.moveToIdx(s.track.details.abs + numberOfCards - 1, true, animation);
    },
    animationEnded(s) {
      s.moveToIdx(s.track.details.abs + numberOfCards - 1, true, animation);
    }
  });
  

  return (
    <CarrouselContainer data-aos="fade-left" data-aos-duration="1000">
      <CarrouselCardContainer ref={sliderRef} className="keen-slider">
        {EMPRESAS.map((empresa, index) => {
          return (
            <CarrouselCardImage
              className="keen-slider__slide"
              key={index}
              src={empresa.src}
              alt={empresa.alt}
            />
          );
        })}
      </CarrouselCardContainer>
    </CarrouselContainer>
  );
};
