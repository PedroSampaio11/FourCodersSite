import { NavbarContainer,  NavLogo} from "./styles";
export const Navbar: React.FC = () => {
  return (
    <NavbarContainer>
      <NavLogo src="/logo.svg" alt="Logo" />
      {/* <LinksContainer>
        <a href="#about">About Us</a>
        <a href="#services">Services</a>
        <a href="#process">Process</a>
        <a href="#cases">Cases</a>
      </LinksContainer> */}
      {/* <NavBtn>Vamos Conectar</NavBtn> */}
    </NavbarContainer>
  );
};
