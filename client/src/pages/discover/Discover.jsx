import  {  useState, useEffect } from "react";
import { Flame } from "lucide-react";

import Button from "../../components/ui/button/Button";
import SearchInput from "../../components/ui/search-input/SearchInput";
import { getTrendingShows } from "../../api/show/show.api";
import { 
  Wrapper,
  ChipsRow,
  Chip,
  ContentGrid,
  Main,
  Sidebar,
  SectionHeader,
  Badge,
  ShowsGrid,
  ShowCard,
  CardBody,
  Title,
  Meta,
  Dot,
  SidebarTitle,
  PeopleList,
  PersonRow,
  PersonLeft,
  Avatar,
  PersonInfo,
  PersonName,
  PersonWatching,
  SearchContainer,
   
 } from "./Discover.styles";

const GENRES = [
  "All Genres",
  "Sci-Fi",
  "Drama",
  "Comedy",
  "Action",
  "Horror",
  "Documentary",
  "Fantasy",
  "Thriller",
];

const TRENDING_SHOWS = [
  {
    id: 1,
    title: "The Last of Us",
    metaLeft: "2023",
    metaRight: "HBO Original",
    badge: "HOT",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAqmPFFHiP3FUZsDqpHIugKxFF5EjA3jx5cSXv2F-BW2LKR22pvSQzKOzqkXAEpkyq_CxSdTAprTyq9qMYLWGp2tIumj2nEA0LJDL69cxoSbXuL9VdyUhwKkZw_5Sc-LruzQuM_j9m65Gqx09IaA67yxN-M16iWy5X_iXbDujkbJwpO6soRp-qssFBCTqi-uPG4cGXMCSSGVpH3pgAHzlUF_WjnwCK1jByrNOE4S6n1pvEe8w9lBjMDyQAX1vH_ddY2HNH28rbbMz8H",
  },
  {
    id: 2,
    title: "Succession",
    metaLeft: "2018-2023",
    metaRight: "Drama",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDggOvdlVtAcQbm1d5yd9n2tTY8FsTCwmn7Ydlj9cn_SvOKgsJLCKRXqjX83mzgYGG5EL-fxKXfvno0hSMxrVg1pMUFEs5yT0GfccWRDGYE83jI-OzqdcvA9DN3tfPs--oaT4qzQKOOQZPtxhT82YJREKOqiJc8jS1rdAAzLXW21JE51TlbYKvDoRULPtL-L8A1EGT6sHR3O3ciqQI-YV1iO9EIbusFjkL3qMLxMXqsCfJf0SykRARNVxsHW6Z5zO1zRma2EZZwI84b",
  },
  {
    id: 3,
    title: "The Bear",
    metaLeft: "2022",
    metaRight: "Comedy/Drama",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBgEqmXcLXFjx8J7CpNKh0B95AwbOEhyu24kzqVIQoZeIMo2JP4UcXT8HZ5H5Qs813tSScFXCH3Cw4s2RbaI66KZPZ6gwB74Z8PVBk6U6DiNAZe9X1uOSK8qvkk6u3i1qNrQC1ideVYofjdRp5lS5ca_dRndPv_vKVas2RWaZsCVhadLbVGyZjgkof_afNMgS09ToAhuIIfvTNizqOfkmrEheYqvFgXJH98FmqoFSA7mMSLUjw8kHUuXE1xFzN9mz3swT6scpBJDlh1",
  },
  {
    id: 4,
    title: "Stranger Things",
    metaLeft: "2016",
    metaRight: "Sci-Fi",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCcVdO4BeXMqURuGyhjW9t-yVpBu2WEaYTgIkWkZVYefh1sl8h3hCcK7V3peZByIm8DCBElrrH2fwllFHtFqly6Do1yBogby7z-jlITmpauhxmVxobhNhpS5WmFKgPIsFEBjldSyQLGkSxyIoz745_RhZQM0L9IQu7xuFYt1qE_cZjHrbGWfBYNvYnP3et0ptRsVTfkPVLuYAm9zN9f-1Obs_nS_DrHMWjHT7aJF-JsIwh-FoMWrU6hDCFglb8bpVDTl5oDwcacp06C",
  },
  {
    id: 5,
    title: "The White Lotus",
    metaLeft: "2021",
    metaRight: "Anthology",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAi64XtH4eVQU97qew7Y5KSqBPaRRr6ytFR65PjhmKn_k0VPJnFPJ8lzgZnt_EYM45sfN3Pl9bgvUXVtgkzf7-HK_7VJ_Fj_YC7tImA7Zrrp4bmEbvKFYiczObPnih1lU8nG5shPfIsAQo61kPbreIPHI4gK14SPzVnK5uuv4ws9PsghufoxYGSEjUG6x5okODxR_RR_KwLoN9hnw5soF0qUNPpqcFByde5q3mARscIsKdKWGizTfK7ubbT34RNkigLtkPsKusUcC0L",
  },
  {
    id: 6,
    title: "Beef",
    metaLeft: "2023",
    metaRight: "Dramedy",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCnkv_LQZE-Qr6cUIUjUUAdRealGfBfCYYmncJ9fNak80LVn6lZ38bokyeWdbjyZGy4jFgDphyFye4xtEJu43ytoiIru8x4wLr4anZH_lQeuCNGBJPw-aAOBL5DX1F7rpNUrfxs7eWWbWhyYIBlGf-OojpE7dhc4Xy6F6tnk7D19roxEap6-pt2OFC8U_wRVdQUDbtneE0UOdVVTCInxZjcZ1H970IvctdxmisSaDFBO3QIDOotfighmLeCOGvD7pJKi_Ke0iIH_KUH",
  },
];

