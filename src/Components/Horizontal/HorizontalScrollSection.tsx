import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useNavigate } from "react-router-dom";
import {
  ScrollWrapper,
  ScrollContent,
  Panel,
  Panel2,
  Panel3,
  Panel4,
  GradientText,
  WhiteText,
  PinkText,
  DarkBlueText,
  CTAButton,
  Sub,
} from "./styles";

gsap.registerPlugin(ScrollTrigger);

const HorizontalScrollSection: React.FC = () => {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const horizontalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isMobile = window.innerWidth <= 768;

    const container = containerRef.current;
    const horizontal = horizontalRef.current;
    if (!container || !horizontal) return;

    if (!isMobile) {
      const totalWidth = horizontal.scrollWidth;
      const viewportWidth = window.innerWidth;
      const scrollDistance = totalWidth - viewportWidth;

      container.style.height = `${scrollDistance + window.innerHeight}px`;

      const ctx = gsap.context(() => {
        gsap.to(horizontal, {
          x: -scrollDistance,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: () => `+=${scrollDistance}`,
            scrub: true,
            pin: true,
            anticipatePin: 1,
          },
        });

        ScrollTrigger.refresh();
      }, containerRef);

      return () => ctx.revert();
    } else {
      // Efeitos suaves no mobile (fade + slide-up)
      const panels = gsap.utils.toArray(".mobile-panel");

      panels.forEach((panel: any) => {
        gsap.fromTo(
          panel,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            scrollTrigger: {
              trigger: panel,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      ScrollTrigger.refresh();
    }
  }, []);

  return (
    <ScrollWrapper ref={containerRef}>
      <ScrollContent ref={horizontalRef}>
        <Panel className="mobile-panel">
          <h2>
            <GradientText>Creative DNA.</GradientText>
          </h2>
          <Sub>
            Aqui a inovação é nossa assinatura. Transformamos visões em soluções
            digitais de excelência que redefinem o mercado e moldam o futuro.
          </Sub>
        </Panel>
        <Panel2 className="mobile-panel">
          <h2>
            <WhiteText>Strategic Partnership.</WhiteText>
          </h2>
          <Sub>
            Seu desafio, nossa cocriação estratégica. Somos parceiros integrais,
            desde a concepção à construção e evolução do valor duradouro para o
            seu negócio.
          </Sub>
        </Panel2>
        <Panel3 className="mobile-panel">
          <h2>
            <PinkText>Future-Proof Solutions.</PinkText>
          </h2>
          <Sub>
            Construímos o futuro, hoje. Nossas soluções são inteligentes,
            escaláveis e resilientes, prontas para os desafios de amanhã.
            Inovação feita para evoluir.
          </Sub>
        </Panel3>
        <Panel4 className="mobile-panel">
          <h2>
            <DarkBlueText>Impact & Results.</DarkBlueText>
          </h2>
          <Sub>
            Foco em resultados exponenciais. Suas ideias impulsionadas em
            crescimento e impacto real, redefinindo sua liderança no mercado.
          </Sub>
          <CTAButton onClick={() => navigate("/redirect")}>
            Let’s Talk
          </CTAButton>
        </Panel4>
      </ScrollContent>
    </ScrollWrapper>
  );
};

export default HorizontalScrollSection;
