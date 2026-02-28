import { useState } from "react";
import { useParams } from "react-router-dom";
import { Edit2, Share2, Eye, Heart, MessageSquare, Star, Loader2 } from "lucide-react";
import Button from "../../components/ui/button/Button";
import { useUserByUsername } from "../../api/user/user.api";
import {
  Wrapper,
  ProfileHeader,
  AvatarWrap,
  AvatarLarge,
  AvatarEditBtn,
  ProfileInfo,
  ProfileTop,
  ProfileName,
  ProfileHandle,
  ProfileActions,
  ProfileBio,
  ProfileStats,
  Stat,
  StatValue,
  StatLabel,
  StatsGrid,
  StatCard,
  StatCardLabel,
  StatCardRow,
  StatCardIcon,
  TabsRow,
  Tab,
  PosterGrid,
  PosterCard,
  PosterThumb,
  PosterBadgeWrap,
  PosterBadge,
  PosterName,
  PosterTime,
  ReviewsSection,
  ReviewsTitle,
  ReviewCard,
  ReviewPoster,
  ReviewBody,
  ReviewTop,
  ReviewShow,
  ReviewEp,
  ReviewStars,
  ReviewText,
  ReviewActions,
  ReviewActionBtn,
  ReviewDate,
  LoadMoreBtn,
  LoadingWrapper,
  ErrorMessage,
} from "./Profile.styles";

const WATCHED_SHOWS = [
  {
    id: 1,
    title: "Foundation",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuABKgH_8ynvvwk1a3H4u5eUxkHl7x_wp5LlIqwFrorPA5u-FGZvZXGBces5sjVcknORTN11sCL1_eBO5PczYf3JyskvmeLZ74BDTU6MCktuHopZyfFUOXSGP90Osb99Fcga7G6_hqGzTcQBNsp-EgOxMGM_hXepLL6h9yekwS-c637mKddWHlEJVC6GgwtstmhlTAN44WFPH0TY3SvW8_pFUgX8RuEfqNebmYaV569m1xIEAFy_CasOCbBiLhfdUzbh6R5BF_n6fEsr",
    badge: "S04 E12",
    timeAgo: "2 days ago",
  },
  {
    id: 2,
    title: "The Bear",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCkfC6VQVB6-mhr6a4CEdzg4d81jSXhgjZVNvW3lRMZjUmL7sVfpMi5PrGGFPvfUUmMZPSPyMXIC85H5djygqDJ4psXNiQwDW60dwaU-SoLIolrtiIfzON8YJmmt6aNyC1P-jhgHjLmbYfxfYvdLv0j8Q1UW7URaJR4FUmfTUzOuy8KbEWFqbXIcMuVGK_hOZMV7JEqbMhi0LSbDpAGdjyEkiqBDn44DYpEP-jWq3_j3DRdkU_7sE2ySgnr6q8Qvim7hy44JQQjOWZu",
    badge: "S01 E08",
    timeAgo: "4 days ago",
  },
  {
    id: 3,
    title: "Succession",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBlLm0fiCo3MQCi9kdRWAjqNH20p0ffsAOKovbp4hnkXu4H2SEgCQwoh1ReqvZVxbplmrMhERTP2cXExcp4aGAVKDBS4idGA21rNEUSAG_o1hop9lwsRPZaP6FR3i9ql22p1jvIjVlvzg34xC0j0YGgN9Mebobi09J11dVnYIabhhtEfJtmOBqtGvA5LF3tqTPw6wEc0XWSiDTdnMQsqQtjGUeckIwwxiIBTiEqXYXphtgW3B5jguzxGvQA5ZydcWKUjRj6He-WuFre",
    badge: "Completed",
    timeAgo: "1 week ago",
  },
  {
    id: 4,
    title: "The Last of Us",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB1eB12hHCBFX_G5Llq6yGZ_LVyqp9M7jTWHW8f6Ca5kE8yJdzikcw_J3BJxk984XXRXSgV_N1BEhTV0C_zm2Sbe3CY0vOzimSLQJgIatKDLBIauSLfUrPm0E4udt6T31YCJ5xly89u6QCixmAcdnzpeNdjEUwJT1uz-uPp65pmiIAlI2Odc9RTKXbnSMeIdVWLUiBsAQbKRLvcfP_rjajCKy1XG3cy29nBEIjncScP67IutBPGq00U73fKZxtYRF18UNWbctV4jm3B",
    badge: "S02 E04",
    timeAgo: "2 weeks ago",
  },
  {
    id: 5,
    title: "Stranger Things",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD7z2KfpiafLCk00Qu_PDkpQr86vS1lJysDhVMLszCR8AzE3Krzo3sVCS3qBtmBkxboZoC_IHKXCwPHnC6hfdjpOc06LEc9rNwZ0VpFgNK_0wrHwzXOaMS4LZoC5e7OZ0nWEtCJZMab1f6_2jUk8BQusMY5qUl4jm0_3zWTagPmOK9gAnIzWw36OQRG141KA_t5hjeRneN6qKiZpdRGzW7tCsT2y-gqgu_5a2ubYFz-YP0L6fMEYApx7_szNzBhFVrzXqhJTAWThi8E",
    badge: "S03 E10",
    timeAgo: "1 month ago",
  },
  {
    id: 6,
    title: "Dark",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDUQNwvVHWPQChiIvt3wG1zD2XgqyCZ9kyzI916sSbKOE7IS0drP1BoGpw8Ynv3II7HuZnT74tDCif3hQDrpbWbcgvcrTtiFB9rBJJ0BahDBrCEoDJVUJ1TP1KttMkCnqoKkIUGoAYsCBly55lDi60asJD9lXGXCrvWr-37hpdvO-apeisjpfJ_gAzsmcJYU45WGtzxD8SVxdM455JxazAbb_yEHnAeAmT2JHK-Yi8ut9gCnOaJLrgtaMj8ddenkfGxLioZB5KUYzpd",
    badge: "Completed",
    timeAgo: "2 months ago",
  },
  {
    id: 7,
    title: "The Crown",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuADbRcicP19tFewiYvm5OgdPZxwayvh_YtLUdv9nw_6nHgIeJSumshlIjVOC7-rob6ltJwbs6225TftEZZbXp4EVBQRzDJJUtq5yCfe-WI5YO21bA9kWH5ZlUTAkScQ3AZYEkcosGx5yFmskLQjiKRKigzm-oX2aCDA8SYEPj3ekBE_Of8ecK-0gLZ9AsKI_CZGQJuHOHK9kIyXzWHmdqTGcUBd5ZKbWpYa7Z5Z9B2fIcL4Q3uKNVV5WdD41IMl6a7vYEzVq8D0shyq",
    badge: "S05 E02",
    timeAgo: "3 months ago",
  },
];

