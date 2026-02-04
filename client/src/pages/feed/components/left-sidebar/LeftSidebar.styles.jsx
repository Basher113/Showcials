import styled from "styled-components";

export const Aside = styled.aside`
  display: none;

  @media (min-width: 1024px) {
    display: flex;
    flex-direction: column;
    gap: 20px;

    position: sticky;
    top: 100px;
    height: fit-content;
  }
`;

export const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const NavItem = styled.a`
  display: flex;
  align-items: center;
  gap: 12px;

  padding: 12px 16px;
  border-radius: 16px;
  text-decoration: none;

  font-weight: ${(p) => (p.active ? 800 : 600)};
  background: ${(p) => (p.active ? "var(--primary)" : "transparent")};
  color: ${(p) => (p.active ? "white" : "var(--text-muted-dark)")};

  transition: all 0.2s ease;

  &:hover {
    background: ${(p) => (p.active ? "var(--primary)" : "rgba(127, 19, 236, 0.12)")};
    color: ${(p) => (p.active ? "white" : "var(--primary)")};
  }

  span {
    font-size: 22px;
  }

  & > i {
    color: ${(p) => (p.active ? "white" : "")}
  }
`;

export const Divider = styled.div`
  height: 1px;
  background: var(--border-dark);
  margin: 6px 16px;
`;

export const Block = styled.div`
  padding: 0 16px;
`;

export const BlockTitle = styled.h3`
  font-size: 11px;
  font-weight: 900;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--text-muted-dark);
  margin: 0 0 14px 0;
`;

export const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;
