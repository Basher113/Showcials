import styled from "styled-components";

export const LandingPageWrapper = styled.div`
  min-height: 100vh;
  background: ${({ theme }) => theme.bg};
  position: relative;
`;

export const SectionDivider = styled.div`
  border-top: 1px solid ${({ theme }) => theme.borderMedium};
`;
