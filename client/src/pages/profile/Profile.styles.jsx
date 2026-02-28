import styled from "styled-components";

export const Wrapper = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 48px 40px;
  display: flex;
  flex-direction: column;
  gap: 48px;

  @media (max-width: 768px) {
    padding: 32px 20px;
    gap: 36px;
  }
`;

/* ── PROFILE HEADER ── */
export const ProfileHeader = styled.div`
  display: flex;
  gap: 32px;
  align-items: flex-start;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const AvatarWrap = styled.div`
  position: relative;
  flex-shrink: 0;
`;

export const AvatarLarge = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.borderStrong};
  background: ${({ theme }) => theme.surface};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

export const AvatarEditBtn = styled.button`
  position: absolute;
  bottom: -6px;
  right: -6px;
  width: 28px;
  height: 28px;
  border-radius: 7px;
  background: ${({ theme }) => theme.surface2};
  border: 1px solid ${({ theme }) => theme.borderStrong};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: ${({ theme }) => theme.textSub};
  transition: all 0.18s ease;

  &:hover {
    color: ${({ theme }) => theme.text};
    border-color: ${({ theme }) => theme.borderHover};
  }
`;

export const ProfileInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

export const ProfileTop = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 10px;
  flex-wrap: wrap;
`;

export const ProfileName = styled.h1`
  font-family: "DM Serif Display", Georgia, serif;
  font-size: 36px;
  font-weight: 400;
  letter-spacing: -0.03em;
  line-height: 1.05;
  margin-bottom: 4px;
  color: ${({ theme }) => theme.text};
`;

export const ProfileHandle = styled.p`
  font-size: 13.5px;
  color: ${({ theme }) => theme.textSub};
  font-weight: 500;
  margin: 0;
`;

export const ProfileActions = styled.div`
  display: flex;
  gap: 8px;
  flex-shrink: 0;
`;

export const ProfileBio = styled.p`
  font-size: 14px;
  line-height: 1.7;
  color: ${({ theme }) => theme.textSub};
  max-width: 580px;
  margin-bottom: 20px;
`;

export const ProfileStats = styled.div`
  display: flex;
  gap: 32px;
  flex-wrap: wrap;
`;

export const Stat = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const StatValue = styled.span`
  font-family: "DM Serif Display", Georgia, serif;
  font-size: 26px;
  font-weight: 400;
  letter-spacing: -0.02em;
  line-height: 1;
  color: ${({ theme }) => theme.text};
`;

export const StatLabel = styled.span`
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.textSub};
`;

/* ── STAT CARDS ── */
export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 14px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const StatCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.borderStrong};
  border-radius: 12px;
  padding: 20px;
  transition: border-color 0.25s, box-shadow 0.25s;

  &:hover {
    border-color: ${({ theme }) => theme.borderHover};
    box-shadow: ${({ theme }) => theme.cardShadow};
  }
`;

export const StatCardLabel = styled.p`
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.textSub};
  margin: 0 0 12px 0;
`;

export const StatCardRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const StatCardIcon = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: ${({ theme }) => theme.surface2};
  border: 1px solid ${({ theme }) => theme.border};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.textSub};
`;

/* ── TABS ── */
export const TabsRow = styled.div`
  display: flex;
  border-bottom: 1px solid ${({ theme }) => theme.borderStrong};
  gap: 0;
  overflow-x: auto;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const Tab = styled.button`
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 12px 0;
  margin-right: 28px;
  margin-bottom: -1px;
  background: none;
  border: none;
  cursor: pointer;
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 500;
  color: ${({ theme }) => theme.textSub};
  letter-spacing: -0.01em;
  border-bottom: 2px solid transparent;
  transition: color 0.18s, border-color 0.18s;
  white-space: nowrap;

  &:hover {
    color: ${({ theme }) => theme.text};
  }

  ${({ $active, theme }) =>
    $active &&
    `
    color: ${theme.text};
    border-bottom-color: ${theme.text};
    font-weight: 600;
  `}
`;

/* ── POSTER GRID ── */
export const PosterGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
  gap: 16px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  }
`;

export const PosterCard = styled.div`
  cursor: pointer;
