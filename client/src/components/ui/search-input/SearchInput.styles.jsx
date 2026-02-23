import styled from "styled-components";

export const SearchWrap = styled.div`
  width: 100%;
  border-radius: 12px;
  overflow: hidden;

  display: flex;
  align-items: stretch;

  border: 1px solid ${({theme}) => theme.borderStrong};
  transition: border 0.2s ease;

  &:focus-within {
    border-color: var(--primary);
  }
`;

export const SearchIcon = styled.div`
  padding-left: 0.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--surface-2-dark);
  color: var(--text-muted);

`;

export const SearchField = styled.input`
  flex: 1;
  border: none;
  outline: none;
  padding: .8rem 14px .8rem 8px;
  background: var(--surface-2-dark);
  color: var(--text-dark);
  font-size: 14px;



  &::placeholder {
    color: var(--text-muted-dark);
  }
`;
