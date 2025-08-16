import styled from "styled-components";

export const FooterContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 5rem 4rem;
  height: 155px;
  position: relative;
  margin: 0 auto;
  @media (max-width: 1180px) {
    padding: 5rem 2rem;
    width: 100%;
  }
`;

export const FooterInformation = styled.p`
  color: ${(props) => props.theme.colors.gray100};
  font-size: 1.22rem;
  filter: brightness(0.6);
  @media screen and (max-width: 777px){
    width: auto;
  }
`;

export const FooterSocialMediasContainer = styled.div`
  display: flex;
`;

export const FooterSocialMediaLink = styled.a`
  cursor: pointer;
  filter: brightness(0.6);
  transition: filter 0.4s;
  position: relative;
  z-index: 10;

  &:hover {
    filter: brightness(1.2) !important;
  }
`;

export const FooterSocialMediaIcon = styled.img`
  height: 3rem;
  width: 3rem;
`;

export const LastImage = styled.img`
  position: absolute;
  margin: 0 auto;
  right: 0;
  bottom: 0;
  left: 0;
  width: 80%;
  object-fit: cover;
  height: auto;
  opacity: .44 !important;
  z-index: -100;
  pointer-events: none;
`;
