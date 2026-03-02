import styled from "styled-components";

export const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 200;
  height: 66px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 52px;
  transition: background 0.35s, border-color 0.35s;
  
  ${({ $scrolled, theme }) => $scrolled && `
    background: rgba(12, 12, 12, 0.92);
    backdrop-filter: blur(22px);
    border-bottom: 1px solid ${theme.borderMedium};
  `}
  
  @media (max-width: 900px) {
    padding: 0 24px;
  }
`;

export const LogoLink = styled.a`
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: ${({ theme }) => theme.text};
`;

export const LogoSvg = styled.svg`
  width: 26px;
  height: 26px;
  color: ${({ theme }) => theme.text};
`;

export const LogoWord = styled.span`
  font-family: ${({ theme }) => theme.serif};
  font-size: 21px;
  letter-spacing: -0.02em;
`;

export const NavLinks = styled.div`
  display: flex;
  gap: 30px;
  
  @media (max-width: 900px) {
    display: none;
  }
`;

export const NavLink = styled.a`
  font-size: 13px;
  font-weight: 500;
  color: ${({ theme }) => theme.textSub};
  text-decoration: none;
  transition: color 0.18s;
  
  &:hover {
    color: ${({ theme }) => theme.text};
  }
`;

export const NavCta = styled.a`
  height: 38px;
  padding: 0 20px;
  border-radius: 9px;
  background: ${({ theme }) => theme.text};
  color: ${({ theme }) => theme.bg};
  border: 1.5px solid ${({ theme }) => theme.text};
  font-family: ${({ theme }) => theme.sans};
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  display: flex;
  align-items: center;
  transition: background 0.2s, color 0.2s;
  letter-spacing: -0.01em;
  
  &:hover {
    background: transparent;
    color: ${({ theme }) => theme.text};
  }
`;
