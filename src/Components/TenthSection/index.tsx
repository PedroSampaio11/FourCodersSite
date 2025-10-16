import {
  Button,
  TenthSectionContainer,
  Info,
  Text,
  Logo,
  Container,
} from "./styles";
import { useNavigate } from "react-router-dom";
import { useGlobalTranslation } from "../../hooks/useGlobalTranslation";

export const TenthSection = () => {
  const { t } = useGlobalTranslation();
  const navigate = useNavigate();
  return (
    <TenthSectionContainer>
      <Info>
        <Logo src="logo.svg" />
        <Text>
          {String(t("footer.text"))} 
        </Text>
      </Info>
      <Container>
        <Button
          data-aos="fade-up"
          data-aos-duration="700"
          onClick={() => navigate("/redirect")}
        >
          {String(t("footer.button"))}
        </Button>
      </Container>
    </TenthSectionContainer>
  );
};
