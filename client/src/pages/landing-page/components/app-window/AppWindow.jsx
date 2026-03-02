import * as S from "./AppWindow.styles";

const showImages = {
  theBear: "https://lh3.googleusercontent.com/aida-public/AB6AXuBewIi0sX7-L1QFQo0rsfF8OLbhufbEPye1QifgH73NPL3s2-4f6fyqubmElDarkPZX1zWXq3zhxh6f8yeK4QxgOnC2OU6Fnh3wGt95JT-ieBsQLiEn_KjIM-gALxDgcqmimMWsjnmPLEKvHKLNYQ2XBNtjoywjdo4AEX4cOTEM3R2vn4SIRpBpM_RzHjI4bxq_JS64CeoCenMQ3a3AxBwUqrqMKAUSuzixv9x2GjmMCP2IlPn_ODQrPKQOVN-LHraUZYxG24WjCpGl",
  succession: "https://lh3.googleusercontent.com/aida-public/AB6AXuAv7q7CWG36SrohfQY4Zuax4GoidUFezARrdYqaROdOvnESmTn_uEp1BfBg0TAWzOr4zTbDLADu6XPHKVkXqgxlp6Ik0DN_okB6YoJYPzfnx33-Crxmk1ombiVNcZECZ_qzSe-LHOZ21n4UIB_B_4K5ih3azIGZMzoObvKAkvrnrd6iINcENR72obYDFolZXBvNQeweQCJqW-KXADcIhLPVfXNpSFST9UaL-GOhMPvR4Jh_UMIBYbW-1HpbjDgQlbp0vz-Zgn5JxXE3",
  whiteLotus: "https://lh3.googleusercontent.com/aida-public/AB6AXuCxX2d82JiObpbGQ-FOitZRc2xti71XRK1RZHoOq4aKUchWTx460veheYvRR6LymLhEjau3QYsLaIK-Ur_6pV_i10p23_vqtr5p0W_GKDl2s7b2uIYSY879gmsHr4qkPKEXsL2HMp0czqB3TyXTSA0Oq9Hh_prNBD2CO-JpgrEXGrdOFad5tWN8nA0luImbi5pRgxpAtWpkCmp95Nn01c5G495l-pHkrg91AJdFXGBPoT9D2p-i236aXVZPAMZndkMgRX4X4jLs9P-W",
};

const avatarImages = {
  jane: "https://lh3.googleusercontent.com/aida-public/AB6AXuDkyZ8hA7lncnsaDAn3_R5npAmrf3OX2wwsfDs0J1Efzz1d71HmRPcF7R5QRVyP2pn_4kIGNr8y469IlSy1qihQ7mZsjt-pfuJflgRxcGHrmk92JbH5Tk9DHyzS4GTxETGiYWmoOVKmzdfcm7cseTsuQmllXLSP3cn6PkpZPo9FFNwPY44_6fA5PtQo4wmFmhMQx2u5_Jzcnwrr3pzTkZiozIYNSBHI4ssxigKSorSzPY9HEg19aLpiAw1wV1Zj4VOip1KY9OxyVKag",
  chefMike: ".googleusercontent.com/ahttps://lh3ida-public/AB6AXuBk1oqYMK4ldyNvHu9fsvygJsMObwC_B9nT748JYWfL3lMGknYua2LBRH8ZbHlsDtDjattcm8W3hTRv8Df5LKWzWLpHEiWaPaXYhWsNa9stS1CMyg8OemRWpVbZFtDrqfIR-eczj4I4_zPrTUsehPWSpmd-9I-UH6hL_2uV1aM8CKa6lvSk6VXCwScKT8-MZbtTprHD6jIv9U8X7YPGJ2vQwIUJ8ZLchw1yziM0Xka7tW45YnOA4EbKVD6DBNg_ia_7jGISJWhRR0E_",
};

const navItems = [
  { icon: "home", label: "Home", active: true },
  { icon: "explore", label: "Discover" },
  { icon: "bookmark", label: "Watchlist" },
  { icon: "recommend", label: "For you" },
  { icon: "rate_review", label: "Reviews" },
];

const trendingShows = [
  { rank: 1, name: "The Bear", network: "FX · 2,841 reviews", image: showImages.theBear },
  { rank: 2, name: "Succession", network: "HBO · 1,204 reviews", image: showImages.succession },
  { rank: 3, name: "The White Lotus", network: "HBO · 986 reviews", image: showImages.whiteLotus },
];

const AppWindow = () => {
  return (
    <S.WindowWrap>
      <S.AppWindow>
        <S.WinBar>
          <S.WinDot />
          <S.WinDot />
          <S.WinDot />
          <S.WinUrl>showcials.app</S.WinUrl>
        </S.WinBar>
        <S.WinBody>
          <S.WinSide>
            {navItems.map((item) => (
              <S.Wni key={item.label} $active={item.active}>
                <span className="ms">{item.icon}</span>
                {item.label}
              </S.Wni>
            ))}
          </S.WinSide>
          <S.WinFeed>
            <S.Wfi>
              <S.WfiHead>
                <S.Wfa>
                  <img src={avatarImages.jane} alt="" />
                </S.Wfa>
                <S.Wfn>Jane Doe reviewed</S.Wfn>
                <S.Wft>2h ago</S.Wft>
              </S.WfiHead>
              <S.Wfr>
                <S.Wfp>
                  <img src={showImages.theBear} alt="The Bear" />
                </S.Wfp>
                <div>
                  <S.Wfsn>The Bear — S01E05</S.Wfsn>
                  <S.Wfst>
                    <span className="ms">star</span>
                    <span className="ms">star</span>
                    <span className="ms">star</span>
                    <span className="ms">star</span>
                    <span className="ms">star</span>
                  </S.Wfst>
                  <S.Wftxt>
                    The single-take episode is the best 37 minutes of television I've watched this decade. Genuinely breathless.
                  </S.Wftxt>
                </div>
              </S.Wfr>
            </S.Wfi>
            <S.Wfi $dimmed>
              <S.WfiHead>
                <S.Wfa>
                  <img src={avatarImages.chefMike} alt="" />
                </S.Wfa>
                <S.Wfn>Chef Mike added to watchlist</S.Wfn>
                <S.Wft>5h ago</S.Wft>
              </S.WfiHead>
              <S.Wfr>
                <S.Wfp>
                  <img src={showImages.succession} alt="Succession" />
                </S.Wfp>
                <div>
                  <S.Wfsn>Succession</S.Wfsn>
                  <S.Wftxt style={{ marginTop: "6px" }}>
                    Recommended by Alex Rivera and 3 others you follow.
                  </S.Wftxt>
                </div>
              </S.Wfr>
            </S.Wfi>
          </S.WinFeed>
          <S.WinRight>
            <S.Wrl>Trending this week</S.Wrl>
            {trendingShows.map((show) => (
              <S.Wtr key={show.rank}>
                <S.Wtrn>{show.rank}</S.Wtrn>
                <S.Wtrp>
                  <img src={show.image} alt={show.name} />
                </S.Wtrp>
                <div>
                  <S.WtriName>{show.name}</S.WtriName>
                  <S.WtriM>{show.network}</S.WtriM>
                </div>
              </S.Wtr>
            ))}
          </S.WinRight>
        </S.WinBody>
      </S.AppWindow>
    </S.WindowWrap>
  );
};

export default AppWindow;
