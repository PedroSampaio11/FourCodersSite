import { useEffect, useState, useRef, useCallback } from "react";
import {
  FourthContainer,
  FourthTitleContainer,
  FourthSub,
  FourthTitle,
  StageContainer,
  ProgressContainer,
  ProgressBarContainer,
  ProgressBar,
  ProgressBarColor,
} from "./styles";
import { StageTemplate } from "./stage";
import { Buttons } from "../Button/buttons";

export const FourthSection = () => {
  const [activeStage, setActiveStage] = useState(0);
  const stagesRef = useRef<HTMLDivElement[]>([]);

  const stages = [
    {
      title: "Stage 0",
      sub: "Discovery", // Nome mais técnico e abrangente
      paragraph:
        "Antes de desenharmos a primeira solução, nosso processo de Discovery mergulha na essência da sua visão e nos desafios mais complexos do seu negócio. Essa fase é a base para mitigar riscos e pavimentar o caminho do sucesso futuro. Identificamos oportunidades únicas e traçamos o panorama completo, assegurando que cada passo da sua inovação seja dado com propósito, direção e a máxima segurança desde a concepção.",
    },
    {
      title: "Stage 1",
      sub: "Solution Blueprint", // Nome mais técnico e abrangente
      paragraph:
        "Com a visão estratégica definida, nosso estúdio transforma sua ideia em um projeto digital detalhado. Aqui, a inteligência se une à criatividade para estruturar cada funcionalidade e a arquitetura da experiência, garantindo que sua inovação seja construída sobre bases sólidas para uma execução impecável.",
    },
    {
      title: "Stage 2",
      sub: "Partnership Agreement", // Nome profissional para "Contratação"
      paragraph:
        "Com o projeto detalhado em mãos, solidificamos nossa jornada colaborativa. Definimos escopo, prazos e condições com total transparência e clareza, transformando a estratégia em um acordo tangível que guia cada passo da nossa construção conjunta.",
    },
    {
      title: "Stage 3",
      sub: "Experience Architecture & Prototyping", // Unifica e detalha
      paragraph:
        "É a hora de visualizar o futuro. Transformamos o blueprint em experiências visuais cativantes, desenhando interfaces que conectam identidade, propósito e uma usabilidade impecável. Cada protótipo interativo permite que você teste e valide a inovação antes mesmo de ela ganhar código.",
    },
    {
      title: "Stage 4",
      sub: "Digital Crafting", // Mais técnico
      paragraph:
        "Nossa equipe de engenharia transforma o conceito em realidade. Com tecnologias de ponta e as melhores práticas, construímos sua solução digital para ser ágil, escalável e de alta performance. Cada linha de código é uma obra de precisão, garantindo excelência e resultados.",
    },
    {
      title: "Stage 5",
      sub: "Quality Orchestration", // Adicionando uma etapa crucial e valorosa
      paragraph:
        "Nossa busca pela excelência é implacável. Através de validações rigorosas de funcionalidade, segurança e usabilidade, orquestramos cada ajuste fino. Seu projeto é refinado ao máximo, assegurando uma experiência impecável e um desempenho sem precedentes antes do go-live.",
    },
    {
      title: "Stage 6",
      sub: "Strategic Launch", 
      paragraph:
        "É o ápice da jornada: sua solução é disponibilizada ao mundo. Realizamos um deploy estratégico e seguro, com acompanhamento intensivo para garantir uma transição perfeita e o impacto inicial que sua inovação merece no mercado.",
    },
    {
      title: "Stage 7",
      sub: "Evolution & Sustained Impact", 
      paragraph:
        "Nossa parceria prospera além do lançamento. Oferecemos suporte proativo, otimização contínua e direcionamento estratégico para futuras expansões. Garantimos que sua plataforma se mantenha atualizada, segura e impulsionada para o crescimento e relevância a longo prazo.",
    },
  ];

  const observerCallback = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const visibleStages = entries
        .filter((entry) => entry.isIntersecting)
        .map((entry) =>
          stagesRef.current.indexOf(entry.target as HTMLDivElement)
        );

      if (visibleStages.length > 0) {
        setActiveStage(Math.max(...visibleStages) + 1);
      }
    },
    []
  );

  useEffect(() => {
    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.5,
    });

    stagesRef.current.forEach((el) => el && observer.observe(el));

    return () => {
      stagesRef!.current.forEach((el) => el && observer.unobserve(el));
    };
  }, [observerCallback]);

  return (
    <FourthContainer id="process">
      <FourthTitleContainer>
        <FourthTitle>Our Process: Clarity in Every Step.</FourthTitle>
        <FourthSub>
          Transformamos sua visão em realidade através de uma jornada ágil e
          colaborativa. Nossa metodologia criativa orquestra cada fase, desde a
          concepção e o design estratégico até a construção técnica e a
          implementação eficiente, garantindo que sua solução digital seja
          entregue com excelência e preparada para o futuro.
        </FourthSub>
      </FourthTitleContainer>

      <ProgressContainer>
        <ProgressBarContainer>
          <ProgressBar>
            <ProgressBarColor
              style={{ height: `${(activeStage / stages.length) * 100}%` }}
            />
          </ProgressBar>
        </ProgressBarContainer>
        <StageContainer>
          {stages.map((stage, index) => (
            <div
              key={index}
              ref={(el) => (stagesRef.current[index] = el!)}
              style={{
                opacity: activeStage > index ? 1 : 0.3,
                transition: "opacity 0.5s ease-in-out",
                willChange: "opacity",
              }}
            >
              <StageTemplate
                title={stage.title}
                sub={stage.sub}
                paragraph={stage.paragraph}
              />
            </div>
          ))}
        </StageContainer>
      </ProgressContainer>
      <Buttons txt="Alcance o próximo nível" />
    </FourthContainer>
  );
};
