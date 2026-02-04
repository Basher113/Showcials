import styled from "styled-components";

export const TabsWrap = styled.div`
  width: 100%;
`;

export const TabsRow = styled.div`
  display: flex;
  gap: 28px;
  overflow-x: auto;
  padding: 0 8px;
  border-bottom: 1px solid var(--border-dark);

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const Tab = styled.button`
  border: none;
  background: transparent;
  cursor: pointer;

  padding: 10px 0 14px;
  white-space: nowrap;

  font-weight: 800;
  font-size: 14px;
  color: ${(p) => (p.active ? "var(--text-dark)" : "var(--text-muted-dark)")};

  border-bottom: 3px solid ${(p) => (p.active ? "var(--primary)" : "transparent")};

  transition: all 0.2s ease;

  &:hover {
    color: var(--primary);
  }
`;
