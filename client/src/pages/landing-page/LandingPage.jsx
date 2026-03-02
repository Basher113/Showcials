import { useEffect } from "react";
import { ThemeProvider } from "styled-components";
import { darkTheme } from "../../styles/theme";
import LandingNav from "./components/nav/LandingNav";
import Hero from "./components/hero/Hero";
import AppWindow from "./components/app-window/AppWindow";
import Features from "./components/features/Features";
import HowItWorks from "./components/how-it-works/HowItWorks";
import Faq from "./components/faq/Faq";
import CtaBanner from "./components/cta-banner/CtaBanner";
import LandingFooter from "./components/footer/LandingFooter";
import { GlobalStyles } from "../../styles/GlobalStyles";
import * as S from "./LandingPage.styles";

const LandingPage = () => {
  useEffect(() => {
    // Scroll reveal animation
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("v");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".r").forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <ThemeProvider theme={darkTheme}>
      <GlobalStyles />
      <S.LandingPageWrapper>
        <LandingNav />
        <Hero />
        <AppWindow />
        <S.SectionDivider />
        <Features />
        <S.SectionDivider />
        <HowItWorks />
        <S.SectionDivider />
        <Faq />
        <CtaBanner />
        <LandingFooter />
      </S.LandingPageWrapper>
    </ThemeProvider>
  );
};

export default LandingPage;
