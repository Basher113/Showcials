import styled from "styled-components";

export const Aside = styled.aside`
  display: none;

  @media (min-width: 1024px) {
    display: flex;
    flex-direction: column;
    gap: 24px;

    position: sticky;
    top: 100px;
    height: fit-content;
  }
`;

export const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const NavItem = styled.a`
  display: flex;
  align-items: center;
  gap: 12px;

  padding: 10px 12px;
  border-radius: 8px;
  text-decoration: none;

  font-size: 14px;
  font-weight: ${({ active }) => (active ? 600 : 500)};
  letter-spacing: -0.01em;

  background: ${({ active, theme }) => (active ? theme.surface2 : "transparent")};
  color: ${({ active, theme }) => (active ? theme.text : theme.textSub)};

  transition: color 0.18s ease, background 0.18s ease;

  &:hover {
    background: ${({ theme }) => theme.surface2};
    color: ${({ theme }) => theme.text};
  }

  svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
  }
`;

export const Divider = styled.div`
  height: 1px;
  background: ${({ theme }) => theme.borderStrong};
`;

export const Block = styled.div`
  padding: 0 12px;
`;

export const BlockTitle = styled.h4`
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.textSub};
  margin: 0 0 12px 0;
`;

export const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

export const Tag = styled.span`
  padding: 4px 10px;
  border: 1px solid ${({ theme }) => theme.borderStrong};
  border-radius: 100px;
  font-size: 12px;
  font-weight: 500;
  color: ${({ theme }) => theme.textSub};
  cursor: pointer;
  background: ${({ theme }) => theme.surface};
  transition: color 0.18s ease, border-color 0.18s ease, background 0.18s ease;

  &:hover {
    color: ${({ theme }) => theme.text};
    border-color: ${({ theme }) => theme.borderHover};
    background: ${({ theme }) => theme.surface2};
  }
`;