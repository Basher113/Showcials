import styled from "styled-components";

export const BrandRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const BrandIcon = styled.div`
  background: var(--primary);
  padding: 8px;
  border-radius: 10px;
  display: flex;
`;

export const BrandTitle = styled.h1`
  font-size: 22px;
  font-weight: 900;
  letter-spacing: -0.04em;
  color: white;
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const Label = styled.label`
  font-size: 14px;
  font-weight: 600;
  color: var(--text-dark);
`;

export const InputWrap = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

export const IconLeft = styled.div`
  position: absolute;
  left: 14px;
  color: var(--text-muted-dark);
`;

export const Input = styled.input`
  width: 100%;
  height: 52px;
  padding: ${(p) => (p.$hasIcon ? "0 44px" : "0 16px")};
  padding-right: ${(p) => (p.$hasRight ? "44px" : undefined)};
  background: var(--surface-dark);
  border: 1px solid var(--border-dark);
  border-radius: 12px;
  color: var(--text-dark);

  &:focus {
    outline: none;
    border-color: var(--primary);
  }
`;

export const PasswordToggle = styled.button`
  position: absolute;
  right: 12px;
  background: none;
  border: none;
  color: var(--text-muted-dark);
  cursor: pointer;
`;

export const Divider = styled.div`
  position: relative;
  display: flex;
  margin: 28px 0;
`;

export const DividerLine = styled.div`
  position: absolute;
  inset: 0;
  z-index: 0;
  display: flex;
  align-items: center;
  &::before {
    content: "";
    width: 100%;
    height: 1px;
    background: #d1d5db;
  }
`;

export const DividerText = styled.span`
  padding: 0 10px;
  font-size: 1rem;
  color: var(--text-dark);
  background-color: var(--border-dark);
  margin: 0 auto;
  z-index: 3;
`;

export const SocialGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
`;

export const SocialBtn = styled.button`
  height: 52px;
  border-radius: 12px;
  border: 1px solid var(--border-dark);
  background: var(--surface-dark);
  color: var(--text-dark);
  font-weight: 700;
  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:hover {
    background: var(--surface-2-dark);
  }
`;
