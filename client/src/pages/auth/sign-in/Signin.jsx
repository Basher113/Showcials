import { useState } from "react";
import { Film, Eye, EyeOff, Mail, Lock, Apple } from "lucide-react";
import Button from "../../../components/ui/button/Button";

import {
  BrandRow,
  BrandIcon,
  BrandTitle,
  Field,
  Label,
  InputWrap,
  IconLeft,
  Input,
  PasswordToggle,
  Divider,
  DividerLine,
  DividerText,
  SocialGrid,
  SocialBtn,
} from "../Shared.styles";

import {
  Left,
  CollageBg,
  CollageGradient,
  LeftInner,
  Hero,
  HeroTitle,
  HeroText,
  Right,
  FormWrap,
  Header,
  Title,
  Subtitle,
  Form,
  ActionsRow,
  Checkbox,
  Link,
  Footer,
  FooterLink,
} from "./Signin.styles";

const Signin = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      {/* LEFT */}
      <Left>
        <CollageBg $img="https://lh3.googleusercontent.com/aida-public/AB6AXuACmuy6TsJCb4ih1uPu1iHSfL7WnJTALjh5kVn-IRnHl4aP6VURayA58emBCWYrEV6JFHoLvR9x5XfEmKxznddzKrwN5NmMLooooy9R2CJiXp1Hn8TRcPfLIpSoKtFUi-Kf62ExTS0rlgkQq23aD-j4q1ExxLpbf7cPEzt6cfQpKjhInvGsw7HVKHp_875vOUoMmW8BlWleEagiCEd9bTZbU-6IKBHcMHobU7ZbhsXtg6AjxBhBIyNek5JR0PfFSLQVOyhA6_Vp_DYd" />
        <CollageGradient />

        <LeftInner>
          <BrandRow>
            <BrandIcon>
              <Film size={22} />
            </BrandIcon>
            <BrandTitle>Showcials</BrandTitle>
          </BrandRow>

          <Hero>
            <HeroTitle>Welcome back.</HeroTitle>
            <HeroText>
              Jump back into your favorite shows and ongoing discussions.
            </HeroText>
          </Hero>
        </LeftInner>
      </Left>

      {/* RIGHT */}
      <Right>
        <FormWrap>
          <Header>
            <Title>Sign In</Title>
            <Subtitle>Continue where you left off.</Subtitle>
          </Header>

          <Form>
            <Field>
              <Label>Email or Username</Label>
              <InputWrap>
                <IconLeft>
                  <Mail size={18} />
                </IconLeft>
                <Input $hasIcon placeholder="Enter your email"/>
              </InputWrap>
            </Field>

            <Field>
              <Label>Password</Label>
              <InputWrap>
                <IconLeft>
                  <Lock size={18} />
                </IconLeft>

                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  $hasIcon
                  $hasRight
                />

                <PasswordToggle onClick={() => setShowPassword((s) => !s)}>
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </PasswordToggle>
              </InputWrap>
            </Field>

            <ActionsRow>
              <label>
                <Checkbox type="checkbox" /> Stay logged in
              </label>
              <Link href="#">Forgot password?</Link>
            </ActionsRow>

            <Button size="lg" fullWidth>
              Sign In
            </Button>
          </Form>

          <Divider>
            <DividerText>Or sign in with</DividerText>
            <DividerLine />
          </Divider>

          <SocialGrid>
            <SocialBtn>Google</SocialBtn>
            <SocialBtn>
              <Apple size={18} /> Apple
            </SocialBtn>
          </SocialGrid>

          <Footer>
            New to Showcials?
            <FooterLink href="#">Create account</FooterLink>
          </Footer>
        </FormWrap>
      </Right>
    </>
  );
};

export default Signin;
