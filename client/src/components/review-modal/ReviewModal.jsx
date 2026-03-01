import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { getReview, likeReview, unlikeReview, } from "../../api/review/review.api";
import { formatTimeAgo } from "../../utils/formatDate.util";
import CommentList from "./components/comment-list/CommentList";
import CommentComposer from "./components/comment-composer/CommentComposer";
import {
  Star,
  X,
  Link2,
  ChevronRight,
  Heart,
  MessageCircle,
  ThumbsUp,
  Share2,
  MoreHorizontal,
} from "lucide-react";
import {
  Overlay,
  Modal,
  TopBar,
  TopBarTitle,
  TopBarActions,
  IconButton,
  ShareButton,
  ModalBody,
  ShowStrip,
  ShowPoster,
  ShowInfo,
  ShowName,
  ShowMeta,
  ShowLink,
  ReviewSection,
  ReviewHeader,
  Avatar,
  ReviewInfo,
  ReviewerName,
  Stars,
  ReviewMeta,
  ReviewDate,
  ReviewBadge,
  MoreButton,
  ReviewText,
  ReviewActions,
  ActionButton,
  ActionSep,
  LoadingContainer,
  ErrorContainer,
} from "./ReviewModal.styles";
import { useTheme } from "styled-components";


const ReviewModal = ({ reviewId, onClose }) => {
  const theme = useTheme();

  const { data: reviewData, isLoading, error } = useQuery({
    queryKey: ["review", reviewId],
    queryFn: () => getReview(reviewId),
    enabled: !!reviewId,
  });

  // Initialize like state - will be synced with useEffect when reviewData changes
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [replyingTo, setReplyingTo] = useState(null);

  // Sync like state with review data when it loads
  // eslint-disable-next-line react-hooks/rules-of-hooks
  useEffect(() => {
    if (reviewData?.data) {
      setLiked(reviewData.data.isLiked || false);
      setLikeCount(reviewData.data._count?.likes || 0);
    }
  }, [reviewData]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard &&
      navigator.clipboard.writeText(window.location.href).catch(() => {});
  };

  const toggleLike = async () => {
    try {
      if (liked) {
        await unlikeReview(reviewId);
      } else {
        await likeReview(reviewId);
      }
      setLiked(!liked);
      setLikeCount(liked ? likeCount - 1 : likeCount + 1);
    } catch (error) {
      console.error('Error toggling like:', error);
    }
  };

  const focusComposer = () => {
    document.getElementById("composer-input")?.focus();
  };

  const setReply = (username) => {
    setReplyingTo(username);
    document.getElementById("composer-input")?.focus();
  };

  const clearReply = () => {
    setReplyingTo(null);
  };

  const review = reviewData?.data;

  return (
    <Overlay className="open" onClick={handleOverlayClick}>
      <Modal onClick={(e) => e.stopPropagation()}>
        <TopBar>
          <TopBarTitle>Review</TopBarTitle>
          <TopBarActions>
            <ShareButton onClick={handleCopyLink}>
              <Link2 size={15} /> Copy link
            </ShareButton>
            <IconButton onClick={onClose}>
              <X size={18} />
            </IconButton>
          </TopBarActions>
        </TopBar>

        <ModalBody>
          {isLoading ? (
            <LoadingContainer>Loading review...</LoadingContainer>
          ) : error ? (
            <ErrorContainer>Error loading review</ErrorContainer>
          ) : review ? (
            <>
              <ShowStrip>
                <ShowPoster>
                  <img src={review.show.posterUrl} alt={review.show.title} />
                </ShowPoster>
                <ShowInfo>
                  <ShowName>{review.show.title}</ShowName>
                  <ShowMeta>
                    {review.show.type === "SHOW" ? "TV Show" : "Movie"} •{" "}
                    {review.show.releaseYear}
                  </ShowMeta>
                </ShowInfo>
                <ShowLink href={`/show/${review.show.tmdbId}`}>
                  Show page <ChevronRight size={14} />
                </ShowLink>
              </ShowStrip>

              <ReviewSection>
                <ReviewHeader>
                  <Avatar>
                    <img src={review.user.avatar} alt={review.user.username} />
                  </Avatar>
                  <ReviewInfo>
                    <ReviewerName>{review.user.username}</ReviewerName>
                    <Stars>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          size={16}
                          key={i}
                          fill={i < review.rating ? "black" : ""}
                          stroke="none"
                          color={theme.surface}
                        />
                      ))}
                    </Stars>
                    <ReviewMeta>
                      <ReviewDate>{formatTimeAgo(review.createdAt)}</ReviewDate>
                      <ReviewBadge>
                        {review.show.type === "SHOW" ? "TV Show" : "Movie"}
                      </ReviewBadge>
                    </ReviewMeta>
                  </ReviewInfo>
                  <MoreButton>
                    <MoreHorizontal size={20} />
                  </MoreButton>
                </ReviewHeader>

                <ReviewText>{review.reviewText}</ReviewText>

                <ReviewActions>
                  <ActionButton
                    className={liked ? "liked" : ""}
                    onClick={toggleLike}
                  >
                    <Heart
                      size={16}
                      fill={liked ? "currentColor" : "none"}
                    />
                    {likeCount}
                  </ActionButton>
                  <ActionSep />
                  <ActionButton onClick={focusComposer}>
                    <MessageCircle size={16} />
                    Comment
                  </ActionButton>
                  <ActionSep />
                  <ActionButton>
                    <ThumbsUp size={16} /> Recommend
                  </ActionButton>
                  <ActionSep />
                  <ActionButton onClick={handleCopyLink}>
                    <Share2 size={16} /> Share
                  </ActionButton>
                </ReviewActions>
              </ReviewSection>

              <CommentList reviewId={reviewId} onReply={setReply} />
            </>
          ) : null}
        </ModalBody>

        <CommentComposer
          replyingTo={replyingTo}
          onClearReply={clearReply}
          reviewId={reviewId}
        />
      </Modal>
    </Overlay>
  );
};

export default ReviewModal;
