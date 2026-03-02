import * as S from "./Features.styles";

const showImages = {
  theBear: "https://lh3.googleusercontent.com/aida-public/AB6AXuBewIi0sX7-L1QFQo0rsfF8OLbhufbEPye1QifgH73NPL3s2-4f6fyqubmElDarkPZX1zWXq3zhxh6f8yeK4QxgOnC2OU6Fnh3wGt95JT-ieBsQLiEn_KjIM-gALxDgcqmimMWsjnmPLEKvHKLNYQ2XBNtjoywjdo4AEX4cOTEM3R2vn4SIRpBpM_RzHjI4bxq_JS64CeoCenMQ3a3AxBwUqrqMKAUSuzixv9x2GjmMCP2IlPn_ODQrPKQOVN-LHraUZYxG24WjCpGl",
  succession: "https://lh3.googleusercontent.com/aida-public/AB6AXuAv7q7CWG36SrohfQY4Zuax4GoidUFezARrdYqaROdOvnESmTn_uEp1BfBg0TAWzOr4zTbDLADu6XPHKVkXqgxlp6Ik0DN_okB6YoJYPzfnx33-Crxmk1ombiVNcZECZ_qzSe-LHOZ21n4UIB_B_4K5ih3azIGZMzoObvKAkvrnrd6iINcENR72obYDFolZXBvNQeweQCJqW-KXADcIhLPVfXNpSFST9UaL-GOhMPvR4Jh_UMIBYbW-1HpbjDgQlbp0vz-Zgn5JxXE3",
};

const features = [
  {
    num: "01",
    icon: "bookmark_add",
    title: "Your watchlist, finally organised",
    desc: "Track every show you've watched, are watching, or want to watch. Rate by episode, mark seasons complete, and never lose track of where you left off.",
  },
  {
    num: "02",
    icon: "rate_review",
    title: "Write reviews worth reading",
    desc: "A proper writing experience for proper opinions. Review a whole series, a single season, or just the episode that changed everything. Long-form or one line. Your call.",
  },
];

const Features = () => {
  return (
    <S.FeaturesSection id="features" style={{ borderTop: "1px solid var(--border-medium)" }}>
      <S.FeaturesHead>
        <S.SectionEyebrow>Features</S.SectionEyebrow>
        <S.SectionHeading>
          Everything a TV obsessive<br /><em>actually needs</em>
        </S.SectionHeading>
        <S.SectionDesc>
          Built from the ground up for people who take their viewing seriously — and love talking about it.
        </S.SectionDesc>
      </S.FeaturesHead>

      <S.FeaturesGrid>
        {features.map((feature) => (
          <S.FeatureCard key={feature.num}>
            <S.FeatureNum>{feature.num}</S.FeatureNum>
            <S.FeatureIcon>
              <span className="ms">{feature.icon}</span>
            </S.FeatureIcon>
            <S.FeatureTitle>{feature.title}</S.FeatureTitle>
            <S.FeatureDesc>{feature.desc}</S.FeatureDesc>
          </S.FeatureCard>
        ))}

        {/* Wide feature card with visual */}
        <S.FeatureCard $wide>
          <div>
            <S.FeatureNum>03</S.FeatureNum>
            <S.FeatureIcon>
              <span className="ms">recommend</span>
            </S.FeatureIcon>
            <S.FeatureTitle>Recommend shows to people you know</S.FeatureTitle>
            <S.FeatureDesc>
              Stop sending texts that get ignored. Send a show directly to a friend with a personal note. 
              It lands in their inbox, not their DMs. And when they finally watch it, you'll know.
            </S.FeatureDesc>
          </div>
          <S.FeatureVisual>
            <div style={{ width: "100%" }}>
              <S.RecCard>
                <S.RecPoster>
                  <img src={showImages.theBear} alt="" />
                </S.RecPoster>
                <div>
                  <S.RecFrom><strong>Alex Rivera</strong> recommended to you</S.RecFrom>
                  <S.RecTitle>The Bear</S.RecTitle>
                  <S.RecMsg>"Trust me on this one. Episode 5 alone is worth your entire evening."</S.RecMsg>
                </div>
              </S.RecCard>
              <S.RecCard $dimmed>
                <S.RecPoster>
                  <img src={showImages.succession} alt="" />
                </S.RecPoster>
                <div>
                  <S.RecFrom><strong>Jane Doe</strong> recommended to you</S.RecFrom>
                  <S.RecTitle>Succession</S.RecTitle>
                  <S.RecMsg>"You have to watch this before we talk again. Seriously."</S.RecMsg>
                </div>
              </S.RecCard>
            </div>
          </S.FeatureVisual>
        </S.FeatureCard>

        <S.FeatureCard>
          <S.FeatureNum>04</S.FeatureNum>
          <S.FeatureIcon>
            <span className="ms">group</span>
          </S.FeatureIcon>
          <S.FeatureTitle>A feed of people with real taste</S.FeatureTitle>
          <S.FeatureDesc>
            Follow friends, critics, and strangers whose opinions you respect. Your feed is only as good 
            as who you follow — and it shows.
          </S.FeatureDesc>
        </S.FeatureCard>

        <S.FeatureCard>
          <S.FeatureNum>05</S.FeatureNum>
          <S.FeatureIcon>
            <span className="ms">bar_chart</span>
          </S.FeatureIcon>
          <S.FeatureTitle>Your watching life, in numbers</S.FeatureTitle>
          <S.FeatureDesc>
            How many hours spent? Most-rewatched genre? Best year in TV? Showcials tracks it all, 
            and it's always a little revealing.
          </S.FeatureDesc>
          <S.FeatureVisual style={{ marginTop: "24px", height: "auto" }}>
            <S.StatGrid>
              <S.StatCard>
                <S.StatValue>847</S.StatValue>
                <S.StatLabel>Episodes watched</S.StatLabel>
              </S.StatCard>
              <S.StatCard>
                <S.StatValue>42</S.StatValue>
                <S.StatLabel>Series completed</S.StatLabel>
              </S.StatCard>
              <S.StatCard>
                <S.StatValue>312h</S.StatValue>
                <S.StatLabel>Total watch time</S.StatLabel>
              </S.StatCard>
              <S.StatCard>
                <S.StatValue>4.3<span style={{ fontSize: "15px", color: "var(--text-sub)" }}>★</span></S.StatValue>
                <S.StatLabel>Avg. rating given</S.StatLabel>
              </S.StatCard>
            </S.StatGrid>
          </S.FeatureVisual>
        </S.FeatureCard>
      </S.FeaturesGrid>
    </S.FeaturesSection>
  );
};

export default Features;
