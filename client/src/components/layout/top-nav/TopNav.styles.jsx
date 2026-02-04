import styled from "styled-components";

export const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 50;

  width: 100%;
  border-bottom: 1px solid var(--border-dark);
  backdrop-filter: blur(14px);

  background: rgba(10, 10, 10, 0.8);
  padding: 12px 16px;

  @media (prefers-color-scheme: dark) {
    background: rgba(10, 10, 10, 0.8);
  }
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
  color: var(--primary);

  h2 {
    font-size: 20px;
    font-weight: 800;
    letter-spacing: -0.02em;
    color: var(--text-dark);
  }
`;

export const BrandIcon = styled.div`
  width: 32px;
  height: 32px;
`;

export const Left = styled.div`
  display: flex;
  align-items: center;
  gap: 28px;
`;

export const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

export const SearchContainer = styled.div`
    min-width: 320px;

    @media (max-width: 1024px) {
        display: none;
    }
`
