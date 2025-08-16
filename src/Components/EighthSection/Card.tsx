import {
  CardAvaliationBox,
  CardAvaliationStar,
  CardContainer,
  CardHeader,
  CardText,
  CardUserImage,
  CardUserInfo,
  CardUserName
} from "./styles";
import { CardProps } from "./types";

export const Card: React.FC<CardProps> = ({
  feedback,
  key,
  fix,
  className,
  dataAos,
  dataAosDuration
}) => {
  return (
    <CardContainer
      key={key}
      fix={fix}
      className={className}
      data-aos={dataAos}
      data-aos-duration={dataAosDuration}
    >
      <CardHeader>
        <CardUserInfo>
          <CardUserImage src={feedback.icon} />
          <CardUserName>{feedback.name}</CardUserName>
        </CardUserInfo>
        <CardAvaliationBox>
          {Array.from({ length: feedback.stars }, (_, index) => (
            <CardAvaliationStar
              key={index}
              src="./icons/stars.png"
              alt="Avaliação"
            />
          ))}
        </CardAvaliationBox>
      </CardHeader>
      <CardText>{feedback.description}</CardText>
    </CardContainer>
  );
};
