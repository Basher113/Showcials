import styled from "styled-components";

export const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 50;

  width: 100%;
  border-bottom: 1px solid ${({ theme }) => theme.borderStrong};
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);

  background: ${({ theme }) => theme.headerBg};
  padding: 12px 16px;
`;

export const HeaderInner = styled.div`
  max-width: 1200px;
  margin: 0 auto;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`;

export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  h2 {
    font-size: 22px;
    font-weight: 400;
    letter-spacing: -0.02em;
    color: ${({ theme }) => theme.text};
  }
`;

export const BrandIcon = styled.div`
  width: 28px;
  height: 28px;
  color: ${({ theme }) => theme.text};
`;

export const Left = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
`;

export const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const SearchContainer = styled.div`
  flex: 1;
  max-width: 380px;
  @media (max-width: 1024px) {
    display: none;
  }
`;