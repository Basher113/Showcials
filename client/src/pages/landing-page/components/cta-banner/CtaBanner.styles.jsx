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

export const CtaWrap = styled.div`
  padding: 0 48px 120px;
  max-width: 1160px;
  margin: 0 auto;
  animation: ${fadeInUp} 0.7s both;

  @media (max-width: 900px) {
    padding-left: 24px;
    padding-right: 24px;
  }
`;

export const CtaBox = styled.div`
  border: 1px solid ${({ theme }) => theme.borderMedium};
  border-radius: 18px;
  padding: 88px 72px;
  text-align: center;
  position: relative;
  overflow: hidden;
  background: ${({ theme }) => theme.surface};

  @media (max-width: 900px) {
    padding: 48px 28px;
  }

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: 50%;
    transform: translateX(-50%);
    width: 600px;
    height: 500px;
    pointer-events: none;
    background: radial-gradient(ellipse, rgba(232, 230, 225, 0.04) 0%, transparent 68%);
  }
`;

export const CtaHeading = styled.h2`
  font-family: ${({ theme }) => theme.serif};
  font-size: clamp(36px, 5.5vw, 68px);
  font-weight: 400;
  letter-spacing: -0.035em;
  line-height: 1.0;
  margin-bottom: 22px;
  position: relative;
`;

export const CtaText = styled.p`
  font-size: 16px;
  color: ${({ theme }) => theme.textSub};
  line-height: 1.75;
  max-width: 440px;
  margin: 0 auto 44px;
  position: relative;
`;

export const CtaBtns = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  position: relative;
`;

export const BtnPrimary = styled.a`
  height: 50px;
  padding: 0 32px;
  border-radius: 12px;
  background: ${({ theme }) => theme.text};
  color: ${({ theme }) => theme.bg};
  border: 2px solid ${({ theme }) => theme.text};
  font-family: ${({ theme }) => theme.sans};
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  transition: background 0.2s, color 0.2s;
  letter-spacing: -0.01em;

  &:hover {
    background: transparent;
    color: ${({ theme }) => theme.text};
  }

  .ms {
    font-size: 20px;
  }
`;

export const BtnGhost = styled.a`
  height: 50px;
  padding: 0 28px;
  border-radius: 12px;
  background: transparent;
  color: ${({ theme }) => theme.textSub};
  border: 1.5px solid ${({ theme }) => theme.borderMedium};
  font-family: ${({ theme }) => theme.sans};
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  transition: all 0.2s;
  letter-spacing: -0.01em;

  &:hover {
    color: ${({ theme }) => theme.text};
    border-color: ${({ theme }) => theme.borderStrong};
    background: ${({ theme }) => theme.surface};
  }
`;
