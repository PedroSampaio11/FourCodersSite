import styled from "styled-components";

export const ChatButtonContainer = styled.div`
  position: fixed;
  bottom: 3rem;
  right: 4rem;
  z-index: 100;
  cursor: pointer;
  border-radius: 999999px;
  padding: 1rem;
  box-shadow:
    0px 0px 11px 2px #000012eb,
    inset 0px 0px 7px 1px rgba(19, 237, 40, 0.99);
  transition:
    transform 0.3s,
    box-shadow 0.3s;

  &:hover {
    transform: scale(1.05);
    box-shadow:
      0px 0px 10px 1px rgba(19, 237, 40, 1),
      inset 0px 0px 3px 1px rgba(19, 237, 40, 1);
  }
`;
