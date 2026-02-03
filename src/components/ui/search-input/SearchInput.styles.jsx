import styled from "styled-components";

export const SearchWrap = styled.div`
  width: 100%;
  height: 40px;
  max-width: 420px;
  border-radius: 12px;
  overflow: hidden;

  display: flex;
  align-items: stretch;

  border: 1px solid transparent;
  transition: border 0.2s ease;

  &:focus-within {
    border-color: var(--primary);
  }
`;

export const SearchIcon = styled.div`
  width: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--surface-2-dark);
  color: var(--text-muted);

  span {
    font-size: 22px;
  }
`;

export const SearchField = styled.input`
  flex: 1;
  border: none;
  outline: none;
  padding: 0 14px 0 8px;
  background: var(--surface-2-dark);
  color: var(--text-dark);
  font-size: 14px;

  &::placeholder {
    color: var(--text-muted-dark);
  }
`;
