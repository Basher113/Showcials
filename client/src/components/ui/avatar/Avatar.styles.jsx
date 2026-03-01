import styled, {css} from "styled-components";

const sizeStyles = {
  xs: css`
    width: 1.25rem;
    height: 1.25rem;
    font-size: 0.625rem;
  `,
  sm: css`
    width: 1.5rem;
    height: 1.5rem;
    font-size: 0.75rem;
  `,
  md: css`
    width: 2rem;
    height: 2rem;
    font-size: 0.875rem;
  `,
  lg: css`
    width: 2.5rem;
    height: 2.5rem;
    font-size: 0.875rem;
  `,
  xl: css`
    width: 3rem;
    height: 3rem;
    font-size: 1rem;
  `,
};

export const AvatarWrap = styled.div`
  ${({ $size }) => sizeStyles[$size] || sizeStyles.md}
  border-radius: 999px;
  border: 2px solid var(--primary);
  overflow: hidden;
  cursor: pointer;
`;

export const AvatarImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;
