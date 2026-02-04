import styled from "styled-components";

export const Card = styled.article`
  background: var(--surface-dark);
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid var(--border-dark);
  box-shadow: 0 16px 30px rgba(0, 0, 0, 0.12);
`;

export const Media = styled.div`
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  cursor: pointer;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }

  &:hover img {
    transform: scale(1.05);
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
    rgba(25, 16, 34, 0.95) 0%,
    rgba(25, 16, 34, 0.4) 60%,
    rgba(25, 16, 34, 0) 100%
  );
`;

export const Stars = styled.div`
  display: flex;
  gap: 4px;
  margin-bottom: 10px;

  span {
    font-size: 18px;
  }
`;

export const Title = styled.h3`
  font-size: 30px;
  font-weight: 900;
  color: white;
  margin: 0 0 6px 0;
`;

export const Meta = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  color: rgba(226, 232, 240, 0.85);
  font-size: 13px;

  .name {
    font-weight: 700;
    color: white;
  }
`;

export const Body = styled.div`
  padding: 24px;
`;

export const ReviewText = styled.p`
  margin: 0 0 20px 0;
  color: var(--text-muted-dark);
  line-height: 1.7;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const Footer = styled.div`
  padding-top: 16px;
  border-top: 1px solid var(--border-dark);

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`;

export const Actions = styled.div`
  display: flex;
  gap: 16px;
`;

export const ActionBtn = styled.button`
  border: none;
  background: transparent;
  cursor: pointer;

  display: inline-flex;
  align-items: center;
  gap: 8px;

  color: ${(p) => (p.active ? "var(--primary)" : "var(--text-muted-dark)")};
  transition: color 0.2s ease;

  &:hover {
    color: var(--primary);
  }

  span {
    font-size: 24px;
  }

  b {
    font-size: 13px;
  }
`;
