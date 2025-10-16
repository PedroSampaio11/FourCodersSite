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
import { useGlobalTranslation } from "../../hooks/useGlobalTranslation";

gsap.registerPlugin(ScrollTrigger);

const HorizontalScrollSection: React.FC = () => {
  const { t } = useGlobalTranslation();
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
            <GradientText>{String(t("horizontal.panel1.title"))}</GradientText>
          </h2>
          <Sub>{String(t("horizontal.panel1.subtitle"))}</Sub>
        </Panel>
        <Panel2 className="mobile-panel">
          <h2>
            <WhiteText>{String(t("horizontal.panel2.title"))}</WhiteText>
          </h2>
          <Sub>{String(t("horizontal.panel2.subtitle"))}</Sub>
        </Panel2>
        <Panel3 className="mobile-panel">
          <h2>
            <PinkText>{String(t("horizontal.panel3.title"))}</PinkText>
          </h2>
          <Sub>{String(t("horizontal.panel3.subtitle"))}</Sub>
        </Panel3>
        <Panel4 className="mobile-panel">
          <h2>
            <DarkBlueText>{String(t("horizontal.panel4.title"))}</DarkBlueText>
          </h2>
          <Sub>{String(t("horizontal.panel4.subtitle"))}</Sub>
          <CTAButton onClick={() => navigate("/redirect")}>
            {String(t("horizontal.panel4.button"))}
          </CTAButton>
        </Panel4>
      </ScrollContent>
    </ScrollWrapper>
  );
};

export default HorizontalScrollSection;
