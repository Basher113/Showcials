import ReviewCard from "./components/review-card/ReviewCard";
import LeftSidebar from "./components/left-sidebar/LeftSidebar";
import RightSidebar from "./components/right-sidebar/RightSidebar";
import {  Page, Main, FeedCol } from "./Feed.styles";
import FeedTabs from "./components/feed-tabs/FeedTabs";
import { useQuery } from "@tanstack/react-query";
import { getGlobalFeed, getFriendsFeed } from "../../api/review/review.api";
import { formatTimeAgo } from "../../utils/formatDate.util";
import { Outlet } from "react-router-dom";
import { useState } from "react";

const Feed = () => {
  const [activeTab, setActiveTab] = useState("Global Feed");

  // Fetch based on active tab
  const { data: globalData, isLoading: globalLoading } = useQuery({
    queryKey: ["reviews", "global"],
    queryFn: () => getGlobalFeed(),
    enabled: activeTab === "Global Feed",
  });

  const { data: friendsData, isLoading: friendsLoading } = useQuery({
    queryKey: ["reviews", "friends"],
    queryFn: () => getFriendsFeed(),
    enabled: activeTab === "Following",
  });

  const isLoading = activeTab === "Global Feed" ? globalLoading : friendsLoading;
  const reviews = activeTab === "Global Feed" ? globalData : friendsData;

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  if (isLoading) {
    return (
      <Page>
        <Main>
          <LeftSidebar />
          <FeedCol>
            <FeedTabs activeTab={activeTab} onTabChange={handleTabChange}/>
            <p>Loading reviews...</p>
          </FeedCol>
          <RightSidebar />
        </Main>
      </Page>
    );
  }

  return (
      <Page>
        <Main>
          {/* LeftSidebar */}
          <LeftSidebar />
          {/* Feed */}
          <FeedCol>
            <FeedTabs activeTab={activeTab} onTabChange={handleTabChange}/>
            {reviews?.data?.length > 0 ? (
              reviews.data.map((review) => (
                <ReviewCard
                  key={review.id}
                  reviewId={review.id}
                  poster={review.show.posterUrl}
                  title={review.show.title}
                  author={review.user.username}
                  timeAgo={formatTimeAgo(review.createdAt)}
                  rating={review.rating}
                  likes={review._count.likes}
                  text={review.reviewText}
                  comments={review._count?.comments || 0}
                  liked={review.isLiked || false}
                />
              ))
            ) : (
              <p>
                {activeTab === "Following" 
                  ? "No reviews from friends yet. Add some friends to see their reviews!"
                  : "No reviews yet. Be the first to review a show!"}
              </p>
            )}
          </FeedCol>

          {/* RightSidebar */}
          <RightSidebar />
        </Main>
        <Outlet />
      </Page>
  );
};

export default Feed;
