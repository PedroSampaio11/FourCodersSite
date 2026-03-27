import React from "react";
import {
  FooterContainer,
  FooterContent,
  FooterLeft,
  FooterCenter,
  FooterRight,
  SocialIcon,
  FooterText,
  FooterLink,
  BackToTopButton,
} from "./styles";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <FooterContainer id="footer">
      <FooterContent>
        {/* ESQUERDA: Ícones Sociais */}
        <FooterLeft className="footer-socials">
          <a href="https://www.instagram.com/fourcoders_?igsh=MXRjd2tlaW0yaWRvbA==" target="_blank" rel="noreferrer">
            <SocialIcon src="/icons/instagram.svg" alt="Instagram" />
          </a>
          <a href="https://wa.link/tgulps" target="_blank" rel="noreferrer">
            <SocialIcon src="/icons/whatsapp.svg" alt="WhatsApp" />
          </a>
        </FooterLeft>

        {/* CENTRO: Made with e Termos */}
        <FooterCenter className="footer-info">
          <FooterText>
            © {new Date().getFullYear()} Made with ❤️ by FourCoders Studios
          </FooterText>
          <span className="separator">|</span>
          <FooterLink href="/termos">Privacidade e Termos</FooterLink>
        </FooterCenter>

        {/* DIREITA: E-mail e Botão Topo */}
        <FooterRight className="footer-actions">
          <FooterLink href="mailto:equipe@fourcoders.com" className="email-link">
            equipe@fourcoders.com
          </FooterLink>
          <BackToTopButton onClick={scrollToTop} aria-label="Voltar ao topo">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </BackToTopButton>
        </FooterRight>
      </FooterContent>
    </FooterContainer>
  );
};