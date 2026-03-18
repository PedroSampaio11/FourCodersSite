import styled from "styled-components";

export const Container = styled.section`
  width: 100%;
  min-height: 100vh;
  padding: 4rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;

  @media screen and (max-width: 777px) {
    flex-direction: column;
    padding: 3rem 1.5rem;
    gap: 2rem;
    min-height: auto;
  }
  @media (min-width: 778px) and (max-width: 1200px) {
    padding: 1rem 1.5rem;
    min-height: auto;
  }
`;

export const Infos = styled.div`
  width: 56%;
  display: flex;
  flex-direction: column;
  justify-content: center;

  @media screen and (max-width: 777px) {
    width: 100%;
  }
`;

export const Title = styled.h2`
  font-size: 5.5rem;
  padding: 0;
  line-height: 1;
  letter-spacing: -1px;
  color: #ed145b;

  @media screen and (max-width: 777px) {
    font-size: 3.4rem;
    padding: 0 0 1rem 0;
    width: 100%;
    margin: 0;
  }
      @media (min-width: 778px) and (max-width: 1200px) {
      font-size: 4.4rem;
  }
  
`;

export const SubTitle = styled.p`
  font-size: 1.94rem;
  padding: 2rem 4rem 0 0;
  color: ${(props) => props.theme.colors.gray600};
  width: 94%;

  @media screen and (max-width: 777px) {
    font-size: 1.8rem;
    margin-bottom: 2rem;
    width: 100%;
  }
    @media (min-width: 778px) and (max-width: 1200px) {
      font-size: 2rem;
  }
`;

export const Right = styled.div`
  width: 45%;
  max-height: 100%;
  box-shadow: 0 0 11px 4px rgb(0, 0, 33);
  border-radius: 22px;
  display: flex;
  justify-content: center;
  align-items: center;

  @media screen and (max-width: 777px) {
    width: 100%;
    max-height: none;
    height: auto;
  }
`;

export const Video = styled.video`
  width: 100%;
  height: auto;
  border-radius: 16px;
  object-fit: cover;
`;
