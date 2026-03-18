import React, { useLayoutEffect, useRef } from "react";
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

  // useLayoutEffect é obrigatório no React para evitar que o GSAP calcule o scroll errado
 // useLayoutEffect é vital, mas vamos garantir que ele espere o DOM respirar
  useLayoutEffect(() => {
    const isMobile = window.innerWidth <= 768;
    let ctx: gsap.Context; // Declaramos o contexto fora para poder limpar depois

    // O segredo: Envolvemos o cálculo do GSAP em um setTimeout zero (ou requestAnimationFrame).
    // Isso garante que o navegador pinte a tela e resolva os tamanhos dos Cards acima
    // ANTES de o ScrollTrigger fazer a matemática do "top top".
    const initGSAP = setTimeout(() => {
      ctx = gsap.context(() => {
        if (!isMobile) {
          const horizontal = horizontalRef.current;
          const container = containerRef.current;
          if (!horizontal || !container) return;

          const panels = gsap.utils.toArray(horizontal.children);
          const numPanels = panels.length;
          
          // Mantemos a sua matemática refinada (o magic number de -0.2)
          const xPercent = -100 * (numPanels - 0.2);

          gsap.to(horizontal, {
            xPercent: xPercent,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              pin: true,
              // Ajuste fino: ao invés de "top top", usamos uma margem microscópica 
              // para garantir que o pin engate suavemente
              start: "top top+=1", 
              end: "+=" + (numPanels - 1) * 100 + "%",
              scrub: 1.2, // Reduzi um pouco o scrub para ficar mais reativo ao scroll do mouse
              pinSpacing: false,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              fastScrollEnd: true, // Evita bugs se o usuário rolar feito um louco
              
              onEnter: () =>
                gsap.set(container, { height: "100vh", autoAlpha: 1 }),
              onLeave: () => {
                gsap.set(container, { height: "0vh" });
                gsap.to(container, { autoAlpha: 0, duration: 0.3 }); // Transição mais rápida na saída
              },
              onEnterBack: () =>
                gsap.to(container, {
                  height: "100vh",
                  autoAlpha: 1,
                  duration: 0.3,
                }),
            },
          });
        } else {
          // Lógica Mobile permanece igual e fluida
          const panels = gsap.utils.toArray(".mobile-panel");
          panels.forEach((panel: any) => {
            gsap.fromTo(
              panel,
              { opacity: 0, y: 30 }, // Subi o Y de 40 pra 30 pra entrada ficar mais rápida
              {
                opacity: 1,
                y: 0,
                duration: 0.8, // Mais responsivo no touch
                ease: "power3.out",
                scrollTrigger: {
                  trigger: panel,
                  start: "top 85%", // Dispara um pouquinho antes pra não parecer atrasado no mobile
                  toggleActions: "play none none reverse",
                },
              }
            );
          });
        }
      }, containerRef);
      
      // Forçamos o refresh apenas APÓS o contexto ser montado
      ScrollTrigger.refresh();
      
    }, 50); // 50ms é tempo suficiente para o DOM assentar, mas imperceptível pro usuário

    // Cleanup matador
    return () => {
      clearTimeout(initGSAP);
      if (ctx) ctx.revert();
    };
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
            digitais de excelência que redefinem o mercado.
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
            Let's Talk
          </CTAButton>
        </Panel4>
      </ScrollContent>
    </ScrollWrapper>
  );
};

export default HorizontalScrollSection;
