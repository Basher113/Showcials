import styled from "styled-components";

export const Page = styled.div`
  min-height: 100vh;
`;

export const Main = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 16px;

  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;

  @media (min-width: 1024px) {
    grid-template-columns: 280px 1fr 280px;
  }
`;

export const FeedCol = styled.section`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;
