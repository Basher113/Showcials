import styled from "styled-components";

export const CommentsSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 18px;
`;

export const CommentsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const CommentsCount = styled.span`
  font-weight: 600;
  font-size: 14px;
  color: ${({ theme }) => theme.text};
`;


export const LoadMoreButton = styled.button`
  align-self: center;
  padding: 8px 16px;
  font-size: 13px;
  color: ${({ theme }) => theme.textSecondary};
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.border};
    color: ${({ theme }) => theme.text};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  font-size: 14px;
  color: ${({ theme }) => theme.textSecondary};
`;
