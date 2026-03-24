import { MainContainer } from "./styles";
import { FirtsSection } from "../FirstSection";
import { AboutSection } from "../About/AboutSection";
import { SecondSection } from "../SecondSection";
// import { ThirdSection } from "../ThirdSection";
import { FourthSection } from "../FourthSection";
import { SeventhSection } from "../SeventhSection";
// import { EighthSection } from "../EighthSection";
// import { NinthSection } from "../NinthSection";
import { TenthSection } from "../TenthSection";
import { ChatButton } from "../ChatButton";
import HorizontalScrollSection from "../Horizontal/HorizontalScrollSection";
// import { Contact } from "../Contact";
import { BlogSection } from "../BlogSection";
import { TechsSection } from "../Techs";
import { FormPrincipal } from "../Form/form";
// import { FifthSection } from "../FifthSection";

export const Main: React.FC = () => {
  return (
    <MainContainer>
      <FirtsSection />
      <AboutSection />
      <SecondSection />
      <TechsSection/>
      <HorizontalScrollSection />
      <FourthSection />
      <SeventhSection />
      {/* <EighthSection /> */}
      <BlogSection />
      <FormPrincipal/>
      {/* <Contact /> */}
      <TenthSection />
      <ChatButton />
    </MainContainer>
  );
};
