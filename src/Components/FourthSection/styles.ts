import styled from "styled-components";

export const FourthContainer = styled.section`
  padding: 4.4rem;
  height: auto;
  width: 100%;
  @media (max-width: 932px) {
    padding: 4.4rem 0.5rem;
  }
  z-index: 20;
`;

export const FourthTitleContainer = styled.div`
  display: flex;
  align-items: center;
  flex-direction: column;
  padding: 4.4rem 0;
  margin: 0;

  @media (max-width: 932px) {
    text-align: center;
  }
`;

export const FourthTitle = styled.h3`
  font-size: 6rem;
  padding: 0.5rem 1rem;
  color: ${(props) => props.theme.colors.purple500};
  font-style: italic;
  font-weight: bold;
  margin: 0;
  line-height: 1;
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

export const FourthSub = styled.p`
  color: ${(props) => props.theme.colors.gray600};
  font-weight: 400;
  text-align: center;
  word-wrap: break-word;
  white-space: normal;
  width: 80%;
  padding: 1rem 7rem;
  font-size: 1.9rem !important;
  margin: 0;
  line-height: 1.33;
  strong {
    color: ${(props) => props.theme.colors.gray100};
  }
  @media (max-width: 932px) {
    padding: 1rem 0.5rem;
    font-size: 1.8rem;
    width: 90%;
  }
`;

export const StageContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: column;
  gap: 7rem;
  padding: 2rem 4rem;

  @media (max-width: 932px) {
    width: 100%;
    padding: 2rem;
  }
`;

export const ProgressContainer = styled.div`
  display: flex;
  padding: 2rem 4rem;
  justify-content: center;
  margin-bottom: 7rem;

  @media (max-width: 932px) {
    padding: 2rem 0.5rem;
    margin-bottom: 1rem;
  }
`;

export const ProgressBarContainer = styled.div`
  width: 30%;
  display: flex;
  justify-content: center;
  padding: 2rem 0;
`;

export const ProgressBar = styled.div`
  height: 100%;
  width: 8px;
  background: linear-gradient(
    120deg,
    rgba(237, 20, 92, 0.22),
    rgba(249, 92, 92, 0.22)
  );
  border-radius: 12px;
`;
export const ProgressBarColor = styled.div`
  background: linear-gradient(120deg, #ed145b, #fa4f4f);
  box-shadow: 0 0 44px 4px rgba(237, 20, 92, 0.44);
  width: 100%;
  transition: height 1s ease-in-out;
  border-radius: 11px;
`;
