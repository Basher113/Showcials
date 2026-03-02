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

export const FeaturesSection = styled.section`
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

export const SectionDesc = styled.p`
  font-size: 16px;
  color: ${({ theme }) => theme.textSub};
  line-height: 1.75;
  max-width: 500px;
`;

export const FeaturesHead = styled.div`
  margin-bottom: 72px;
  animation: ${fadeInUp} 0.7s both;
`;

export const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const FeatureCard = styled.div`
  padding: 48px;
  border: 1px solid ${({ theme }) => theme.border};
  position: relative;
  overflow: hidden;
  transition: border-color 0.25s, background 0.25s;
  animation: ${fadeInUp} 0.7s both;

  ${({ $delay }) => $delay && `
    animation-delay: 0.1s;
  `}

  &:hover {
    border-color: ${({ theme }) => theme.borderMedium};
    background: rgba(255, 255, 255, 0.012);
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.09), transparent);
    opacity: 0;
    transition: opacity 0.3s;
  }

  &:hover::before {
    opacity: 1;
  }

  ${({ $wide }) => $wide && `
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 64px;
    align-items: center;

    @media (max-width: 900px) {
      grid-template-columns: 1fr;
      gap: 28px;
    }
  `}
`;

export const FeatureNum = styled.span`
  font-family: ${({ theme }) => theme.serif};
  font-size: 12px;
  color: ${({ theme }) => theme.textMuted};
  letter-spacing: 0.04em;
  display: block;
  margin-bottom: 22px;
`;

export const FeatureIcon = styled.div`
  width: 46px;
  height: 46px;
  border-radius: 11px;
  background: ${({ theme }) => theme.surface2};
  border: 1px solid ${({ theme }) => theme.borderMedium};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 18px;

  .ms {
    font-size: 21px;
    color: ${({ theme }) => theme.textSub};
  }
`;

export const FeatureTitle = styled.h3`
  font-family: ${({ theme }) => theme.serif};
  font-size: 26px;
  font-weight: 400;
  letter-spacing: -0.02em;
  line-height: 1.1;
  margin-bottom: 12px;
`;

export const FeatureDesc = styled.p`
  font-size: 13.5px;
  color: ${({ theme }) => theme.textSub};
  line-height: 1.8;
`;

export const FeatureVisual = styled.div`
  background: ${({ theme }) => theme.surface2};
  border: 1px solid ${({ theme }) => theme.borderMedium};
  border-radius: 11px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`;

export const RecCard = styled.div`
  background: ${({ theme }) => theme.surface3};
  border: 1px solid ${({ theme }) => theme.borderMedium};
  border-radius: 9px;
  padding: 13px;
  display: flex;
  gap: 11px;
  align-items: flex-start;
  margin-bottom: 8px;
  width: 100%;

  &:last-child {
    margin-bottom: 0;
  }

  ${({ $dimmed }) => $dimmed && `
    opacity: 0.5;
  `}
`;

export const RecPoster = styled.div`
  width: 34px;
  height: 48px;
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.border};
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const RecFrom = styled.p`
  font-size: 10px;
  color: ${({ theme }) => theme.textMuted};
  margin-bottom: 2px;

  strong {
    color: ${({ theme }) => theme.textSub};
  }
`;

export const RecTitle = styled.p`
  font-size: 12px;
  font-weight: 600;
  color: ${({ theme }) => theme.text};
  margin-bottom: 3px;
`;

export const RecMsg = styled.p`
  font-size: 11px;
  color: ${({ theme }) => theme.textSub};
  line-height: 1.45;
  font-style: italic;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const StatGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 7px;
  width: 100%;
`;

export const StatCard = styled.div`
  background: ${({ theme }) => theme.surface3};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 8px;
  padding: 14px 16px;
`;

export const StatValue = styled.p`
  font-family: ${({ theme }) => theme.serif};
  font-size: 30px;
  letter-spacing: -0.03em;
  color: ${({ theme }) => theme.text};
  line-height: 1;

  span {
    font-size: 15px;
    color: ${({ theme }) => theme.textSub};
  }
`;

export const StatLabel = styled.p`
  font-size: 10.5px;
  color: ${({ theme }) => theme.textMuted};
  margin-top: 4px;
`;
