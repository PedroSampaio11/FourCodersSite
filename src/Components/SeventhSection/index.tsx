import { useState } from "react";
import {
  AccordionCard,
  AccordionCardContent,
  AccordionCardIcon,
  AccordionCardPreviewContainer,
  AccordionCardTitle,
  Description,
  InfosContainer,
  Link,
  LinkIcon,
  LinkText,
  PreTitle,
  SeventhSectionContainer,
  SeventhSectionLeft,
  SeventhSectionRight,
  Title,
} from "./styles";
import { useGlobalTranslation } from "../../hooks/useGlobalTranslation";

export const SeventhSection: React.FC = () => {
  const { t } = useGlobalTranslation();
  const [active, setActive] = useState<number>();

  const questions = [
    { key: "q1" },
    { key: "q2" },
    { key: "q3" },
    { key: "q4" },
    { key: "q5" },
    { key: "q6" },
    { key: "q7" },
  ];

  return (
    <SeventhSectionContainer id="duvidas">
      <div className="blur-bg" />
      <SeventhSectionLeft>
        <PreTitle data-aos="fade-right" data-aos-duration="400">
          FAQ
        </PreTitle>
        <InfosContainer>
          <Title data-aos="fade-right" data-aos-duration="500">
            {String(t("faq.title"))}
          </Title>
          <Description data-aos="fade-right" data-aos-duration="600">
            {String(t("faq.subtitle"))}
          </Description>
        </InfosContainer>
        <Link data-aos="fade-right" data-aos-duration="700">
          <LinkText onClick={() => window.open("https://wa.link/tgulps")}>
            {String(t("faq.whatsapp"))}
          </LinkText>
          <LinkIcon src="/icons/arrow-right-share.svg" />
        </Link>
      </SeventhSectionLeft>
      <SeventhSectionRight>
        {questions.map((question, index) => (
          <AccordionCard
            key={index}
            onClick={() =>
              active === index ? setActive(undefined) : setActive(index)
            }
            data-aos="fade-left"
            data-aos-duration={index + 3 + "00"}
          >
            <AccordionCardPreviewContainer>
              <AccordionCardTitle>
                {String(t(`faq.questions.${question.key}.title`))}
              </AccordionCardTitle>
              <AccordionCardIcon
                src="./icons/simple-arrow-bottom.svg"
                active={index === active}
              />
            </AccordionCardPreviewContainer>
            <AccordionCardContent active={active === index}>
              {String(t(`faq.questions.${question.key}.content`))}
            </AccordionCardContent>
          </AccordionCard>
        ))}
      </SeventhSectionRight>
    </SeventhSectionContainer>
  );
};
