import styled from "styled-components";

export const Composer = styled.div`
  border-top: 1px solid ${({ theme }) => theme.border};
  padding: 12px 16px;
  background: ${({ theme }) => theme.background};

  /* Sub-components as part of Composer */
  & > span:first-child {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: ${({ theme }) => theme.textSecondary};
    margin-bottom: 8px;

    strong {
      color: ${({ theme }) => theme.text};
    }
  }
`;

export const ReplyingTo = styled.span`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: ${({ theme }) => theme.textSecondary};
  margin-bottom: 8px;

  strong {
    color: ${({ theme }) => theme.text};
  }
`;

export const Cancel = styled.button`
  font-size: 12px;
  color: ${({ theme }) => theme.primary};
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;

  &:hover {
    text-decoration: underline;
  }
`;

export const ComposerRow = styled.div`
  display: flex;
  gap: 8px;
  align-items: flex-end;
`;

export const ComposerInputWrap = styled.form`
  flex: 1;
  display: flex;
  align-items: flex-end;
  gap: 8px;
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  padding: 8px 12px;
`;

export const ComposerInput = styled.textarea`
  flex: 1;
  border: none;
  background: transparent;
  resize: none;
  font-size: 14px;
  color: ${({ theme }) => theme.text};
  outline: none;
  min-height: 20px;
  max-height: 100px;
  line-height: 1.4;

  &::placeholder {
    color: ${({ theme }) => theme.textSecondary};
  }
`;

export const ComposerSend = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: none;
  background: ${({ theme }) => theme.border};
  color: ${({ theme }) => theme.textSecondary};
  cursor: pointer;
  transition: all 0.2s;

  &.active {
    background: ${({ theme }) => theme.primary};
    color: white;
  }

  &:not(.active) {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;
