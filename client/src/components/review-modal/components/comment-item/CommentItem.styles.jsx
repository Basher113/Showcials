import styled from "styled-components";

export const CommentWrapper = styled.div`
  display: flex;
  gap: 8px;
`;

export const CommentBody = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const CommentBubble = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 12px;
  padding: 8px 12px;
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const CommentName = styled.span`
  font-weight: 600;
  font-size: 13px;
  color: ${({ theme }) => theme.text};
`;

export const CommentText = styled.span`
  font-size: 14px;
  color: ${({ theme }) => theme.text};
  white-space: pre-wrap;
  word-break: break-word;

  .mention {
    color: ${({ theme }) => theme.primary};
    font-weight: 500;
  }
`;

export const CommentFooter = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding-left: 4px;
`;

export const CommentTime = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.textSecondary};
`;

export const CommentAction = styled.button`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: ${({ theme }) => theme.textSecondary};
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;

  &:hover {
    color: ${({ theme }) => theme.text};
  }

  &.liked {
    color: ${({ theme }) => theme.error};
  }
`;

export const Replies = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
  padding-left: 16px;
  border-left: 2px solid ${({ theme }) => theme.border};
`;

export const Reply = styled.div`
  display: flex;
  gap: 8px;
`;

export const ReplyAvatar = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  background: ${({ theme }) => theme.border};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const ReplyBody = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const ReplyBubble = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 12px;
  padding: 6px 10px;
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const ReplyName = styled.span`
  font-weight: 600;
  font-size: 12px;
  color: ${({ theme }) => theme.text};
`;

export const ReplyText = styled.span`
  font-size: 13px;
  color: ${({ theme }) => theme.text};
  white-space: pre-wrap;
  word-break: break-word;

  .mention {
    color: ${({ theme }) => theme.primary};
    font-weight: 500;
  }
`;

export const ReplyFooter = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding-left: 4px;
`;

export const ReplyTime = styled.span`
  font-size: 11px;
  color: ${({ theme }) => theme.textSecondary};
`;
