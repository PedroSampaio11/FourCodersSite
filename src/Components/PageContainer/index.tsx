import styled from "styled-components";

export const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  color: ${({ theme }) => theme.colors.purple500};
  padding: 0 0;
  background: ${({ theme }) => theme.colors.background};
  @media (max-width: 1180px) {
    padding: 0 1rem;
  }
`;
