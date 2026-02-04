import styled from "styled-components";

export const StyledIconButton = styled.button`
  height: 40px;
  width: 40px;
  border-radius: 10px;
  border: none;
  cursor: pointer;

  background: var(--surface-2-dark);
  color: var(--text-dark);

  display: inline-flex;
  align-items: center;
  justify-content: center;

  transition: all 0.2s ease;

  &:hover {
    background: rgba(127, 19, 236, 0.15);
  }
`;

export const Icon = styled.span`
  font-size: 24px;
`;
