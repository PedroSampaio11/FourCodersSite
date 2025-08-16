import styled from "styled-components";

export const NavbarContainer = styled.div`
  z-index: 9999;
  position: sticky;
  top: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100px;
  width: 100%;
  @media screen and (max-width: 555px) {
    height: 88px;
    margin: 0;
  }
`;

export const NavLogo = styled.img`
  width: 40px;
  height: 40px;
  object-fit: cover;
  padding: 0;
  background-size: cover;
  @media screen and (max-width: 555px) {
    height: 33px;
    width: 33px;
  }
`;

export const NavBtn = styled.button`
  all: unset;
  border-radius: 22px;
  background-color: #ed145b;
  font-weight: bolder;
  cursor: pointer;
  outline: none;
  transition: 0.3s ease-in-out;
  padding: 1rem 4.4rem;
  color: ${(props) => props.theme.colors.gray100};
  font-size: 1.55rem;
`;

export const LinksContainer = styled.div`
  display: flex;
  gap: 1rem;

  a {
    color: ${(props) => props.theme.colors.gray100};
    font-size: 1.8rem;
    font-weight: 400;
    scroll-behavior: smooth;
  }
`;
