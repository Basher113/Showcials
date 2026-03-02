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

export const WindowWrap = styled.div`
  padding: 0 48px 120px;
  display: flex;
  justify-content: center;

  @media (max-width: 900px) {
    padding-left: 24px;
    padding-right: 24px;
  }
`;

export const AppWindow = styled.div`
  width: 100%;
  max-width: 1000px;
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.borderMedium};
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.03), 0 48px 140px rgba(0, 0, 0, 0.85);
  animation: ${fadeInUp} 0.7s 0.2s both;
`;

export const WinBar = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 13px 18px;
  background: ${({ theme }) => theme.surface2};
  border-bottom: 1px solid ${({ theme }) => theme.borderMedium};
`;

export const WinDot = styled.div`
  width: 11px;
  height: 11px;
  border-radius: 50%;

  &:nth-child(1) {
    background: rgba(255, 94, 87, 0.65);
  }
  &:nth-child(2) {
    background: rgba(255, 188, 46, 0.65);
  }
  &:nth-child(3) {
    background: rgba(40, 200, 64, 0.65);
  }
`;

export const WinUrl = styled.div`
  flex: 1;
  height: 24px;
  border-radius: 6px;
  background: ${({ theme }) => theme.surface3};
  border: 1px solid ${({ theme }) => theme.border};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  color: ${({ theme }) => theme.textMuted};
  max-width: 280px;
  margin: 0 auto;
`;

export const WinBody = styled.div`
  display: grid;
  grid-template-columns: 200px 1fr 190px;
  height: 440px;
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const WinSide = styled.div`
  border-right: 1px solid ${({ theme }) => theme.borderMedium};
  padding: 16px 12px;

  @media (max-width: 900px) {
    display: none;
  }
`;

export const Wni = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 7px;
  font-size: 12px;
  font-weight: 500;
  color: ${({ theme, $active }) => $active ? theme.text : theme.textSub};
  background: ${({ theme, $active }) => $active ? theme.surface2 : 'transparent'};
  font-weight: ${({ $active }) => $active ? 600 : 500};

  .ms {
    font-size: 16px;
  }
`;

export const WinFeed = styled.div`
  padding: 16px;
  overflow: hidden;
`;

export const Wfi = styled.div`
  background: ${({ theme }) => theme.surface2};
  border: 1px solid ${({ theme }) => theme.borderMedium};
  border-radius: 9px;
  padding: 13px;
  margin-bottom: 9px;

  ${({ $dimmed }) => $dimmed && `
    opacity: 0.55;
  `}
`;

export const WfiHead = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 9px;
`;

export const Wfa = styled.div`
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

export const Wfn = styled.span`
  font-size: 11.5px;
  font-weight: 600;
  color: ${({ theme }) => theme.text};
`;

export const Wft = styled.span`
  font-size: 10px;
  color: ${({ theme }) => theme.textMuted};
  margin-left: auto;
`;

export const Wfr = styled.div`
  display: flex;
  gap: 7px;
`;

export const Wfp = styled.div`
  width: 30px;
  height: 43px;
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

export const Wfsn = styled.p`
  font-size: 11.5px;
  font-weight: 600;
  color: ${({ theme }) => theme.text};
  margin-bottom: 3px;
`;

export const Wfst = styled.div`
  display: flex;
  gap: 1px;

  .ms {
    font-size: 11px;
    color: ${({ theme }) => theme.text};
    font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
  }

  .e {
    color: ${({ theme }) => theme.textMuted};
    font-variation-settings: 'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 24;
  }
`;

export const Wftxt = styled.p`
  font-size: 10.5px;
  color: ${({ theme }) => theme.textSub};
  line-height: 1.5;
  margin-top: 3px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const WinRight = styled.div`
  border-left: 1px solid ${({ theme }) => theme.borderMedium};
  padding: 16px 13px;

  @media (max-width: 900px) {
    display: none;
  }
`;

export const Wrl = styled.p`
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.textMuted};
  margin-bottom: 12px;
`;

export const Wtr = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 9px;
`;

export const Wtrn = styled.span`
  font-family: ${({ theme }) => theme.serif};
  font-size: 16px;
  color: ${({ theme }) => theme.textMuted};
  width: 18px;
  flex-shrink: 0;
`;

export const Wtrp = styled.div`
  width: 28px;
  height: 40px;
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

export const WtriName = styled.p`
  font-size: 11px;
  font-weight: 600;
  color: ${({ theme }) => theme.text};
`;

export const WtriM = styled.p`
  font-size: 9.5px;
  color: ${({ theme }) => theme.textMuted};
`;
