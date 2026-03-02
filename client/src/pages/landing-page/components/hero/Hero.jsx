import * as S from "./Hero.styles";

const posterUrls = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBewIi0sX7-L1QFQo0rsfF8OLbhufbEPye1QifgH73NPL3s2-4f6fyqubmElDarkPZX1zWXq3zhxh6f8yeK4QxgOnC2OU6Fnh3wGt95JT-ieBsQLiEn_KjIM-gALxDgcqmimMWsjnmPLEKvHKLNYQ2XBNtjoywjdo4AEX4cOTEM3R2vn4SIRpBpM_RzHjI4bxq_JS64CeoCenMQ3a3AxBwUqrqMKAUSuzixv9x2GjmMCP2IlPn_ODQrPKQOVN-LHraUZYxG24WjCpGl",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAv7q7CWG36SrohfQY4Zuax4GoidUFezARrdYqaROdOvnESmTn_uEp1BfBg0TAWzOr4zTbDLADu6XPHKVkXqgxlp6Ik0DN_okB6YoJYPzfnx33-Crxmk1ombiVNcZECZ_qzSe-LHOZ21n4UIB_B_4K5ih3azIGZMzoObvKAkvrnrd6iINcENR72obYDFolZXBvNQeweQCJqW-KXADcIhLPVfXNpSFST9UaL-GOhMPvR4Jh_UMIBYbW-1HpbjDgQlbp0vz-Zgn5JxXE3",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCxX2d82JiObpbGQ-FOitZRc2xti71XRK1RZHoOq4aKUchWTx460veheYvRR6LymLhEjau3QYsLaIK-Ur_6pV_i10p23_vqtr5p0W_GKDl2s7b2uIYSY879gmsHr4qkPKEXsL2HMp0czqB3TyXTSA0Oq9Hh_prNBD2CO-JpgrEXGrdOFad5tWN8nA0luImbi5pRgxpAtWpkCmp95Nn01c5G495l-pHkrg91AJdFXGBPoT9D2p-i236aXVZPAMZndkMgRX4X4jLs9P-W",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAW0AmN-Kiy_wiP75-3lDA4a2DurhU1EpV8uygiV1S2y3gF1HIhS8lr_JFJrhQY2g-n3sndenq7TBm7hi6SKmIwgYTof9rbjAZ_eo2SuwQd7pku2U1mXcokTIKybtXK5qDCy3tdZw5P3fl-ZG3uJ8zmRkq9I7C6HclT6kJcHYUnJX9X5LmF572IMbXopdb-S2FdoP0-mFuCE57p5VshRg6P3-XIWc6ddDy3JiYZbu2WE5jyP9TezCfF0TrJO6Q1xaaMSf9dizF47O76",
];

const avatarUrls = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBiJyQKihqRSpUpVPP_7656ra8GqYai19nrmAbvz-NB2IcLP4iTFwH7cG5i1onJZ4IYkcdtch0Zkoidu5n0Csm7T1BvJsTtaT8orPLYVCV6MSaifRIyAw4J_mINXMRUZMvEh_GCSR9Lyvz2VbiDI6UURhF5-KTO0GVEmUC8Sg6g8_yLJF00m4unXGe_4u10miwhm5CaACQEpdstcaq1fNRzzf8YwwF8m8QIQb5B5k0M5nVtQ7YEt7o24sby5rDbdVHGFyc9C5tKSoRY",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDkyZ8hA7lncnsaDAn3_R5npAmrf3OX2wwsfDs0J1Efzz1d71HmRPcF7R5QRVyP2pn_4kIGNr8y469IlSy1qihQ7mZsjt-pfuJflgRxcGHrmk92JbH5Tk9DHyzS4GTxETGiYWmoOVKmzdfcm7cseTsuQmllXLSP3cn6PkpZPo9FFNwPY44_6fA5PtQo4wmFmhMQx2u5_Jzcnwrr3pzTkZiozIYNSBHI4ssxigKSorSzPY9HEg19aLpiAw1wV1Zj4VOip1KY9OxyVKag",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBk1oqYMK4ldyNvHu9fsvygJsMObwC_B9nT748JYWfL3lMGknYua2LBRH8ZbHlsDtDjattcm8W3hTRv8Df5LKWzWLpHEiWaPaXYhWsNa9stS1CMyg8OemRWpVbZFtDrqfIR-eczj4I4_zPrTUsehPWSpmd-9I-UH6hL_2uV1aM8CKa6lvSk6VXCwScKT8-MZbtTprHD6jIv9U8X7YPGJ2vQwIUJ8ZLchw1yziM0Xka7tW45YnOA4EbKVD6DBNg_ia_7jGISJWhRR0E_",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuATROq_A1BCdPVu75Qx1jSgDPofTBhVjeCV77FihRNeJR4LGK_lCQiNRIn0mp26JU56Qmutb2YGLWKUn7DSjxXMvqQUlyW2UFeOmyGb9Y2eKDqS1Fm36cF5m_8ffsfOz8cST1e8i_pkSZlXZDiuFWjj5dOY42qWv__mUkz1s4QxmeOQRoDRrEQofymRP4aOv3Ce6N8BwkThYJTsDcSszTJSKv7o_xDaeWvoe_NHkQ6XRJ_AZFkm7DFROl32SvERysAYrjNJkhdRjHHd",
];

const Hero = () => {
  // Create 32 poster items for the background (4 rows of 8)
  const posters = [];
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 8; j++) {
      posters.push(posterUrls[j % posterUrls.length]);
    }
  }

  return (
    <S.HeroSection>
      {/* Background posters */}
      <S.HeroBg aria-hidden="true">
        {posters.map((url, index) => (
          <S.HeroPoster key={index}>
            <img src={url} alt="" />
          </S.HeroPoster>
        ))}
      </S.HeroBg>

      {/* Radial mask overlay */}
      <S.HeroRadialMask />
      
      {/* Ambient light */}
      <S.HeroAmbientLight />

      <S.HeroInner>
        <S.Eyebrow>
          <S.EyebrowDot />Now in beta
        </S.Eyebrow>

        <S.HeroH1>
          Watch together.<br /><em>Think together.</em>
        </S.HeroH1>

        <S.HeroP>
          Showcials is where your love of television becomes a conversation. 
          Track what you watch, write reviews that matter, and share shows 
          with the people whose taste you actually trust.
        </S.HeroP>

        <S.HeroBtns>
          <S.BtnPrimary href="#">
            <span className="ms">play_circle</span>
            Start watching
          </S.BtnPrimary>
          <S.BtnGhost href="#how">How it works</S.BtnGhost>
        </S.HeroBtns>

        <S.Proof>
          <S.ProofAvs>
            {avatarUrls.map((url, index) => (
              <S.ProofAv key={index}>
                <img src={url} alt="" />
              </S.ProofAv>
            ))}
          </S.ProofAvs>
          <S.ProofTxt>
            Joined by <strong>12,400+</strong> TV lovers in 30 days
          </S.ProofTxt>
          <S.ProofSep />
          <S.ProofStars>
            <S.PStars>
              <span className="ms">star</span>
              <span className="ms">star</span>
              <span className="ms">star</span>
              <span className="ms">star</span>
              <span className="ms">star</span>
            </S.PStars>
            <S.ProofNote>4.9 · 800+ reviews</S.ProofNote>
          </S.ProofStars>
        </S.Proof>
      </S.HeroInner>
    </S.HeroSection>
  );
};

export default Hero;
