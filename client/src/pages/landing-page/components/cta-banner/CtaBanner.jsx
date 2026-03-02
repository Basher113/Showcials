import * as S from "./CtaBanner.styles";

const CtaBanner = () => {
  return (
    <S.CtaWrap>
      <S.CtaBox>
        <S.CtaHeading>Your viewing life deserves<br />a better home.</S.CtaHeading>
        <S.CtaText>
          Join 12,400 people already tracking, reviewing, and sharing the shows that matter to them.
        </S.CtaText>
        <S.CtaBtns>
          <S.BtnPrimary href="#">
            <span className="ms">play_circle</span>
            Get started free
          </S.BtnPrimary>
          <S.BtnGhost href="#">See what's trending</S.BtnGhost>
        </S.CtaBtns>
      </S.CtaBox>
    </S.CtaWrap>
  );
};

export default CtaBanner;
