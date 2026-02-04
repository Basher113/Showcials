import styled, { css } from "styled-components";

export const StyledButton = styled.button`
  border: none;
  outline: none;
  cursor: pointer;
  font-weight: 700;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  ${(p) =>
    p.fullWidth &&
    css`
      width: 100%;
    `}

  ${(p) =>
    p.size === "sm" &&
    css`
      padding: 12px 14px;
      font-size: 13px;
      border-radius: 10px;
    `}
  
  ${(p) =>
    p.size === "lg" &&
    css`
      padding: 1rem 18px;
      font-size: 16px;
      border-radius: 10px;
    `}

  ${(p) =>
    (!p.size || p.size === "md") &&
    css`
      padding: 14px 18px;
      font-size: 14px;
      border-radius: 10px;
    `}

  ${(p) =>
    p.variant === "primary" &&
    css`
      background: var(--primary);
      color: white;

      &:hover {
        filter: brightness(1.1);
      }
    `}

  ${(p) =>
    p.variant === "ghost" &&
    css`
      background: transparent;
      color: var(--text-muted);

      &:hover {
        color: var(--primary);
      }
    `}

  ${(p) =>
    p.variant === "light" &&
    css`
      background: var(--surface-2);
      color: var(--text);

      &:hover {
        background: rgba(127, 19, 236, 0.15);
      }
    `}
`;