const REVIEWS = [
  {
    id: 1,
    show: "Foundation",
    episode: "S02 E08",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9g8hbpiIJTRLn9IaZNoHUCZFY1Hd2hms7oatIJSVpjAFy97nOkn08CozasQG0bzPPeYMWHhaDLnd0W44nHOuhCQCXh_ybAWhEwSb2FELKOKNisqKAyLT7dwfKvcmlncqviS5OZHNhhRYL8poJNLt29rmUjylF6myNhoFb8azI3pa9aPxM8Dc4-MbgcMdIgZ8-fosbyrOVrdTH0RFijiat7B0J-plOsNFRhrHNQQsll5_x0kwUl2j3bQQXkceI9G6fe7zlTC3hN2zZ",
    rating: 4.5,
    text: "The visuals in this episode were absolutely breathtaking. The development of the Cleon clones is getting more complex and I love the political intrigue. Definitely a step up from the first season in terms of pacing!",
    likes: 24,
    comments: 8,
    date: "Oct 24, 2023",
  },
  {
    id: 2,
    show: "The Bear",
    episode: "S01 E05",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCjkQVoMJn_tefilClx3sJ_CokSy91uvh-xDwr03Fzj5nWIJds-Y9hDHdNd0bKhz3ax3a-iZRHUSGFkyRhv_vRk0cXa9gFi6b4nsUB8Q3dNTABNdXa825d69gDNmrSr0CCpM5MCJ5bQyTYAjxGmBif0BVz9dhsE1JeWfSsNaZw84m2K02_olImzGdfPnaf796_NLCb5Dly7YHGSBGWS1IZ7cSmQ7HOCQ-000RHUlu7lCiQr3IZq74LW8Dvi6e0Pvsq-HLW7hCdtgSh6",
    rating: 5,
    text: "Stressful. Emotional. Masterpiece. Jeremy Allen White is incredible. The kitchen environment feels so real it makes me want to start cooking and quit it at the same time.",
    likes: 42,
    comments: 15,
    date: "Oct 20, 2023",
  },
];

const TABS = [
  { id: "watched", label: "Watched", icon: Eye },
  { id: "favorites", label: "Favorites", icon: Heart },
  { id: "reviews", label: "Reviews", icon: MessageSquare },
];

