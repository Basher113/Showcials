import styled from "styled-components";

export const FooterContainer = styled.footer`
  border-top: 1px solid ${({ theme }) => theme.borderMedium};
  padding: 56px 52px 40px;
  max-width: 1160px;
  margin: 0 auto;

  @media (max-width: 900px) {
    padding-left: 24px;
    padding-right: 24px;
  }
`;

export const FooterInner = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 48px;
  margin-bottom: 48px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr 1fr;
    gap: 28px;
  }
`;

export const FooterBrand = styled.div``;

export const FooterLogo = styled.a`
  display: flex;
  align-items: center;
  gap: 9px;
  text-decoration: none;
  color: ${({ theme }) => theme.text};
  margin-bottom: 14px;
`;

export const FooterLogoSvg = styled.svg`
  width: 22px;
  height: 22px;
  color: ${({ theme }) => theme.text};
`;

export const FooterLogoWord = styled.span`
  font-family: ${({ theme }) => theme.serif};
  font-size: 19px;
  letter-spacing: -0.02em;
`;

export const FooterTag = styled.p`
  font-size: 13px;
  color: ${({ theme }) => theme.textSub};
  line-height: 1.6;
  max-width: 220px;
`;

export const FooterCol = styled.div``;

export const FooterColTitle = styled.p`
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.textMuted};
  margin-bottom: 14px;
`;

export const FooterLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const FooterLink = styled.a`
  font-size: 13px;
  color: ${({ theme }) => theme.textSub};
  text-decoration: none;
  transition: color 0.18s;

  &:hover {
    color: ${({ theme }) => theme.text};
  }
`;

export const FooterBottom = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid ${({ theme }) => theme.border};
  padding-top: 26px;

  @media (max-width: 900px) {
    flex-direction: column;
    gap: 14px;
  }
`;

export const FooterCopy = styled.p`
  font-size: 11.5px;
  color: ${({ theme }) => theme.textMuted};
`;

export const FooterSocial = styled.div`
  display: flex;
  gap: 9px;
`;

export const SocialBtn = styled.a`
  width: 33px;
  height: 33px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.borderMedium};
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.textMuted};
  cursor: pointer;
  transition: all 0.18s;
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.text};
    border-color: ${({ theme }) => theme.borderStrong};
    background: ${({ theme }) => theme.surface2};
  }

  .ms {
    font-size: 15px;
  }
`;
