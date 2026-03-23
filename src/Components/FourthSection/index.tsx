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
      title: "Etapa 0",
      sub: "Discovery Estratégico",
      paragraph: "Antes do código, eliminamos a incerteza. Nosso Discovery mitiga até 75% das falhas de projeto, mapeando testes com usuarios reais e garantindo que sua inovação nasça com validação, direção e proposta comercial.",
    },
    {
      title: "Etapa 1",
      sub: "Blueprint do Produto",
      paragraph: "Com a estratégia validada, estruturamos o Roadmap do Produto. Aqui, unimos inteligência de negócio à arquitetura de software, garantindo que a execução seja baseada em bases sólidas e escaláveis.",
    },
    {
      title: "Etapa 2",
      sub: "Acordo de Parceria e Transparência",
      paragraph: "Solidificamos a jornada com total clareza. Definimos escopo, prazos e entregáveis com transparência absoluta, transformando a estratégia em um compromisso tangível de sucesso mútuo.",
    },
    {
      title: "Etapa 3",
      sub: "Arquitetura de Experiência e Prototipagem",
      paragraph: "Visualizamos o futuro no Figma. Desenhamos interfaces de alta conversão e protótipos interativos que permitem testar a usabilidade e validar a inovação antes de iniciarmos o desenvolvimento técnico.",
    },
    {
      title: "Etapa 4",
      sub: "Engenharia e Desenvolvimento Ágil",
      paragraph: "Nosso time de experts transformam o conceito em realidade através de tecnologias atuais. Cada linha de código é um ativo real da sua empresa documentado, construído para ser ágil, seguro e de alta performance global.",
    },
    {
      title: "Etapa 5",
      sub: "Orquestração de Qualidade e Segurança",
      paragraph: "Nossa busca pela excelência é rigorosa. Realizamos validações de funcionalidade, segurança e performance, garantindo que o software seja auditável e livre de falhas antes do lançamento oficial.",
    },
    {
      title: "Etapa 6",
      sub: "Go-Live Estratégico",
      paragraph: "Realizamos o deploy seguro em uma nuvem global, com acompanhamento intensivo para garantir uma transição perfeita e o impacto inicial que sua marca merece.",
    },
    {
      title: "Etapa 7",
      sub: "Evolução e Gestão de Patrimônio Digital",
      paragraph: "A parceria continua após o lançamento. Oferecemos suporte proativo e otimização contínua, garantindo que seu produto se mantenha atualizado, seguro e pronto para escalar.",
    },
  ];

  const observerCallback = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const visibleStages = entries
        .filter((entry) => entry.isIntersecting)
        .map((entry) =>
          stagesRef.current.indexOf(entry.target as HTMLDivElement),
        );

      if (visibleStages.length > 0) {
        setActiveStage(Math.max(...visibleStages) + 1);
      }
    },
    [],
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
        {/* DESIGN SYSTEM APLICADO */}
        <FourthTitle>Nosso Processo<span className="pink-dot">.</span></FourthTitle>
        <FourthSub>
          Transformamos sua visão em realidade através de uma <strong>jornada ágil e colaborativa</strong>. 
          Nossa metodologia criativa orquestra cada fase, desde a <strong>concepção estratégica</strong> até a <strong>materialização impecável</strong>.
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

      <div style={{ display: 'flex', justifyContent: 'center', width: '100%', paddingBottom: '4rem' }}>
        <Buttons txt="Alcance o próximo nível" />
      </div>

    </FourthContainer>
  );
};