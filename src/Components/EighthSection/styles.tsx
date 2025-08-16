import styled from "styled-components";

export const EighthSectionContainer = styled.section`
  padding: 4rem 0 1rem 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  @media (max-width: 932px) {
    gap: 2rem;
    margin: 5rem 0;
  }
  z-index: 10;
  margin: 12rem 0;
`;

export const TitleContainer = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 932px) {
    text-align: center;
  }
`;

export const TitleBox = styled.div`
  width: fit-content;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2rem;
`;

export const Title = styled.h3`
  font-size: 6rem;
  padding: 1rem;
  color: ${(props) => props.theme.colors.purple500};
  font-style: italic;
  font-weight: 700;
  line-height: 1;

  @media screen and (max-width: 500px) {
    font-size: 3.4rem;
    padding: 0;
    width: 80%;
  }
  @media (min-width: 501px) and(max-width: 932px) {
    font-size: 4rem;
    padding: 0.4rem;
    width: 100%;
  }
`;

export const SubTitle = styled.p`
  max-width: 60%;
  text-align: center;
  font-size: 1.9rem;
  font-weight: 500;
  line-height: 1.1;
  color: ${(props) => props.theme.colors.gray500};
  strong {
    color: ${(props) => props.theme.colors.gray100};
  }
  @media (max-width: 932px) {
    max-width: 100%;
    font-size: 1.7rem;
  }
`;

export const FeedbackFixContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 3rem;
  padding: 0 8rem;
  margin: 4rem 0;

  @media (max-width: 932px) {
    display: none;
  }
`;

export const CardContainer = styled.div<{ fix: boolean }>`
  width: 33%;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 3rem 2rem;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.1);
  filter: opacity(1);
  cursor: ${({ fix }) => (fix ? "default" : "grab")};
  transition:
    box-shadow 0.4s,
    filter 0.4s
    ${({ fix }) => fix && ", opacity 0.7s, transform 0.7s !important"};

  &:hover {
    filter: opacity(1);
    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.2);
  }

  &:active {
    cursor: ${({ fix }) => (fix ? "default" : "grabbing")};
  }

  @media (max-width: 932px) {
    width: 100%;
  }
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem 0 0;
`;

export const CardUserInfo = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 0.5rem;
`;

export const CardUserImage = styled.img`
  border-radius: 999999px;
  width: 3.7rem;
  height: 3.7rem;
  object-fit: cover;
  margin-right: 2px;
`;

export const CardUserName = styled.p`
  font-size: 1.7rem;
  font-weight: 700;
  color: ${(props) => props.theme.colors.gray500};
`;

export const CardAvaliationBox = styled.div`
  display: flex;
  align-items: center;
  gap: 0.1rem;
`;

export const CardAvaliationStar = styled.img`
  width: 1.8rem;
  height: 1.8rem;
  object-fit: cover;
`;

export const CardText = styled.p`
  font-size: 1.44rem;
  font-weight: 400;
  color: ${(props) => props.theme.colors.gray500};
  line-height: 1.1;
  padding: 0 0.4rem;
`;

export const FeedbacksCarrouselContainer = styled.div`
  max-width: 100vw;
  padding: 2rem 0;
  margin: 0 0 2.5rem;
`;

export const Button = styled.button`
  border: none;
  font-size: 3rem;
  font-weight: bold;
  padding: 2.2rem 7rem;
  letter-spacing: -1px;
  cursor: pointer;
  position: relative;
  border-radius: 28px;
  overflow: hidden;
  transition: all 0.3s;
  font-family: "Onest" !important;
  background: linear-gradient(145deg, #ed145b, #ed145b);
  color: #fff9f6;
  margin-top: 4rem;

  &:hover {
    font-weight: bolder;
    filter: brightness(1);
  }

  &:before {
    content: "";
    position: absolute;
    left: -4em;
    width: 4em;
    height: 100%;
    top: 0;
    transition: transform 0.4s ease-in-out;
    background: linear-gradient(
      to right,
      transparent 1%,
      rgba(255, 240, 245, 0.99) 40%,
      rgba(255, 246, 249, 0.99) 60%,
      transparent 100%
    );
  }

  &:hover:before {
    transform: translateX(27em);
  }
  @media (max-width: 932px) {
    font-size: 2.2rem;
    margin-top: 0;
      padding: 2.2rem 7rem;
  }

`;
