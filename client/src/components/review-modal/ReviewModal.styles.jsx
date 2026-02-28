import styled from "styled-components";

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 500;
  background: rgba(0, 0, 0, 0);
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  transition: background 0.3s ease;
  padding: 24px;

  &.open {
    background: rgba(0, 0, 0, 0.75);
    backdrop-filter: blur(6px);
    pointer-events: all;
  }

  @media (max-width: 640px) {
    align-items: flex-end;
    padding: 0;
  }
`;

export const Modal = styled.div`
  width: 100%;
  max-width: 580px;
  max-height: calc(100vh - 48px);
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.borderStrong};
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  box-shadow: 0 32px 100px rgba(0, 0, 0, 0.9), 0 0 0 1px rgba(255, 255, 255, 0.06);
  overflow: hidden;
  opacity: 0;
  transform: translateY(24px) scale(0.97);
  transition: opacity 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94),
    transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);

  ${Overlay}.open & {
    opacity: 1;
    transform: translateY(0) scale(1);
  }

  @media (max-width: 640px) {
    max-width: 100%;
    border-radius: 20px 20px 0 0;
    max-height: 92vh;
    transform: translateY(100%);

    ${Overlay}.open & {
      transform: translateY(0);
    }
  }
`;

export const TopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 18px;
  border-bottom: 1px solid ${({ theme }) => theme.borderStrong};
  flex-shrink: 0;
  position: relative;

  @media (max-width: 640px) {
    &::before {
      content: "";
      position: absolute;
      top: 8px;
      left: 50%;
      transform: translateX(-50%);
      width: 36px;
      height: 4px;
      border-radius: 99px;
      background: ${({ theme }) => theme.borderStrong};
    }
  }
`;

export const TopBarTitle = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.textSub};
  letter-spacing: -0.01em;
`;

export const TopBarActions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const IconButton = styled.button`
  width: 30px;
  height: 30px;
  border-radius: 7px;
  border: 1px solid ${({ theme }) => theme.borderStrong};
  background: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.textSub};
  transition: all 0.18s;

  &:hover {
    color: ${({ theme }) => theme.text};
    border-color: ${({ theme }) => theme.borderHover};
    background: ${({ theme }) => theme.surface2};
  }
`;

export const ShareButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 12px;
  border-radius: 7px;
  border: 1px solid ${({ theme }) => theme.borderStrong};
  background: transparent;
  font-family: "DM Sans", system-ui, sans-serif;
  font-size: 12px;
  font-weight: 600;
  color: ${({ theme }) => theme.textSub};
  cursor: pointer;
  transition: all 0.18s;

  &:hover {
    color: ${({ theme }) => theme.text};
    border-color: ${({ theme }) => theme.borderHover};
    background: ${({ theme }) => theme.surface2};
  }
`;

export const ModalBody = styled.div`
  flex: 1;
  overflow-y: auto;
  min-height: 0;

  &::-webkit-scrollbar {
    width: 3px;
  }
  &::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.surface3};
    border-radius: 99px;
  }
`;

export const ShowStrip = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.surface2};
`;

export const ShowPoster = styled.div`
  width: 36px;
  height: 50px;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.borderStrong};
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

export const ShowInfo = styled.div`
  flex: 1;
`;

export const ShowName = styled.p`
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.text};
  letter-spacing: -0.01em;
`;

export const ShowMeta = styled.p`
  font-size: 11.5px;
  color: ${({ theme }) => theme.textSub};
  margin-top: 1px;
`;

export const ShowLink = styled.a`
  font-size: 12px;
  font-weight: 600;
  color: ${({ theme }) => theme.textMuted};
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 4px;
  transition: color 0.18s;
  cursor: pointer;

  &:hover {
    color: ${({ theme }) => theme.textSub};
  }
`;

export const ReviewSection = styled.div`
  padding: 20px 18px 0;
`;

export const ReviewHeader = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 14px;
`;

export const Avatar = styled.div`
  width: ${({ size }) => (size === "small" ? "32px" : "44px")};
  height: ${({ size }) => (size === "small" ? "32px" : "44px")};
  border-radius: 50%;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.borderStrong};
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

export const ReviewInfo = styled.div`
  flex: 1;
`;

export const ReviewerName = styled.p`
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.text};
  letter-spacing: -0.01em;
  margin-bottom: 4px;
`;

