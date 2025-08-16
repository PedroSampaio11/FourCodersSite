import { Button, TenthSectionContainer, Info, Text, Logo, Container } from "./styles";
import { useNavigate } from "react-router-dom";

export const TenthSection = () => {
  const navigate = useNavigate();
  return (
    <TenthSectionContainer>
      <Info>
        <Logo src="logo.svg" />
        <Text>
          O Futuro Digital. <strong>Codificado.</strong>
        </Text>
      </Info>
      <Container>
        <Button
          data-aos="fade-up"
          data-aos-duration="700"
          onClick={() => navigate("/redirect")}
        >
          Crie seu futuro conosco
        </Button>
      </Container>
    </TenthSectionContainer>
  );
};
