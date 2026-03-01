import ReviewCard from "./components/review-card/ReviewCard";
import LeftSidebar from "./components/left-sidebar/LeftSidebar";
import RightSidebar from "./components/right-sidebar/RightSidebar";
import {  Page, Main, FeedCol } from "./Feed.styles";
import FeedTabs from "./components/feed-tabs/FeedTabs";
import { useQuery } from "@tanstack/react-query";
import { getReviews } from "../../api/review/review.api";
import { formatTimeAgo } from "../../utils/formatDate.util";
import { Outlet } from "react-router-dom";

const Feed = () => {

  const {data: reviews, isLoading, error} = useQuery({
    queryKey: ["reviews"],
    queryFn: () => getReviews(),
  })

  if (isLoading) {
    return (
      <Page>
        <Main>
          <LeftSidebar />
          <FeedCol>
            <FeedTabs activeTab={"Global Feed"}/>
            <p>Loading reviews...</p>
          </FeedCol>
          <RightSidebar />
        </Main>
      </Page>
    );
  }

  if (error) {
    return (
      <Page>
        <Main>
          <LeftSidebar />
          <FeedCol>
            <FeedTabs activeTab={"Global Feed"}/>
            <p>Error loading reviews</p>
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
            <FeedTabs activeTab={"Global Feed"}/>
            {
              reviews?.data?.map((review) => (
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
            }
          </FeedCol>

          {/* RightSidebar */}
          <RightSidebar />
        </Main>
        <Outlet />
      </Page>

      
  );
};

export default Feed;
