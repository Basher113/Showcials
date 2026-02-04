import styled from "styled-components";


export const Left = styled.div`
  display: none;
  position: relative;
  overflow: hidden;

  @media (min-width: 1024px) {
    display: flex;
    width: 50%;
  }
`;

export const CollageBg = styled.div`
  position: absolute;
  inset: 0;
  background-image: url("${({ $img }) => $img}");
  background-size: cover;
  background-position: center;
  filter: grayscale(20%) brightness(0.4);
`;

export const CollageGradient = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to right,
    transparent,
    rgba(25, 16, 34, 0.2),
    rgba(25, 16, 34, 1)
  );
`;

export const LeftInner = styled.div`
  position: relative;
  z-index: 10;
  width: 100%;
  padding: 48px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

export const BrandRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  color: white;
`;

export const BrandIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: var(--primary);
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const BrandTitle = styled.h2`
  font-size: 24px;
  font-weight: 800;
  letter-spacing: -0.02em;
  margin: 0;
`;

export const Hero = styled.div`
  max-width: 420px;
`;

export const HeroTitle = styled.h1`
  color: white;
  font-size: 52px;
  font-weight: 900;
  letter-spacing: -0.03em;
  line-height: 1.05;
  margin: 0 0 18px;
`;

export const HeroText = styled.p`
  color: rgba(255, 255, 255, 0.7);
  font-size: 18px;
  line-height: 1.6;
  margin: 0;
`;

export const CommunityRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const Avatars = styled.div`
  display: flex;
  align-items: center;
`;


export const CommunityText = styled.span`
  color: rgba(255, 255, 255, 0.6);
  font-size: 13px;
  font-weight: 600;
`;


export const Right = styled.div`
  flex: 1;
  position: relative;
  overflow-y: auto;
  padding: 48px 24px;
  background: var(--surface-dark);
  @media (min-width: 1024px) {
    padding: 48px 80px;
  }

  @media (min-width: 1280px) {
    padding: 48px 128px;
  }
`;

export const MobileBrand = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 40px;

  @media (min-width: 1024px) {
    display: none;
  }
`;

export const MobileBrandTitle = styled.h2`
  margin: 0;
  font-size: 20px;
  font-weight: 900;
  letter-spacing: -0.02em;
  color: var(--surface-dark);
`;

export const FormWrap = styled.div`
  width: 100%;
  max-width: 500px;
  margin: 0 auto;

`;

export const Header = styled.div`
  margin-bottom: 40px;
`;

export const Title = styled.h2`
  margin: 0 0 10px;
  font-size: 34px;
  font-weight: 900;
  letter-spacing: -0.03em;
  color: var(--text-dark);

  @media (min-width: 1024px) {
    font-size: 40px;
  }
`;

export const Subtitle = styled.p`
  margin: 0;
  font-size: 15px;
  line-height: 1.5;
  color: var(--text-muted-dark);
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const Label = styled.label`
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text-dark);
  opacity: 0.8;
`;

export const InputWrap = styled.div`
  position: relative;
`;

export const IconLeft = styled.div`
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: #ab9db9;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Input = styled.input`
  width: 90%;
  height: 56px;
  border-radius: 12px;
  border: 1px solid var(--border-dark);
  background: var(--surface-2-dark);
  color: var(--surface);
  font-size: 16px;
  outline: none;
  transition: 0.2s ease;
  padding-left: ${({ $hasIcon }) => ($hasIcon ? "48px" : "16px")};


  &::placeholder {
    color: var(--text-muted-dark);
  }



  &:focus {
    border-color: var(--primary);    
  }
`;

export const PasswordToggle = styled.button`
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  color: var(--text-muted-dark);
  cursor: pointer;
  padding: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: 0.2s ease;

  &:hover {
    color: var(--primary);
  }
`;

export const TosRow = styled.div`
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding: 6px 0;
  width: 100%;
`;

export const Checkbox = styled.input`
  margin-top: 3px;
  width: 18px;
  height: 18px;
  accent-color: var(--primary);
`;

export const TosText = styled.label`
  font-size: 13px;
  line-height: 1.4;
  color: var(--text-muted-dark);
  width: 100%;
`;

export const Link = styled.a`
  color: var(--primary);
  font-weight: 700;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

export const Divider = styled.div`
  position: relative;
  display: flex;
  margin: 28px 0;
`;

export const DividerLine = styled.div`
  position: absolute;
  inset: 0;
  z-index: 0;
  display: flex;
  align-items: center;
  &::before {
    content: "";
    width: 100%;
    height: 1px;
    background: #d1d5db;
  }
`;

export const DividerText = styled.span`
  padding: 0 10px;
  font-size: 1rem;
  color: var(--text-dark);
  background-color: var(--border-dark);
  margin: 0 auto;
  z-index: 3;
`;

export const SocialGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
`;

export const SocialBtn = styled.button`
  height: 48px;
  border-radius: 12px;
  border: 1px solid var(--border-dark);
  background: var(--surface-2-dark);
  color: var(--text-dark);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-weight: 700;
  transition: 0.2s ease;

  &:hover {
    background: var(--surface-dark);
  }
`;

export const GoogleMark = styled.span`
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: rgba(127, 19, 236, 0.15);
  color: var(--primary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 900;
`;

export const Footer = styled.p`
  margin: 36px 0 0;
  text-align: center;
  color: #ab9db9;
  font-size: 15px;
`;

export const FooterLink = styled.a`
  margin-left: 6px;
  color: var(--primary);
  font-weight: 900;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

export const AfterForm = styled.div`
  width: 100%;
  background-color: red;
`