const Profile = () => {
  const { username } = useParams();
  const [activeTab, setActiveTab] = useState("watched");

  const { data: response, isLoading, isError, error } = useUserByUsername(username);

  const user = response?.data;

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<Star key={i} size={14} fill="currentColor" />);
      } else if (i === fullStars && hasHalf) {
        stars.push(<Star key={i} size={14} fill="currentColor" style={{ opacity: 0.5 }} />);
      } else {
        stars.push(<Star key={i} size={14} />);
      }
    }
    return stars;
  };

  if (isLoading) {
    return (
      <Wrapper>
        <LoadingWrapper>
          <Loader2 size={48} className="spinner" />
          <p>Loading profile...</p>
        </LoadingWrapper>
      </Wrapper>
    );
  }

  if (isError) {
    return (
      <Wrapper>
        <ErrorMessage>
          <h2>User not found</h2>
          <p>{error?.message || "The requested user could not be found."}</p>
        </ErrorMessage>
      </Wrapper>
    );
  }

  return (
    <Wrapper>
      {/* Profile Header */}
      <ProfileHeader>
        <AvatarWrap>
          <AvatarLarge>
            {user?.avatar ? (
              <img src={user.avatar} alt={user.username} />
            ) : (
              <span>{user?.username?.charAt(0).toUpperCase()}</span>
            )}
          </AvatarLarge>
          <AvatarEditBtn>
            <Edit2 size={14} />
          </AvatarEditBtn>
        </AvatarWrap>

        <ProfileInfo>
          <ProfileTop>
            <div>
              <ProfileName>{user?.username || "Unknown User"}</ProfileName>
              <ProfileHandle>@{user?.username}</ProfileHandle>
            </div>
            <ProfileActions>
              <Button size="sm">Edit Profile</Button>
              <Button variant="light" size="sm">
                <Share2 size={16} />
              </Button>
            </ProfileActions>
          </ProfileTop>
          <ProfileBio>{user?.bio || "No bio yet."}</ProfileBio>
          <ProfileStats>
            <Stat>
              <StatValue>{user?.stats?.followers?.toLocaleString() || 0}</StatValue>
              <StatLabel>Followers</StatLabel>
            </Stat>
            <Stat>
              <StatValue>{user?.stats?.following?.toLocaleString() || 0}</StatValue>
              <StatLabel>Following</StatLabel>
            </Stat>
          </ProfileStats>
        </ProfileInfo>
      </ProfileHeader>

      {/* Stat Cards */}
      <StatsGrid>
        <StatCard>
          <StatCardLabel>Favorites</StatCardLabel>
          <StatCardRow>
            <StatValue>{user?.stats?.favorites || 0}</StatValue>
            <StatCardIcon>
              <Heart size={18} />
            </StatCardIcon>
          </StatCardRow>
        </StatCard>

        <StatCard>
          <StatCardLabel>Reviews Written</StatCardLabel>
          <StatCardRow>
            <StatValue>{user?.stats?.reviews || 0}</StatValue>
            <StatCardIcon>
              <MessageSquare size={18} />
            </StatCardIcon>
          </StatCardRow>
        </StatCard>

        <StatCard>
          <StatCardLabel>Watched</StatCardLabel>
          <StatCardRow>
            <StatValue>{user?.stats?.watched || 0}</StatValue>
            <StatCardIcon>
              <Eye size={18} />
            </StatCardIcon>
          </StatCardRow>
        </StatCard>

        <StatCard>
          <StatCardLabel>Recommended Given</StatCardLabel>
          <StatCardRow>
            <StatValue>0</StatValue>
            <StatCardIcon>
              <Star size={18} />
            </StatCardIcon>
          </StatCardRow>
        </StatCard>

        <StatCard>
          <StatCardLabel>Recommended Received</StatCardLabel>
          <StatCardRow>
            <StatValue>0</StatValue>
            <StatCardIcon>
              <Star size={18} />
            </StatCardIcon>
          </StatCardRow>
        </StatCard>
      </StatsGrid>

      {/* Tabs */}
      <TabsRow>
        {TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <Tab
              key={tab.id}
              $active={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon size={17} />
              {tab.label}
            </Tab>
          );
        })}
      </TabsRow>

      {/* Poster Grid */}
      <PosterGrid>
        {WATCHED_SHOWS.map((show) => (
          <PosterCard key={show.id}>
            <PosterThumb>
              <img src={show.image} alt={show.title} />
              <PosterBadgeWrap>
                <PosterBadge>{show.badge}</PosterBadge>
              </PosterBadgeWrap>
            </PosterThumb>
            <PosterName>{show.title}</PosterName>
            <PosterTime>{show.timeAgo}</PosterTime>
          </PosterCard>
        ))}
      </PosterGrid>

      {/* Recent Reviews */}
      <ReviewsSection>
        <ReviewsTitle>Recent Reviews</ReviewsTitle>

        {REVIEWS.map((review) => (
          <ReviewCard key={review.id}>
            <ReviewPoster>
              <img src={review.image} alt={review.show} />
            </ReviewPoster>
            <ReviewBody>
              <ReviewTop>
                <div>
                  <ReviewShow>{review.show}</ReviewShow>
                  <ReviewEp>{review.episode}</ReviewEp>
                </div>
                <ReviewStars>{renderStars(review.rating)}</ReviewStars>
              </ReviewTop>
              <ReviewText>{review.text}</ReviewText>
              <ReviewActions>
                <ReviewActionBtn>
                  <Heart size={17} />
                  {review.likes}
                </ReviewActionBtn>
                <ReviewActionBtn>
                  <MessageSquare size={17} />
                  {review.comments}
                </ReviewActionBtn>
                <ReviewDate>{review.date}</ReviewDate>
              </ReviewActions>
            </ReviewBody>
          </ReviewCard>
        ))}

        <LoadMoreBtn>Load more activity</LoadMoreBtn>
      </ReviewsSection>
    </Wrapper>
  );
};

export default Profile;