`;

export const PosterThumb = styled.div`
  aspect-ratio: 2/3;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.borderStrong};
  position: relative;
  margin-bottom: 10px;
  transition: border-color 0.25s, box-shadow 0.25s, transform 0.25s;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.5s ease;
  }

  ${PosterCard}:hover & {
    border-color: ${({ theme }) => theme.borderHover};
    box-shadow: ${({ theme }) => theme.cardShadow};
    transform: translateY(-3px);

    img {
      transform: scale(1.06);
    }
  }
`;

export const PosterBadgeWrap = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, rgba(0, 0, 0, 0.8) 0%, transparent 50%);
  display: flex;
  align-items: flex-end;
  padding: 10px;
  opacity: 0;
  transition: opacity 0.25s;

  ${PosterCard}:hover & {
    opacity: 1;
  }
`;

export const PosterBadge = styled.span`
  padding: 3px 8px;
  border-radius: 5px;
  background: ${({ theme }) => theme.text};
  color: ${({ theme }) => theme.bg};
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.02em;
`;

export const PosterName = styled.p`
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  letter-spacing: -0.01em;
  margin-bottom: 3px;
`;

export const PosterTime = styled.p`
  font-size: 11.5px;
  color: ${({ theme }) => theme.textSub};
  margin: 0;
`;

/* ── REVIEWS ── */
export const ReviewsSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const ReviewsTitle = styled.h3`
  font-family: "DM Serif Display", Georgia, serif;
  font-size: 22px;
  font-weight: 400;
  letter-spacing: -0.02em;
  margin-bottom: 4px;
  color: ${({ theme }) => theme.text};
`;

export const ReviewCard = styled.div`
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.borderStrong};
  border-radius: 12px;
  padding: 22px;
  display: flex;
  gap: 20px;
  transition: border-color 0.25s, box-shadow 0.25s;

  &:hover {
    border-color: ${({ theme }) => theme.borderHover};
    box-shadow: 0 8px 40px rgba(0, 0, 0, 0.5);
  }

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const ReviewPoster = styled.div`
  width: 72px;
  height: 108px;
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;
  border: 1px solid ${({ theme }) => theme.borderStrong};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

export const ReviewBody = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const ReviewTop = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
`;

export const ReviewShow = styled.span`
  font-size: 15px;
  font-weight: 600;
  color: ${({ theme }) => theme.text};
  letter-spacing: -0.01em;
`;

export const ReviewEp = styled.span`
  font-size: 13px;
  color: ${({ theme }) => theme.textSub};
  font-weight: 400;
  margin-left: 6px;
`;

export const ReviewStars = styled.div`
  display: flex;
  gap: 2px;
  color: ${({ theme }) => theme.text};
`;

export const ReviewText = styled.p`
  font-size: 13.5px;
  line-height: 1.7;
  color: ${({ theme }) => theme.textSub};
  margin: 0;
`;

export const ReviewActions = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
  margin-top: 4px;
`;

export const ReviewActionBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 500;
  color: ${({ theme }) => theme.textMuted};
  transition: color 0.18s;

  &:hover {
    color: ${({ theme }) => theme.text};
  }
`;

export const ReviewDate = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.textMuted};
  margin-left: auto;
`;

export const LoadMoreBtn = styled.button`
  display: block;
  margin: 8px auto 0;
  background: none;
  border: 1px solid ${({ theme }) => theme.borderStrong};
  border-radius: 8px;
  padding: 9px 24px;
  font-family: inherit;
  font-size: 13px;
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

/* ── LOADING & ERROR STATES ── */
export const LoadingWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 80px 20px;
  color: ${({ theme }) => theme.textSub};

  .spinner {
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  p {
    font-size: 14px;
    margin: 0;
  }
`;

export const ErrorMessage = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 80px 20px;
  text-align: center;

  h2 {
    font-family: "DM Serif Display", Georgia, serif;
    font-size: 24px;
    font-weight: 400;
    color: ${({ theme }) => theme.text};
    margin: 0;
  }

  p {
    font-size: 14px;
    color: ${({ theme }) => theme.textSub};
    margin: 0;
  }
`;
