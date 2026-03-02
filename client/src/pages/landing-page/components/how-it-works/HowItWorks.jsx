import * as S from "./HowItWorks.styles";

const showImages = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBewIi0sX7-L1QFQo0rsfF8OLbhufbEPye1QifgH73NPL3s2-4f6fyqubmElDarkPZX1zWXq3zhxh6f8yeK4QxgOnC2OU6Fnh3wGt95JT-ieBsQLiEn_KjIM-gALxDgcqmimMWsjnmPLEKvHKLNYQ2XBNtjoywjdo4AEX4cOTEM3R2vn4SIRpBpM_RzHjI4bxq_JS64CeoCenMQ3a3AxBwUqrqMKAUSuzixv9x2GjmMCP2IlPn_ODQrPKQOVN-LHraUZYxG24WjCpGl",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAv7q7CWG36SrohfQY4Zuax4GoidUFezARrdYqaROdOvnESmTn_uEp1BfBg0TAWzOr4zTbDLADu6XPHKVkXqgxlp6Ik0DN_okB6YoJYPzfnx33-Crxmk1ombiVNcZECZ_qzSe-LHOZ21n4UIB_B_4K5ih3azIGZMzoObvKAkvrnrd6iINcENR72obYDFolZXBvNQeweQCJqW-KXADcIhLPVfXNpSFST9UaL-GOhMPvR4Jh_UMIBYbW-1HpbjDgQlbp0vz-Zgn5JxXE3",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCxX2d82JiObpbGQ-FOitZRc2xti71XRK1RZHoOq4aKUchWTx460veheYvRR6LymLhEjau3QYsLaIK-Ur_6pV_i10p23_vqtr5p0W_GKDl2s7b2uIYSY879gmsHr4qkPKEXsL2HMp0czqB3TyXTSA0Oq9Hh_prNBD2CO-JpgrEXGrdOFad5tWN8nA0luImbi5pRgxpAtWpkCmp95Nn01c5G495l-pHkrg91AJdFXGBPoT9D2p-i236aXVZPAMZndkMgRX4X4jLs9P-W",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAW0AmN-Kiy_wiP75-3lDA4a2DurhU1EpV8uygiV1S2y3gF1HIhS8lr_JFJrhQY2g-n3sndenq7TBm7hi6SKmIwgYTof9rbjAZ_eo2SuwQd7pku2U1mXcokTIKybtXK5qDCy3tdZw5P3fl-ZG3uJ8zmRkq9I7C6HclT6kJcHYUnJX9X5LmF572IMbXopdb-S2FdoP0-mFuCE57p5VshRg6P3-XIWc6ddDy3JiYZbu2WE5jyP9TezCfF0TrJO6Q1xaaMSf9dizF47O76",
];

const avatarImages = {
  priya: "https://lh3.googleusercontent.com/aida-public/AB6AXuBiJyQKihqRSpUpVPP_7656ra8GqYai19nrmAbvz-NB2IcLP4iTFwH7cG5i1onJZ4IYkcdtch0Zkoidu5n0Csm7T1BvJsTtaT8orPLYVCV6MSaifRIyAw4J_mINXMRUZMvEh_GCSR9Lyvz2VbiDI6UURhF5-KTO0GVEmUC8Sg6g8_yLJF00m4unXGe_4u10miwhm5CaACQEpdstcaq1fNRzzf8YwwF8m8QIQb5B5k0M5nVtQ7YEt7o24sby5rDbdVHGFyc9C5tKSoRY",
  jane: "https://lh3.googleusercontent.com/aida-public/AB6AXuDkyZ8hA7lncnsaDAn3_R5npAmrf3OX2wwsfDs0J1Efzz1d71HmRPcF7R5QRVyP2pn_4kIGNr8y469IlSy1qihQ7mZsjt-pfuJflgRxcGHrmk92JbH5Tk9DHyzS4GTxETGiYWmoOVKmzdfcm7cseTsuQmllXLSP3cn6PkpZPo9FFNwPY44_6fA5PtQo4wmFmhMQx2u5_Jzcnwrr3pzTkZiozIYNSBHI4ssxigKSorSzPY9HEg19aLpiAw1wV1Zj4VOip1KY9OxyVKag",
  chefMike: "https://lh3.googleusercontent.com/aida-public/AB6AXuBk1oqYMK4ldyNvHu9fsvygJsMObwC_B9nT748JYWfL3lMGknYua2LBRH8ZbHlsDtDjattcm8W3hTRv8Df5LKWzWLpHEiWaPaXYhWsNa9stS1CMyg8OemRWpVbZFtDrqfIR-eczj4I4_zPrTUsehPWSpmd-9I-UH6hL_2uV1aM8CKa6lvSk6VXCwScKT8-MZbtTprHD6jIv9U8X7YPGJ2vQwIUJ8ZLchw1yziM0Xka7tW45YnOA4EbKVD6DBNg_ia_7jGISJWhRR0E_",
};

