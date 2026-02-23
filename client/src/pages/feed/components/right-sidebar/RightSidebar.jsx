
import { TrendingUp } from "lucide-react";
import {
  Aside,
  Widget,
  WidgetTitle,
  TrendingList,
  TrendingItem,
  Poster,
  TrendMeta,
  FooterLinks,
} from "./RightSidebar.styles";
import Button from "../../../../components/ui/button/Button";

const RightSidebar = () => {
  const trends = [
    {
      title: "House of the Dragon",
      reviews: "2.4k reviews today",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAjde340tKYFds_QS6ooA13xy7jHjDsEyFiGR9B51dF01Zlas0Cqt2Z9dW8GCW-sC1-xdQdvm-_0CkUXWbMDwGXwNR0ggXS8ewK9OPfIGtXfkzqHvAw2Oh4HxHEMrNvt9Kh_qYQMjt9Ae-P7AXQqq0-kjLBx7azI3FcqTAfmCr0zL84cHUhkv8Za7uFvKEBl9u5drXtMYXcLOqaarXP4bwXkQ-9BKeNfBx-bj1wlAinG36DjKyNVgETW_II9H0pGLPay3YF6WjdiZV0",
    },
    {
      title: "The White Lotus",
      reviews: "1.8k reviews today",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCxX2d82JiObpbGQ-FOitZRc2xti71XRK1RZHoOq4aKUchWTx460veheYvRR6LymLhEjau3QYsLaIK-Ur_6pV_i10p23_vqtr5p0W_GKDl2s7b2uIYSY879gmsHr4qkPKEXsL2HMp0czqB3TyXTSA0Oq9Hh_prNBD2CO-JpgrEXGrdOFad5tWN8nA0luImbi5pRgxpAtWpkCmp95Nn01c5G495l-pHkrg91AJdFXGBPoT9D2p-i236aXVZPAMZndkMgRX4X4jLs9P-W",
    },
    {
      title: "Succession",
      reviews: "1.2k reviews today",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAv7q7CWG36SrohfQY4Zuax4GoidUFezARrdYqaROdOvnESmTn_uEp1BfBg0TAWzOr4zTbDLADu6XPHKVkXqgxlp6Ik0DN_okB6YoJYPzfnx33-Crxmk1ombiVNcZECZ_qzSe-LHOZ21n4UIB_B_4K5ih3azIGZMzoObvKAkvrnrd6iINcENR72obYDFolZXBvNQeweQCJqW-KXADcIhLPVfXNpSFST9UaL-GOhMPvR4Jh_UMIBYbW-1HpbjDgQlbp0vz-Zgn5JxXE3",
    },
  ];

  return (
    <Aside>
      <Widget>
        <WidgetTitle>
          <TrendingUp />
          Trending Now
        </WidgetTitle>

        <TrendingList>
          {trends.map((t) => (
            <TrendingItem key={t.title}>
              <Poster>
                <img src={t.img} alt={t.title} />
              </Poster>
              <TrendMeta>
                <p>{t.title}</p>
                <small>{t.reviews}</small>
              </TrendMeta>
            </TrendingItem>
          ))}
        </TrendingList>

        
      </Widget>
      <Button variant="primary">View Ranking</Button>

      

      <FooterLinks>
        <a href="#">About</a>
        <a href="#">Help</a>
        <a href="#">Privacy</a>
        <a href="#">Terms</a>
        <span>© 2024 Showcials Inc.</span>
      </FooterLinks>
    </Aside>
  );
};

export default RightSidebar;
