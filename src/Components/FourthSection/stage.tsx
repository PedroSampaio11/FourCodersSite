import { StageProps } from "./types";
import styled from "styled-components";

export const StageTemplate: React.FC<StageProps> = ({
  title,
  sub,
  paragraph
}) => {
  return (
    <Stages>
      <Stage>{title}</Stage>
      <StageSub>{sub}</StageSub>
      <StageParagraph>{paragraph}</StageParagraph>
    </Stages>
  );
};

const Stages = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 1rem 2rem;
  width: 100%;
  box-sizing: border-box;

    @media screen and (min-width: 300px) and (max-width: 399px) {
    padding: 0.4rem ;
  }
  @media screen and (min-width: 400px) and (max-width: 932px) {

  }
`;


const Stage = styled.div`
  border: 2px solid ${(props) => props.theme.colors.purple500};
  margin: 0;
  padding: 1rem 2rem;
  text-align: center;
  border-radius: 4rem;
  box-shadow:
    0 0 22px 0 rgba(237, 20, 91, 0.33),
    0 0 22px 0 rgba(249, 92, 92, 0.33);
  font-size: 1.7rem;
  font-weight: bolder;
  font-style: italic;
  background: radial-gradient(
    circle,
    rgba(237, 20, 92, 0.11),
    rgba(249, 92, 92, 0.22)
  );
  color: #fff9f6;
  margin: 0 0 1rem 0;
`;

const StageSub = styled.h4`
  font-size: 4.4rem;
  padding:  1rem 1rem 1rem 0;
  color: ${(props) => props.theme.colors.gray300};
  font-weight: bolder;
  filter: brightness(1.1);
  font-style: italic;
  margin: 0 0 2rem 0;
  color: transparent;
  background-image: linear-gradient(to right, #FA4F4F, #ed145b, #720237);
  -webkit-background-clip: text;
  @media screen and (min-width: 300px) and (max-width: 399px) {
    font-size: 2rem;
    padding: 0.4rem;
    margin: 0;
    width: fit-content;
    
  }
  @media screen and (min-width: 400px) and (max-width: 932px) {
    font-size: 3rem;
  }
`;

const StageParagraph = styled.p`
  font-size: 1.8rem;
  color: #A8A8C0;
  font-weight: 400;
  max-width: 77%;
  width: 100%;
  text-align: left;
  margin: 0;
  word-break: break-word;

  @media (max-width: 700px) {
    width: 100%;
    max-width: fit-content;
    padding: 1rem 0;
    padding-right: 0;
    fontsize: 1.4rem !important;
  }
`;

