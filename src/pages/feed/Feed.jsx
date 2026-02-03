import React from "react";
import TopNav from "../../components/layout/top-nav/TopNav";
import ReviewCard from "./components/review-card/ReviewCard";
import LeftSidebar from "./components/left-sidebar/LeftSidebar";
import RightSidebar from "./components/right-sidebar/RightSidebar";
import {  Page, Main, FeedCol } from "./Feed.styles";
import FeedTabs from "./components/feed-tabs/FeedTabs";

const Feed = () => {
  return (
    
      <Page>
        <TopNav />

        <Main>
          {/* LeftSidebar */}
          <LeftSidebar />

          {/* Feed */}
          <FeedCol>
            <FeedTabs activeTab={"Global Feed"}/>
            <ReviewCard
              poster="https://lh3.googleusercontent.com/aida-public/AB6AXuAW0AmN-Kiy_wiP75-3lDA4a2DurhU1EpV8uygiV1S2y3gF1HIhS8lr_JFJrhQY2g-n3sndenq7TBm7hi6SKmIwgYTof9rbjAZ_eo2SuwQd7pku2U1mXcokTIKybtXK5qDCy3tdZw5P3fl-ZG3uJ8zmRkq9I7C6HclT6kJcHYUnJX9X5LmF572IMbXopdb-S2FdoP0-mFuCE57p5VshRg6P3-XIWc6ddDy3JiYZbu2WE5jyP9TezCfF0TrJO6Q1xaaMSf9dizF47O76"
              title="Stranger Things"
              author="Jane Doe"
              timeAgo="2 hours ago"
              rating={5}
              text="A nostalgic trip through 80s sci-fi and horror. The production value is insane, and the kids' performance continues to be the heart of the show. Can't wait for the finale season!"
              likes={42}
              comments={12}
              liked={false}
            />

            <ReviewCard
              poster="https://lh3.googleusercontent.com/aida-public/AB6AXuBewIi0sX7-L1QFQo0rsfF8OLbhufbEPye1QifgH73NPL3s2-4f6fyqubmElDarkPZX1zWXq3zhxh6f8yeK4QxgOnC2OU6Fnh3wGt95JT-ieBsQLiEn_KjIM-gALxDgcqmimMWsjnmPLEKvHKLNYQ2XBNtjoywjdo4AEX4cOTEM3R2vn4SIRpBpM_RzHjI4bxq_JS64CeoCenMQ3a3AxBwUqrqMKAUSuzixv9x2GjmMCP2IlPn_ODQrPKQOVN-LHraUZYxG24WjCpGl"
              title="The Bear"
              author="Chef Mike"
              timeAgo="5 hours ago"
              rating={4}
              text="Stressful, beautiful, and absolutely gripping. Best kitchen drama ever made. The anxiety is real, but the character development is what keeps you coming back."
              likes={128}
              comments={24}
              
              liked={true}
            />
          </FeedCol>

          {/* RightSidebar */}
          <RightSidebar />
        </Main>
      </Page>
  );
};

export default Feed;
