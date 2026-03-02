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

const blink = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.25; }
`;

export const HeroSection = styled.section`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 140px 48px 100px;
  position: relative;
  overflow: hidden;

  @media (max-width: 900px) {
    padding-left: 24px;
    padding-right: 24px;
  }
`;

export const HeroBg = styled.div`
  position: absolute;
  inset: -10%;
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 6px;
  transform: rotate(-5deg) scale(1.2);
  opacity: 0.11;
  pointer-events: none;
`;

export const HeroPoster = styled.div`
  aspect-ratio: 2/3;
  border-radius: 5px;
  overflow: hidden;
  background: ${({ theme }) => theme.surface2};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: grayscale(40%);
  }
`;

export const HeroRadialMask = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(ellipse 75% 90% at 50% 50%, transparent 20%, ${({ theme }) => theme.bg} 85%);
`;

export const HeroAmbientLight = styled.div`
  position: absolute;
  top: -30%;
  left: 50%;
  transform: translateX(-50%);
  width: 800px;
  height: 600px;
  pointer-events: none;
  background: radial-gradient(ellipse, rgba(232, 230, 225, 0.055) 0%, transparent 65%);
`;

export const HeroInner = styled.div`
  position: relative;
  z-index: 2;
  max-width: 900px;
`;

export const Eyebrow = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.textMuted};
  border: 1px solid ${({ theme }) => theme.borderMedium};
  border-radius: 100px;
  padding: 6px 16px;
  margin-bottom: 36px;
  background: ${({ theme }) => theme.surface};
  animation: ${fadeInUp} 0.7s 0.05s both;
`;

export const EyebrowDot = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({ theme }) => theme.textSub};
  animation: ${blink} 2.2s infinite;
`;

export const HeroH1 = styled.h1`
  font-family: ${({ theme }) => theme.serif};
  font-size: clamp(56px, 9vw, 118px);
  font-weight: 400;
  letter-spacing: -0.04em;
  line-height: 0.92;
  margin-bottom: 30px;
  animation: ${fadeInUp} 0.75s 0.15s both;

  em {
    font-style: italic;
    color: ${({ theme }) => theme.textSub};
  }
`;

export const HeroP = styled.p`
  font-size: clamp(15px, 1.8vw, 18px);
  color: ${({ theme }) => theme.textSub};
  line-height: 1.75;
  max-width: 500px;
  margin: 0 auto 48px;
  animation: ${fadeInUp} 0.75s 0.25s both;
`;

export const HeroBtns = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  animation: ${fadeInUp} 0.75s 0.35s both;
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

export const Proof = styled.div`
  margin-top: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  flex-wrap: wrap;
  animation: ${fadeInUp} 0.75s 0.45s both;
`;

export const ProofAvs = styled.div`
  display: flex;
`;

export const ProofAv = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid ${({ theme }) => theme.bg};
  margin-left: -9px;
  flex-shrink: 0;

  &:first-child {
    margin-left: 0;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

export const ProofTxt = styled.div`
  font-size: 13px;
  color: ${({ theme }) => theme.textSub};
  line-height: 1.4;

  strong {
    color: ${({ theme }) => theme.text};
  }
`;

export const ProofSep = styled.div`
  width: 1px;
  height: 30px;
  background: ${({ theme }) => theme.borderMedium};
`;

export const ProofStars = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
`;

export const PStars = styled.div`
  display: flex;
  gap: 1px;

  .ms {
    font-size: 13px;
    color: ${({ theme }) => theme.text};
    font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
  }
`;

export const ProofNote = styled.span`
  font-size: 11px;
  color: ${({ theme }) => theme.textMuted};
`;