const PEOPLE = [
  {
    id: 1,
    name: "Sarah Miller",
    watching: "The Bear",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDwz-IVh5ydbE0Pc4IZsDiXAQowubCxHB827x9vZU7JcYfVkKtEwwwUWMMZuw7Wnh_xRHI1W-0azOa9FCn5ZqB34Pp-mNe2zkW6IRq7LnTMv1Q3HrC9wS8xgB5YCihyuBzU2yPZpQxF9q1_cZroKNRFMX4uMP6p-c7G_o4MY-NFpGm_O1sXg-FXQ7mz_83IBvVC4FMqIPQEoopNDKu2zd3j2rEfAko7MxPAWaMjtE0B2euvVnc8VYPxwGLluTO5EphfioSHKhkYa1vV",
    following: false,
  },
  {
    id: 2,
    name: "Marcus Chen",
    watching: "Succession",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCoOhRg6Vy6jyDUFeU5Pfxpoa2DVWx6E8b_uKFS3vZPzL215wKl0WhLH586U2lgRR5ZdXVjpaqJXXUVBruEbz6QG_oKrUAUM2xUclC2pDhbtG1ZLBdj_dpOaJS2JREIyEjnmon5OrnQYDuxY-NqONdi8jrAO-QEpghLL1QT5Fvv44hF_wJJyQTPZy5qkxIgNQcAsY3Zh-Im71t8kzcfDtIUqSxBuCAnXGvQUiWNDZajg055Tfo4hSNgcwZ6OideUgaBxrrOtNwjsQ8E",
    following: false,
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    watching: "Silo",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBQkbIpPUqvb3DUmravUA6QbTLFmvDsS3YZVFo6-u8v47agdTD-qYYZIpt8hit-vuhSB8MjF0rVubVIBGK9KGwK4-a2fJ4PK8dVgKi5ovVqlrZUS6SxqyQu8xt4qmKUVQLTcx-S3Zytp1ExF2Pn3zUJ9t0ahKIA3iloemoJedNCVk8hB9ajauOUWIrYEGTu-19LsXicJJSBz5TTacc8y-n4RRu1_Jgb0i691w58ebkyExCAvAO3lnl19KDBWzqUaCpH3_X57c2M_KDv",
    following: true,
  },
];


export default function Discover() {
  const [activeGenre, setActiveGenre] = useState("All Genres");
  const [people, setPeople] = useState(PEOPLE);
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTrendingShows = async () => {
      try {
        setLoading(true);
        const response = await getTrendingShows('week');
        if (response.success) {
          setShows(response.data);
        }
      } catch (err) {
        setError('Failed to load trending shows');
        console.error('Error fetching trending shows:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTrendingShows();
  }, []);

  const toggleFollow = (id) => {
    setPeople((prev) =>
      prev.map((p) => (p.id === id ? { ...p, following: !p.following } : p))
    );
  };

  return (
    <Wrapper>
      <SearchContainer>
        <SearchInput placeholder="Search for shows or actors..."/>
      </SearchContainer>
      
      {/* GENRE CHIPS */}
      <ChipsRow>
        {GENRES.map((g) => (
          <Chip
            key={g}
            $active={activeGenre === g}
            onClick={() => setActiveGenre(g)}
          >
            {g}
          </Chip>
        ))}
      </ChipsRow>

      <ContentGrid>
        {/* LEFT: TRENDING SHOWS */}
        <Main>
          <SectionHeader>
            <h2>Trending Shows</h2>
            <a href="#">View All</a>
          </SectionHeader>

          <ShowsGrid>
            {loading && <p>Loading trending shows...</p>}
            {error && <p>{error}</p>}
            {!loading && !error && shows.map((show) => (
              <ShowCard key={show.id} $img={show.posterUrl}>
                {show.popularity > 100 && (
                  <Badge>
                    <Flame size={14} />
                    HOT
                  </Badge>
                )}

                <CardBody>
                  <Title>{show.title}</Title>
                  <Meta>
                    <span>{show.releaseYear || 'TBA'}</span>
                    <Dot />
                    <span>★ {show.voteAverage?.toFixed(1)}</span>
                  </Meta>
                </CardBody>
              </ShowCard>
            ))}
          </ShowsGrid>
        </Main>

        {/* RIGHT: PEOPLE TO FOLLOW */}
        <Sidebar>
          <SidebarTitle>People to Follow</SidebarTitle>

          <PeopleList>
            {people.map((p) => (
              <PersonRow key={p.id}>
                <PersonLeft>
                  <Avatar $img={p.avatar} />
                  <PersonInfo>
                    <PersonName>{p.name}</PersonName>
                    <PersonWatching>WATCHING: {p.watching}</PersonWatching>
                  </PersonInfo>
                </PersonLeft>

                {p.following ? (
                  <Button
                    variant="secondary"
                    size="sm"
                    style={{
                      background: "#302839",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "white",
                    }}
                    onClick={() => toggleFollow(p.id)}
                  >
                    Following
                  </Button>
                ) : (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => toggleFollow(p.id)}
                  >
                    Follow
                  </Button>
                )}
              </PersonRow>
            ))}
          </PeopleList>

        </Sidebar>
      </ContentGrid>
    </Wrapper>
  );
}

