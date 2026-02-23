import styled, { css } from "styled-components";

export const StyledButton = styled.button`
  border: none;
  outline: none;
  cursor: pointer;
  font-weight: 600;
  letter-spacing: -0.01em;
  transition: all 0.45s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  ${({ fullWidth }) =>
    fullWidth &&
    css`
      width: 100%;
    `}

  ${({ size }) =>
    size === "sm" &&
    css`
      padding: 6px 14px;
      font-size: 12.5px;
      border-radius: 8px;
    `}

  ${({ size }) =>
    (!size || size === "md") &&
    css`
      padding: 8px 20px;
      font-size: 13px;
      border-radius: 8px;
    `}

  ${({ size }) =>
    size === "lg" &&
    css`
      padding: 11px 24px;
      font-size: 15px;
      border-radius: 8px;
    `}

  /* ── Variants ── */

  ${({ variant, theme }) =>
    (!variant || variant === "primary") &&
    css`
      background: ${theme.text};
      color: ${theme.bg};
      border: 1.5px solid ${theme.text};

      &:hover {
        background: ${theme.surface2};
        color: ${theme.text};
      }
    `}

  ${({ variant, theme }) =>
    variant === "ghost" &&
    css`
      background: transparent;
      color: ${theme.textSub};
      border: 1px solid transparent;

      &:hover {
        color: ${theme.text};
      }
    `}

  ${({ variant, theme }) =>
    variant === "light" &&
    css`
      background: ${theme.surface2};
      color: ${theme.text};
      border: 1px solid ${theme.borderStrong};

      &:hover {
        background: ${theme.surface};
        border-color: ${theme.borderHover};
      }
    `}
`;