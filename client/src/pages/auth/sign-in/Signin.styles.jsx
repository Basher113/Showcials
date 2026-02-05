import styled from "styled-components";

export const Left = styled.div`
  flex: 1;
  position: relative;
  display: none;


  @media (min-width: 1024px) {
    display: block;
  }
`;

export const CollageBg = styled.div`
  position: absolute;
  inset: 0;
  background-image: url(${(p) => p.$img});
  background-size: cover;
  background-position: center;
`;

export const CollageGradient = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to right,
    rgba(10, 10, 10, 0.4),
    rgba(10, 10, 10, 1)
  );
`;

export const LeftInner = styled.div`
  position: relative;
  z-index: 1;
  padding: 48px;
  color: white;
`;

export const Hero = styled.div`
  margin-top: 120px;
  max-width: 420px;
`;

export const HeroTitle = styled.h2`
  font-size: 48px;
  font-weight: 800;
  line-height: 1.1;
`;

export const HeroText = styled.p`
  margin-top: 16px;
  font-size: 18px;
  color: #cbd5e1;
`;

export const Right = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  padding: 48px 24px;
`;

export const FormWrap = styled.div`
  width: 100%;
  max-width: 440px;
`;

export const Header = styled.div`
  margin-bottom: 32px;
`;

export const Title = styled.h1`
  font-size: 32px;
  font-weight: 900;
  color: var(--text-dark);
`;

export const Subtitle = styled.p`
  margin-top: 8px;
  color: var(--text-muted-dark);
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

export const ActionsRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: var(--text-muted-dark);
`;

export const Checkbox = styled.input`
  accent-color: var(--primary);
`;

export const Link = styled.a`
  color: var(--primary);
  font-weight: 600;
  font-size: 14px;
`;

export const Footer = styled.p`
  margin-top: 36px;
  text-align: center;
  font-size: 14px;
  color: var(--text-muted-dark);
`;

export const FooterLink = styled.a`
  margin-left: 6px;
  color: var(--primary);
  font-weight: 700;
`;
