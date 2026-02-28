import styled from "styled-components";
import { Star } from "lucide-react";
export const Card = styled.article`
  background: ${({ theme }) => theme.surface};
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.borderStrong};
  transition: box-shadow 0.28s ease, transform 0.28s ease, border-color 0.28s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-2px);
    border-color: ${({ theme }) => theme.borderHover};
    box-shadow: ${({ theme }) => theme.cardShadow};
  }
`;

export const Media = styled.div`
  position: relative;
  overflow: hidden;
  cursor: pointer;
  aspect-ratio: 16 / 9;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    filter: ${({ theme }) => theme.imageFilter};
    transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94),
      filter 0.3s ease;
  }

  &:hover img {
    transform: scale(1.04);
    filter: ${({ theme }) => theme.imageFilterHover};
  }
`;

export const GlassOverlay = styled.div`
  position: absolute;
  inset: 0;
  padding: 24px;

  display: flex;
  flex-direction: column;
  justify-content: flex-end;

  background: linear-gradient(
    0deg,
    rgba(0, 0, 0, 0.88) 0%,
    rgba(0, 0, 0, 0.28) 52%,
    transparent 100%
  );
`;

export const Stars = styled.div`
  display: flex;
  align-items: center;
  gap: 3px;
  margin-bottom: 10px;
`;

export const Title = styled.h3`
  font-size: 28px;
  font-weight: 400;
  color: #ffffff;
  line-height: 1.1;
  letter-spacing: -0.02em;
  margin: 0 0 8px 0;
`;

export const Meta = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.5);

  .name {
    color: rgba(255, 255, 255, 0.85);
    font-weight: 600;
  }
`;

export const Body = styled.div`
  padding: 20px 24px;
`;

export const ReviewText = styled.p`
  font-size: 14px;
  line-height: 1.72;
  color: ${({ theme }) => theme.textMuted};
  margin: 0 0 18px 0;

  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-top: 16px;
  border-top: 1px solid ${({ theme }) => theme.border};
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const ActionBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;

  background: none;
  border: none;
  cursor: pointer;
  padding: 4px 0;

  font-size: 13px;
  font-weight: 500;
  color: ${({ theme }) => theme.text};
  transition: color 0.18s ease;

  &:hover {
    color: ${({ theme }) => theme.text};
  }

  svg {
    width: 20px;
    height: 20px;
  }

  b {
    font-size: 13px;
    font-weight: 500;
  }
`;