export const Stars = styled.div`
  display: flex;
  gap: 2px;
  margin-bottom: 3px;

  svg {
    width: 14px;
    height: 14px;
    fill: ${({ theme }) => theme.text};
    color: ${({ theme }) => theme.text};
  }

  .empty {
    fill: none;
    color: ${({ theme }) => theme.textMuted};
  }
`;

export const ReviewMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const ReviewDate = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.textMuted};
`;

export const ReviewBadge = styled.span`
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  padding: 2px 8px;
  border-radius: 100px;
  border: 1px solid ${({ theme }) => theme.borderStrong};
  color: ${({ theme }) => theme.textMuted};
`;

export const MoreButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ theme }) => theme.textMuted};
  padding: 4px;
  border-radius: 6px;
  transition: color 0.18s, background 0.18s;
  display: flex;
  align-items: center;

  &:hover {
    color: ${({ theme }) => theme.textSub};
    background: ${({ theme }) => theme.surface2};
  }
`;

export const ReviewText = styled.p`
  font-size: 14.5px;
  line-height: 1.85;
  color: ${({ theme }) => theme.textSub};
  margin-bottom: 16px;

  strong {
    color: ${({ theme }) => theme.text};
    font-weight: 600;
  }
`;

export const ReviewActions = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  padding-bottom: 18px;
  border-bottom: 1px solid ${({ theme }) => theme.borderStrong};
`;

export const ActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 5px;
  height: 32px;
  padding: 0 12px;
  border-radius: 8px;
  background: none;
  border: 1px solid transparent;
  font-family: "DM Sans", system-ui, sans-serif;
  font-size: 12.5px;
  font-weight: 600;
  color: ${({ theme }) => theme.textMuted};
  cursor: pointer;
  transition: all 0.18s;

  &:hover {
    color: ${({ theme }) => theme.textSub};
    background: ${({ theme }) => theme.surface2};
    border-color: ${({ theme }) => theme.border};
  }

  &.liked {
    color: ${({ theme }) => theme.textSub};
  }

  svg {
    width: 16px;
    height: 16px;
  }
`;

export const ActionSep = styled.div`
  width: 1px;
  height: 18px;
  background: ${({ theme }) => theme.borderStrong};
  margin: 0 4px;
`;

export const CommentsSection = styled.div`
  padding: 0 18px;
`;

export const CommentsHeader = styled.div`
  padding: 16px 0 12px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.textMuted};
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const SortButton = styled.button`
  font-size: 11.5px;
  font-weight: 600;
  color: ${({ theme }) => theme.textMuted};
  background: none;
  border: none;
  cursor: pointer;
  font-family: "DM Sans", system-ui, sans-serif;
  display: flex;
  align-items: center;
  gap: 4px;
  transition: color 0.18s;
  text-transform: none;
  letter-spacing: normal;

  &:hover {
    color: ${({ theme }) => theme.textSub};
  }

  svg {
    width: 14px;
    height: 14px;
  }
`;

export const Comment = styled.div`
  display: flex;
  gap: 10px;
  padding: 12px 0;
  border-bottom: 1px solid ${({ theme }) => theme.border};

  &:last-of-type {
    border-bottom: none;
  }
`;

export const CommentBody = styled.div`
  flex: 1;
  min-width: 0;
`;

export const CommentBubble = styled.div`
  background: ${({ theme }) => theme.surface2};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 4px 12px 12px 12px;
  padding: 10px 13px;
  margin-bottom: 6px;
`;

export const CommentName = styled.p`
  font-size: 12.5px;
  font-weight: 600;
  color: ${({ theme }) => theme.text};
  letter-spacing: -0.01em;
  margin-bottom: 3px;
`;

export const CommentText = styled.p`
  font-size: 13px;
  line-height: 1.6;
  color: ${({ theme }) => theme.textSub};
`;

export const CommentFooter = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const CommentTime = styled.span`
  font-size: 11px;
  color: ${({ theme }) => theme.textMuted};
`;

export const CommentAction = styled.button`
  font-size: 11.5px;
  font-weight: 600;
  color: ${({ theme }) => theme.textMuted};
  background: none;
  border: none;
  cursor: pointer;
  font-family: "DM Sans", system-ui, sans-serif;
  transition: color 0.18s;
  display: flex;
  align-items: center;
  gap: 3px;
  padding: 0;

  &:hover {
    color: ${({ theme }) => theme.textSub};
  }

  &.liked {
    color: ${({ theme }) => theme.textSub};
  }

  svg {
    width: 14px;
    height: 14px;
  }
`;

export const Replies = styled.div`
  margin-top: 8px;
