import React, { useState } from "react";
import { Film, Eye, EyeOff, User, Mail, AtSign, Lock, Apple } from "lucide-react";

import {

  Left,
  CollageBg,
  CollageGradient,
  LeftInner,
  BrandRow,
  BrandIcon,
  BrandTitle,
  Hero,
  HeroTitle,
  HeroText,
  CommunityRow,
  Avatars,
  CommunityText,
  Right,
  MobileBrand,
  MobileBrandTitle,
  FormWrap,
  Header,
  Title,
  Subtitle,
  Form,
  Field,
  Label,
  InputWrap,
  IconLeft,
  Input,
  PasswordToggle,
  TosRow,
  Checkbox,
  TosText,
  Link,
  Divider,
  DividerLine,
  DividerText,
  SocialGrid,
  SocialBtn,
  GoogleMark,
  Footer,
  FooterLink,
} from "./Signup.styles";
import Button from "../../../components/ui/button/Button";
import Avatar from "../../../components/ui/avatar/Avatar";
const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);

  const collage =
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDRM-5xTSaQ4l2a6q0DrbBhFZmZ0sF7i1PQeAsJVa1JKkCAX6a73sQcNEHnEt0m9Eoq9DaidnSL4DPiDAOZI2LFsdEquNnU6Kbb_AzTCDL3PyD4QpI2O9Kr434vS3aa-_73488-j5-8r8znF_ESj8MfCWfx41fiU_MKtaSpUaUy7pwoBpM1wgKEtk_NOm9GtB00POgw6V9rDJcXYqRRHWxS4rnV2LR3byLmN5KnX4FH6odPQN0c9q-heDbqVbu53OyYLqx_48TqrUzG";

  const avatars = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBRWIQb-AQ2v9cC5XNcTtxpGEdyFJswZM5kWj8zppxDqFKupd5qCkLfg_qyM3maZcpZdF6Iw2E_HG_2hk6eKsThcvhNDLU5B0jmt0T1hcswXn6wJtUunKWdQKU_gE_DgEMnJM8yZpsQ-9Rn1M1JSFE3Duiq6XaW4BaIvsyFQONdJ4eM0HZd6fCBNQdMSnEMAebUbcYUaNPlDSnp0XK9dxyR_mDVDKOhQydVaeA7xpsivpdaSPNrDkQMO6XhsV92grJdeRmqSlOK__ee",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDgLJIrkwgDwXJGcJfxRcnFz9YzmclWaxImR75PtRBXx_el2NCZpUjQ5e1izdtgbOs1pn2hhA9rsSE2IaKobTwXY_k7-ml-tIGcBUaPrdFSlIvzgVJS72SiJ3dw7pEb_FiDX7BJzG81hIhIBnVbN6DJFREB1LnWkZErLpJz7PuOOjkmhzHjEo-yeuhSciGI1OsQ6bEQlkLnXAi0XZwOaM3SeiZ3jlU1RnyAKJH31vJlaeWuHAWyXgnk4hFllNUOP243RHDwZ5AjRvAJ",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuA95_LnMoRVRsZlacfts2mD1CB5oBGpux5X9TeT8OotWZkgSvDFY31bL7Pka7mZYcEwxNtSlsZoSw8IvLl0qx9nUI3CjpQAVrHpHGb1VBmYqnOsoto5N0_Ar84nBEB3CE8mQkSabvlH7_szoUy0vXO1T2NAxlI2_PetfqmlL1pgJBgfJP7WjRbmn62EljT-Eac6-gS6coczW64PElgylLVPwt__WbHvlqGCwrZQ9GUcnGMMlpVt-6zfX6dfaLN9A6UjHsNtvmfSr6ht",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: connect API
  };

  return (
      <>
        {/* LEFT */}
        <Left>
          <CollageBg $img={collage} />
          <CollageGradient />

          <LeftInner>
            <BrandRow>
              <BrandIcon>
                <Film size={22} color="#fff" />
              </BrandIcon>
              <BrandTitle>Showcials</BrandTitle>
            </BrandRow>

            <Hero>
              <HeroTitle>Your next binge-watch starts here.</HeroTitle>
              <HeroText>
                Join 2 million+ TV enthusiasts tracking their watchlists and
                discovering new favorites every day.
              </HeroText>
            </Hero>

            <CommunityRow>
              <Avatars>
                {avatars.map((img, idx) => (
                  <Avatar key={idx} $img={img} />
                ))}
              </Avatars>
              <CommunityText>Joined by the community lately</CommunityText>
            </CommunityRow>
          </LeftInner>
        </Left>

        {/* RIGHT */}
        <Right>
          <MobileBrand>
            <Film size={30} color="#7f13ec" />
            <MobileBrandTitle>Showcials</MobileBrandTitle>
          </MobileBrand>

          <FormWrap>
            <Header>
              <Title>Join Showcials Today</Title>
              <Subtitle>
                The ultimate community for TV lovers. Track, rate, and discuss
                your favorite series.
              </Subtitle>
            </Header>

            <Form onSubmit={handleSubmit}>
              {/* Full Name */}
              <Field>
                <Label>Full Name</Label>
                <InputWrap>
                  <IconLeft>
                    <User size={18} />
                  </IconLeft>
                  <Input $hasIcon placeholder="Enter your full name" />
                </InputWrap>
              </Field>

              {/* Email */}
              <Field>
                <Label>Email Address</Label>
                <InputWrap>
                  <IconLeft>
                    <Mail size={18} />
                  </IconLeft>
                  <Input type="email" $hasIcon placeholder="email@example.com" />
                </InputWrap>
              </Field>

              {/* Username */}
              <Field>
                <Label>Username</Label>
                <InputWrap>
                  <IconLeft>
                    <AtSign size={18} />
                  </IconLeft>
                  <Input $hasIcon placeholder="johndoe" />
                </InputWrap>
              </Field>

              {/* Password */}
              <Field>
                <Label>Password</Label>
                <InputWrap>
                  <IconLeft>
                    <Lock size={18} />
                  </IconLeft>

                  <Input
                    type={showPassword ? "text" : "password"}
                    $hasIcon
                    $hasRight
                    placeholder="Create a strong password"
                  />

                  <PasswordToggle
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </PasswordToggle>
                </InputWrap>
              </Field>
              
              
              {/* TOS */}
              <TosRow>
                <Checkbox id="tos" type="checkbox" />
                <TosText htmlFor="tos">
                  I agree to the <Link href="#">Terms of Service</Link> and{" "}
                  <Link href="#">Privacy Policy</Link>.
                </TosText>
              </TosRow>

              <Button size="lg" fullWidth={true} type="submit">Create Account</Button>
            </Form>

            {/* Divider */}
            <Divider>
              <DividerText>Or sign up with</DividerText>

              <DividerLine />
            </Divider>

            {/* Social */}
            <SocialGrid>
              <SocialBtn variant="light" type="button">
                <GoogleMark>G</GoogleMark>
                Google
              </SocialBtn>

              <SocialBtn type="button">
                <Apple size={18} />
                Apple
              </SocialBtn>
            </SocialGrid>

            {/* Footer */}
            <Footer>
              Already have an account?
              <FooterLink href="#">Sign In</FooterLink>
            </Footer>
          </FormWrap>
        </Right>
      </>
  );
};

export default Signup;
