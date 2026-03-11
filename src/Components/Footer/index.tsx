import {
  FooterContainer,
  FooterInformation,
  FooterSocialMediaIcon,
  FooterSocialMediaLink,
  FooterSocialMediasContainer
} from "./styles";

export const Footer: React.FC = () => {
  return (
    <FooterContainer id="footer" >
      <FooterInformation>
        © {new Date().getFullYear().toString()} Made with ❤️ by FourCoders Studios
      </FooterInformation>
      <FooterSocialMediasContainer>
        <FooterSocialMediaLink
          href="https://www.instagram.com/fourcoders_?igsh=MXRjd2tlaW0yaWRvbA=="
          target="_blank"
        >
          <FooterSocialMediaIcon src="/icons/instagram.svg" alt="Instagram" />
        </FooterSocialMediaLink>
        <FooterSocialMediaLink href="https://wa.link/tgulps" target="_blank">
          <FooterSocialMediaIcon src="/icons/whatsapp.svg" alt="Whatsapp" />
        </FooterSocialMediaLink>
      </FooterSocialMediasContainer>
    </FooterContainer>
  );
};
