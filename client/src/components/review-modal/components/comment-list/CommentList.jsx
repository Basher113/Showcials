import { useInfiniteQuery } from "@tanstack/react-query";
import { getReviewComments } from "../../../../api/review/review.api";
import CommentItem from "../comment-item/CommentItem";
import {
  CommentsSection,
  CommentsHeader,
  CommentsCount,
  LoadMoreButton,
  LoadingContainer,
} from "./CommentList.styles";

const CommentList = ({ reviewId, onReply }) => {
  const {
    data,
    isLoading,
    error,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["comments", reviewId],
    queryFn: ({ pageParam }) => getReviewComments(reviewId, { cursor: pageParam, limit: 10 }),
    getNextPageParam: (lastPage) => lastPage.pagination?.nextCursor || undefined,
    initialPageParam: null,
  });

  // Flatten pages into a single array of comments
  const comments = data?.pages?.flatMap((page) => page.data) || [];
  const commentCount = data?.pages?.[0]?.pagination?.total || comments.length;

  if (isLoading) {
    return (
      <CommentsSection>
        <LoadingContainer>Loading comments...</LoadingContainer>
      </CommentsSection>
    );
  }

  if (error) {
    return (
      <CommentsSection>
        <LoadingContainer>Error loading comments</LoadingContainer>
      </CommentsSection>
    );
  }

  return (
    <CommentsSection>
      <CommentsHeader>
        <CommentsCount>{commentCount} Comments</CommentsCount>
      </CommentsHeader>

      {comments.map((comment) => (
        <CommentItem key={comment.id} comment={comment} onReply={onReply} />
      ))}

      {hasNextPage && (
        <LoadMoreButton onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>
          {isFetchingNextPage ? "Loading..." : "Load more comments"}
        </LoadMoreButton>
      )}
    </CommentsSection>
  );
};

export default CommentList;