`;

export const Reply = styled.div`
  display: flex;
  gap: 10px;
  padding: 10px 0;
  border-top: 1px solid ${({ theme }) => theme.border};
`;

export const ReplyAvatar = styled.div`
  width: 26px;
  height: 26px;
  border-radius: 50%;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.border};
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

export const ReplyBody = styled.div`
  flex: 1;
`;

export const ReplyBubble = styled.div`
  background: ${({ theme }) => theme.surface2};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 4px 10px 10px 10px;
  padding: 8px 11px;
  margin-bottom: 5px;
`;

export const ReplyName = styled.p`
  font-size: 12px;
  font-weight: 600;
  color: ${({ theme }) => theme.text};
  letter-spacing: -0.01em;
  margin-bottom: 2px;
`;

export const ReplyText = styled.p`
  font-size: 12.5px;
  line-height: 1.55;
  color: ${({ theme }) => theme.textSub};

  .mention {
    color: ${({ theme }) => theme.text};
    font-weight: 600;
  }
`;

export const ReplyFooter = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const ReplyTime = styled.span`
  font-size: 10.5px;
  color: ${({ theme }) => theme.textMuted};
`;

export const ReplyAction = styled.button`
  font-size: 11px;
  font-weight: 600;
  color: ${({ theme }) => theme.textMuted};
  background: none;
  border: none;
  cursor: pointer;
  font-family: "DM Sans", system-ui, sans-serif;
  transition: color 0.18s;
  display: flex;
  align-items: center;
  gap: 3px;
  padding: 0;

  &:hover {
    color: ${({ theme }) => theme.textSub};
  }

  svg {
    width: 13px;
    height: 13px;
  }
`;

export const LoadMoreButton = styled.button`
  width: 100%;
  height: 36px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.borderStrong};
  background: transparent;
  font-family: "DM Sans", system-ui, sans-serif;
  font-size: 12.5px;
  font-weight: 600;
  color: ${({ theme }) => theme.textSub};
  cursor: pointer;
  transition: all 0.18s;
  margin: 8px 0 16px;

  &:hover {
    color: ${({ theme }) => theme.text};
    border-color: ${({ theme }) => theme.borderHover};
    background: ${({ theme }) => theme.surface2};
  }
`;

export const Composer = styled.div`
  flex-shrink: 0;
  border-top: 1px solid ${({ theme }) => theme.borderStrong};
  padding: 12px 16px;
  background: ${({ theme }) => theme.surface};
`;

export const ReplyingTo = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 10px 8px 42px;
  font-size: 11.5px;
  color: ${({ theme }) => theme.textMuted};

  strong {
    color: ${({ theme }) => theme.textSub};
  }
`;

export const ReplyingCancel = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ theme }) => theme.textMuted};
  font-family: "DM Sans", system-ui, sans-serif;
  font-size: 11.5px;
  font-weight: 600;
  transition: color 0.18s;
  padding: 0;

  &:hover {
    color: ${({ theme }) => theme.textSub};
  }
`;

export const ComposerRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
`;

export const ComposerInputWrap = styled.div`
  flex: 1;
  display: flex;
  align-items: flex-end;
  gap: 8px;
  background: ${({ theme }) => theme.surface2};
  border: 1px solid ${({ theme }) => theme.borderStrong};
  border-radius: 22px;
  padding: 8px 6px 8px 14px;
  transition: border-color 0.2s;

  &:focus-within {
    border-color: ${({ theme }) => theme.borderHover};
  }
`;

export const ComposerInput = styled.textarea`
  flex: 1;
  background: none;
  border: none;
  outline: none;
  font-family: "DM Sans", system-ui, sans-serif;
  font-size: 13.5px;
  color: ${({ theme }) => theme.text};
  line-height: 1.5;
  resize: none;
  min-height: 22px;
  max-height: 100px;
  overflow-y: auto;

  &::placeholder {
    color: ${({ theme }) => theme.textMuted};
  }
`;

export const ComposerSend = styled.button`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${({ theme }) => theme.text};
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background 0.18s, transform 0.15s;
  opacity: 0.3;
  pointer-events: none;

  &.active {
    opacity: 1;
    pointer-events: all;
  }

  &:hover {
    transform: scale(1.08);
  }

  svg {
    width: 17px;
    height: 17px;
    color: ${({ theme }) => theme.bg};
  }
`;

export const LoadingContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  color: ${({ theme }) => theme.textMuted};
`;

export const ErrorContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  color: ${({ theme }) => theme.textSub};
`;
