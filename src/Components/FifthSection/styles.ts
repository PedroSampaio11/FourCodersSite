import styled from "styled-components";

export const FifthSectionContainer = styled.section`
  padding: 4rem;
  height: auto;
  min-height: 1000px;
  position: relative;
  z-index: 10;
  @media screen and (max-width: 908px) {
   padding: 3rem 1rem;
  }
`;

export const FifthTitleContainer = styled.div`
  display: flex;
  align-items: center;
  flex-direction: column;
  padding: 4.4rem 0;
  margin: 0;
`;

export const FifthTitle = styled.h2`
  font-size: 6rem;
  padding: 1rem;
  color: transparent;
  background-image: linear-gradient(
    to right, #ed145b, #fa4f4f
  );
  -webkit-background-clip: text;
  font-style: italic;
  font-weight: bold;
  text-align: center;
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
export const FifthSubTitle = styled.p`
  color: ${(props) => props.theme.colors.gray600};
  font-weight: 400;
  text-align: center;
  word-wrap: break-word;
  white-space: normal;
  width: 85%;
  padding: 1rem 11rem;
  font-size: 1.9rem;
  line-height: 1.33;
  margin: 0;

  @media (max-width: 1180px) {
    padding: 1rem 0 0 0; 
    width: 100%;
font-size: 1.55rem; 
  line-height: 1.5; 
  }
`;
export const Form = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
`;

export const FormContainer = styled.form`
  margin: 0 auto;
  width: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  flex-direction: column;
  animation: float 4s infinite;
  @keyframes float{
    0%{
      transform: translateY(11px);
    }50%{
      transform: translateY(0);
    }100%{
      transform: translateY(11px);
    }
  }

  @media (max-width: 932px) {
    width: 100%;
  }
`;
export const SelectContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 1rem;

  @media (max-width: 932px) {
    flex-direction: column;
    padding: 0;
    width: 100%;
  }
`;
export const SelectField = styled.select`
  all: unset;
  width: 240px;
  border: 2px solid;
  padding: 2.2rem 2rem;
  border-radius: 12px;
  height: 4rem;
  background: transparent;
  font-size: 1.8rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  cursor: pointer;
  background-color: rgba(237, 20, 92, 0.07);
  font-weight: bold;

  &:focus {
    color: #ed145c;
    font-weight: bolder;
    filter: brightness(1);
    background: linear-gradient(to right, rgba(237, 20, 92, 0.11) 1%, transparent 40%, transparent 60%, rgba(237, 20, 92, 0.11) 100%);
    box-shadow: inset 0 0 10px rgba(237, 20, 92, 0.44), 0 0 9px 3px rgba(237, 20, 92, 0.44);
    border: 2px solid #ed145c;
  }

  @media (max-width: 932px) {
    width: 100%;
    padding: 2.2rem 3rem;
  }
`;

export const SelectFieldSecond = styled(SelectField)`
  color: #ED145B;
  background-color:rgba(237, 20, 92, 0.07);
  border: 2px solid #ED145B; 

  &:focus {
    color: #ed145c;
    font-weight: bolder;
    filter: brightness(1);
    background: linear-gradient(to right, rgba(237, 20, 92, 0.11) 1%, transparent 40%, transparent 60%, rgba(237, 20, 92, 0.11) 100%);
    box-shadow: inset 0 0 10px rgba(237, 20, 92, 0.44), 0 0 9px 3px rgba(237, 20, 92, 0.44);
    border: 2px solid #ed145c;
  }
`;

export const Options = styled.option`
  background-color: black !important; 

  &:hover{
    background-color: #ed145b !important;
  }
  &:focus{
    background-color: #ed145b !important;
  }
`;
export const FormButton = styled.button`
  font-size: 2.8rem;
  font-weight: bold;
  width: 100%;
  padding: 2.2rem 22rem;
  letter-spacing: -1px;
  cursor: pointer;
  position: relative;
  border-radius: 0.6em;
  overflow: hidden;
  transition: all 0.3s;
  border: 2px solid #ED145B;
  background: linear-gradient(to right,rgba(237, 20, 92, 0.22) 1%, transparent 40%, transparent 60%,rgba(237, 20, 92, 0.22) 100%);
  color: #ED145B;
  box-shadow: inset 0 0 10px rgba(114, 2, 54, 0.5), 0 0 9px 3px rgba(114, 2, 54, 0.256);
  margin-top: 22px;

  &:hover {
    color: #ed145c;
    font-weight: bolder;
    filter: brightness(1);
    background: linear-gradient(to right, rgba(237, 20, 92, 0.22) 1%, transparent 40%, transparent 60%, rgba(237, 20, 92, 0.22) 100%);
    box-shadow: inset 0 0 10px rgba(237, 20, 92, 0.44) , 0 0 9px 3px  rgba(237, 20, 92, 0.44);
    border: 2px solid #ed145c;
  }

  &:before {
    content: "";
    position: absolute;
    left: -4em;
    width: 4em;
    height: 100%;
    top: 0;
    transition: transform .4s ease-in-out;
    background: linear-gradient(to right, transparent 1%, rgba(237, 20, 92, 0.283) 40%, rgba(237, 20, 92, 0.283)  60%, transparent 100%);
  }

  &:hover:before {
    transform: translateX(27em);
  }
  
  @media (max-width: 932px) {
    margin: 0 auto;
    padding: 2rem 4rem;
    text-align: center;
  }

`

export const RobotImage = styled.img`
  position: absolute;
  height: 100%;
  width: auto;
  opacity: .25;
  bottom: 0;
  top: -288px;
  left: 60px;
  background-size: cover;
  object-fit: cover;
  z-index: -1;
  animation: pulse 10s infinite;
  transition: 0.3s ease-in-out;
  pointer-events: none;
  @keyframes pulse {
    0%{
      transform: scale(1);
      opacity: .25;
    }50%{
      transform: scale(1.01);
      opacity: .35;
    }100%{
      transform: scale(1);
      opacity: .25;
    }
  }
  
  @media (max-width: 932px) {
    left: -77px;
    top: -355px;
    pointer-events: none;
  }
`;