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
      
      {/* PAINEL 1: Discovery */}
      <Panel className="mobile-panel">
        <h2>
          <GradientText>Discovery<span className="pink-dot">.</span></GradientText>
        </h2>
        <Sub>
          <strong>O Filtro que Evita 75% das Falhas.</strong> Empresas que realizam um Discovery estruturado reduzem em até 75% o risco de cancelamento do projeto por falta de aderência ao mercado.
        </Sub>
      </Panel>

      {/* PAINEL 2: IAs */}
      <Panel2 className="mobile-panel">
        <h2>
          <WhiteText>IA & Performance<span className="pink-dot">.</span></WhiteText>
        </h2>
        <Sub>
          <strong>IAs que Pagam o Investimento.</strong> Desenvolvemos LLMs personalizados para automatizar decisões e acelerar qualificar dados para decisões e processos em até 3x.
        </Sub>
      </Panel2>

      {/* PAINEL 3: Design/UX */}
      <Panel3 className="mobile-panel">
        <h2>
          <PinkText>UX de Conversão<span className="pink-dot">.</span></PinkText>
        </h2>
        <Sub>
          <strong>Design de Experiência e Interfaces.</strong> Empresas que não investem em UX perdem até 88% dos seus usuários após uma única experiência ruim.
        </Sub>
      </Panel3>

      {/* PAINEL 4: Escala/CTA */}
      <Panel4 className="mobile-panel">
        <h2>
          <DarkBlueText>Escala e Autonomia<span className="pink-dot">.</span></DarkBlueText>
        </h2>
        <Sub>
          <DarkBlueText>
            <strong>Sua Operação Pronta para Escalar.</strong> Projetos sem documentação e descoberta claras têm 3x mais chances de colapso durante a escala.
          </DarkBlueText>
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
