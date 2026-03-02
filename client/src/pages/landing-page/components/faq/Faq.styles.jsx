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

export const FaqSection = styled.section`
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

export const FaqGrid = styled.div`
  margin-top: 72px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const FaqItem = styled.div`
  padding: 32px 36px;
  border: 1px solid ${({ theme }) => theme.border};
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s;
  animation: ${fadeInUp} 0.7s both;

  ${({ $delay, index }) => $delay && index > 0 && `
    animation-delay: 0.1s;
  `}

  &:hover {
    border-color: ${({ theme }) => theme.borderMedium};
  }

  ${({ $open, theme }) => $open && `
    border-color: ${theme.borderMedium};
    background: rgba(255, 255, 255, 0.01);
  `}
`;

export const FaqQuestion = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
`;

export const FaqQuestionText = styled.p`
  font-family: ${({ theme }) => theme.serif};
  font-size: 18px;
  font-weight: 400;
  letter-spacing: -0.01em;
  line-height: 1.3;
  color: ${({ theme }) => theme.text};
`;

export const FaqToggle = styled.button`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid ${({ theme }) => theme.borderMedium};
  background: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.textMuted};
  flex-shrink: 0;
  transition: all 0.2s;

  .ms {
    font-size: 17px;
    transition: transform 0.25s;
    ${({ $open }) => $open && `
      transform: rotate(45deg);
    `}
  }

  ${({ $open, theme }) => $open && `
    border-color: ${theme.borderStrong};
    color: ${theme.text};
  `}
`;

export const FaqAnswer = styled.div`
  font-size: 13.5px;
  color: ${({ theme }) => theme.textSub};
  line-height: 1.8;
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.35s ease, margin-top 0.35s;

  ${({ $open }) => $open && `
    max-height: 200px;
    margin-top: 14px;
  `}
`;
