import styled from "styled-components";
export const SecondContainer = styled.section`
  margin: 0 auto;
  max-width: 1350px;
  padding: 4rem;
  height: auto;
  overflow: visible;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 100;


  @media (max-width: 932px) {
    padding: 2rem 0.5rem;
    width: 100%;
  }
`;

export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  flex-direction: column;
  padding: 6rem 1rem;
  margin: 0;
  line-height: 1;
  @media (max-width: 932px) {
    text-align: center;
    padding: 2rem 0;
  }
`;

export const Title = styled.h2`
  font-size: 6rem;
  color: ${(props) => props.theme.colors.purple500};
  padding: 1rem;
  font-weight: bold;
  margin: 0;
  @media screen and (max-width: 500px) {
    font-size: 3.4rem;
    padding: 1rem;
    width: 100%;
  }
  @media (min-width: 501px) and(max-width: 932px) {
    font-size: 3.8rem;
    padding: 0.4rem;
    width: 100%;
  }
`;
export const Subtitle = styled.p`
  color: ${(props) => props.theme.colors.gray200};
  font-weight: 400;
  text-align: center;
  word-wrap: break-word;
  white-space: normal;
  width: 80%;
  padding: 1rem 7rem;
  font-size: 1.9rem;
  margin: 0;

  span {
    color: ${(props) => props.theme.colors.gray100};
    font-weight: bolder;
  }

  @media (max-width: 932px) {
    padding: 1rem 0.5rem;
    font-size: 1.8rem;
    width: 100%;
  }
`;



export const BgImage = styled.img`
  position: absolute;
  height: 100%;
  z-index: -1;
  width: 100%;
  opacity: 0.44;
  left: -77px;
  bottom: -333px;
  margin: 0 auto;
`;