const steps = [
  {
    num: "01",
    title: "Find the shows you love",
    desc: "Search thousands of series, add them to your watchlist, mark what you've already seen, and rate as you go. Your viewing history builds automatically.",
    visual: (
      <div style={{ width: "100%" }}>
        <S.SearchBar>
          <span className="ms">search</span>
          The Bear
        </S.SearchBar>
        <S.PosterRow>
          {showImages.map((img, i) => (
            <S.PosterThumb key={i} $selected={i === 0}>
              <img src={img} alt="" />
            </S.PosterThumb>
          ))}
        </S.PosterRow>
      </div>
    ),
  },
  {
    num: "02",
    title: "Write what you actually think",
    desc: "Log a quick rating or write something longer. Episode reviews, season retrospectives — all of it lives in one place, building into a record of your relationship with television over time.",
    visual: (
      <S.ReviewCard>
        <S.ReviewHeader>
          <S.ReviewAvatar>
            <img src={avatarImages.jane} alt="" />
          </S.ReviewAvatar>
          <S.ReviewLabel>Reviewing The Bear S01E05</S.ReviewLabel>
        </S.ReviewHeader>
        <S.ReviewStars>
          <span className="ms">star</span>
          <span className="ms">star</span>
          <span className="ms">star</span>
          <span className="ms">star</span>
          <span className="ms">star</span>
        </S.ReviewStars>
        <S.ReviewText>
          The single-take episode is the best 37 minutes of television I've watched this decade. Genuinely breathless from start to finish…
        </S.ReviewText>
      </S.ReviewCard>
    ),
  },
  {
    num: "03",
    title: "Follow people, not algorithms",
    desc: "Your feed is built from the people you choose — friends, critics, strangers with excellent taste. No engagement bait. Just the opinions of people worth listening to.",
    visual: (
      <S.FollowList>
        <S.FollowItem>
          <S.FollowAvatar>
            <img src={avatarImages.priya} alt="" />
          </S.FollowAvatar>
          <S.FollowName>Priya Patel</S.FollowName>
          <S.FollowBadge>Following</S.FollowBadge>
        </S.FollowItem>
        <S.FollowItem>
          <S.FollowAvatar>
            <img src={avatarImages.jane} alt="" />
          </S.FollowAvatar>
          <S.FollowName>Jane Doe</S.FollowName>
          <S.FollowBadge>Following</S.FollowBadge>
        </S.FollowItem>
        <S.FollowItem>
          <S.FollowAvatar>
            <img src={avatarImages.chefMike} alt="" />
          </S.FollowAvatar>
          <S.FollowName>Chef Mike</S.FollowName>
          <S.FollowBadge $highlight>Critic</S.FollowBadge>
        </S.FollowItem>
      </S.FollowList>
    ),
  },
];

const HowItWorks = () => {
  return (
    <S.HowSection id="how" style={{ borderTop: "none" }}>
      <div style={{ animation: "fadeInUp 0.7s both" }}>
        <S.SectionEyebrow>How it works</S.SectionEyebrow>
        <S.SectionHeading>
          Simple to start.<br /><em>Hard to put down.</em>
        </S.SectionHeading>
      </div>

      <S.StepsContainer>
        {steps.map((step, index) => (
          <S.Step key={step.num} $delay={index > 0}>
            <S.StepNum>{step.num}</S.StepNum>
            <S.StepBody>
              <div>
                <S.StepTitle>{step.title}</S.StepTitle>
                <S.StepDesc>{step.desc}</S.StepDesc>
              </div>
              <S.StepVisual>{step.visual}</S.StepVisual>
            </S.StepBody>
          </S.Step>
        ))}
      </S.StepsContainer>
    </S.HowSection>
  );
};

export default HowItWorks;
