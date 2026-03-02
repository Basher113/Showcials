import styled, { keyframes } from "styled-components";

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: none;
  }
`;

export const HowSection = styled.section`
  border-top: 1px solid ${({ theme }) => theme.borderMedium};
  padding: 120px 48px;
  max-width: 1160px;
  margin: 0 auto;

  @media (max-width: 900px) {
    padding-left: 24px;
    padding-right: 24px;
  }
`;

export const SectionEyebrow = styled.span`
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.textMuted};
  display: block;
  margin-bottom: 18px;
`;

export const SectionHeading = styled.h2`
  font-family: ${({ theme }) => theme.serif};
  font-size: clamp(38px, 5.5vw, 68px);
  font-weight: 400;
  letter-spacing: -0.035em;
  line-height: 1.0;
  margin-bottom: 20px;

  em {
    font-style: italic;
    color: ${({ theme }) => theme.textSub};
  }
`;

export const StepsContainer = styled.div`
  margin-top: 72px;
`;

export const Step = styled.div`
  display: grid;
  grid-template-columns: 72px 1fr;
  gap: 36px;
  padding: 48px 0;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  align-items: start;
  transition: border-color 0.2s;
  animation: ${fadeInUp} 0.7s both;

  ${({ $delay }) => $delay && `
    animation-delay: 0.1s;
  `}

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    border-color: ${({ theme }) => theme.borderMedium};
  }

  @media (max-width: 900px) {
    grid-template-columns: 50px 1fr;
    gap: 24px;
  }
`;

export const StepNum = styled.div`
  font-family: ${({ theme }) => theme.serif};
  font-size: 44px;
  font-weight: 400;
  letter-spacing: -0.04em;
  line-height: 1;
  color: transparent;
  -webkit-text-stroke: 1px ${({ theme }) => theme.border};
  transition: -webkit-text-stroke-color 0.3s, color 0.3s;
  padding-top: 4px;

  ${Step}:hover & {
    color: ${({ theme }) => theme.textMuted};
    -webkit-text-stroke-color: ${({ theme }) => theme.textMuted};
  }
`;

export const StepBody = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 52px;
  align-items: center;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 24px;
  }
`;

export const StepTitle = styled.h3`
  font-family: ${({ theme }) => theme.serif};
  font-size: 30px;
  font-weight: 400;
  letter-spacing: -0.02em;
  margin-bottom: 12px;
  line-height: 1.1;
`;

export const StepDesc = styled.p`
  font-size: 14px;
  color: ${({ theme }) => theme.textSub};
  line-height: 1.8;
`;

export const StepVisual = styled.div`
  background: ${({ theme }) => theme.surface2};
  border: 1px solid ${({ theme }) => theme.borderMedium};
  border-radius: 11px;
  padding: 20px;
  min-height: 150px;
  display: flex;
  align-items: center;
`;

export const SearchBar = styled.div`
  background: ${({ theme }) => theme.surface3};
  border: 1px solid ${({ theme }) => theme.borderMedium};
  border-radius: 7px;
  padding: 9px 12px;
  display: flex;
  align-items: center;
  gap: 7px;
  width: 100%;
  font-size: 12px;
  color: ${({ theme }) => theme.textSub};

  .ms {
    font-size: 16px;
    color: ${({ theme }) => theme.textMuted};
  }
`;

export const PosterRow = styled.div`
  display: flex;
  gap: 6px;
  margin-top: 10px;
`;

export const PosterThumb = styled.div`
  flex: 1;
  aspect-ratio: 2/3;
  border-radius: 5px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.borderMedium};
  filter: brightness(0.7);

  ${({ $selected }) => $selected && `
    border-color: ${({ theme }) => theme.text};
    box-shadow: 0 0 0 2px rgba(232, 230, 225, 0.12);
  `}

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const ReviewCard = styled.div`
  width: 100%;
`;

export const ReviewHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 9px;
`;

export const ReviewAvatar = styled.div`
  width: 26px;
  height: 26px;
  border-radius: 50%;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.borderMedium};
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const ReviewLabel = styled.span`
  font-size: 11.5px;
  color: ${({ theme }) => theme.textSub};
`;

export const ReviewStars = styled.div`
  display: flex;
  gap: 2px;
  margin-bottom: 7px;

  .ms {
    font-size: 15px;
    color: ${({ theme }) => theme.text};
    font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
  }
`;

export const ReviewText = styled.div`
  background: ${({ theme }) => theme.surface3};
  border: 1px solid ${({ theme }) => theme.borderMedium};
  border-radius: 7px;
  padding: 9px 11px;
  font-size: 11px;
  color: ${({ theme }) => theme.textSub};
  line-height: 1.5;
  width: 100%;
`;

export const FollowList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  width: 100%;
`;

export const FollowItem = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  background: ${({ theme }) => theme.surface3};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 7px;
  padding: 8px 10px;
`;

export const FollowAvatar = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.border};
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const FollowName = styled.span`
  font-size: 11.5px;
  font-weight: 600;
  color: ${({ theme }) => theme.text};
  flex: 1;
`;

export const FollowBadge = styled.span`
  font-size: 9.5px;
  color: ${({ theme }) => theme.textMuted};
  background: ${({ theme }) => theme.surface2};
  padding: 2px 7px;
  border-radius: 100px;
  border: 1px solid ${({ theme }) => theme.border};

  ${({ $highlight }) => $highlight && `
    color: ${({ theme }) => theme.textSub};
  `}
`;
