import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getReview, likeReview, unlikeReview } from "../../api/review/review.api";
import { formatTimeAgo } from "../../utils/formatDate.util";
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
  
  Reply as ReplyIcon,
  Send,
  ChevronsUpDown,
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
  CommentsSection,
  CommentsHeader,
  SortButton,
  Comment,
  CommentBody,
  CommentBubble,
  CommentName,
  CommentText,
  CommentFooter,
  CommentTime,
  CommentAction,
  Replies,
  Reply,
  ReplyAvatar,
  ReplyBody,
  ReplyBubble,
  ReplyName,
  ReplyText,
  ReplyFooter,
  ReplyTime,
  ReplyAction,
  LoadMoreButton,
  Composer,
  ReplyingTo,
  ReplyingCancel,
  ComposerRow,
  ComposerInputWrap,
  ComposerInput,
  ComposerSend,
  LoadingContainer,
  ErrorContainer,
} from "./ReviewModal.styles";
import { useTheme } from "styled-components";

// Mock comments data
const mockComments = [
  {
    id: "1",
    user: {
      username: "Jane Doe",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDkyZ8hA7lncnsaDAn3_R5npAmrf3OX2wwsfDs0J1Efzz1d71HmRPcF7R5QRVyP2pn_4kIGNr8y469IlSy1qihQ7mZsjt-pfuJflgRxcGHrmk92JbH5Tk9DHyzS4GTxETGiYWmoOVKmzdfcm7cseTsuQmllXLSP3cn6PkpZPo9FFNwPY44_6fA5PtQo4wmFmhMQx2u5_Jzcnwrr3pzTkZiozIYNSBHI4ssxigKSorSzPY9HEg19aLpiAw1wV1Zj4VOip1KY9OxyVKag",
    },
    text: "Completely agree on the single-take. I had to pause after it ended just to catch my breath. That final confrontation between Carmy and Richie is devastating.",
    timeAgo: "2 days ago",
    likes: 12,
    liked: true,
    replies: [
      {
        id: "1-1",
        user: {
          username: "Alex Rivera",
          avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBiJyQKihqRSpUpVPP_7656ra8GqYai19nrmAbvz-NB2IcLP4iTFwH7cG5i1onJZ4IYkcdtch0Zkoidu5n0Csm7T1BvJsTtaT8orPLYVCV6MSaifRIyAw4J_mINXMRUZMvEh_GCSR9Lyvz2VbiDI6UURhF5-KTO0GVEmUC8Sg6g8_yLJF00m4unXGe_4u10miwhm5CaACQEpdstcaq1fNRzzf8YwwF8m8QIQb5B5k0M5nVtQ7YEt7o24sby5rDbdVHGFyc9C5tKSoRY",
        },
        text: "@Jane Doe Yes! That moment when Richie finally breaks — I wasn't ready. Ebon Moss-Bachrach deserved every award for that scene alone.",
        timeAgo: "2 days ago",
        likes: 4,
      },
    ],
  },
  {
    id: "2",
    user: {
      username: "Chef Mike",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBk1oqYMK4ldyNvHu9fsvygJsMObwC_B9nT748JYWfL3lMGknYua2LBRH8ZbHlsDtDjattcm8W3hTRv8Df5LKWzWLpHEiWaPaXYhWsNa9stS1CMyg8OemRWpVbZFtDrqfIR-eczj4I4_zPrTUsehPWSpmd-9I-UH6hL_2uV1aM8CKa6lvSk6VXCwScKT8-MZbtTprHD6jIv9U8X7YPGJ2vQwIUJ8ZLchw1yziM0Xka7tW45YnOA4EbKVD6DBNg_ia_7jGISJWhRR0E_",
    },
    text: "As a former line cook — the pressure in that episode is painfully authentic. They nailed the rhythm of a service that's going completely sideways. Most shows get this wrong.",
    timeAgo: "3 days ago",
    likes: 8,
    liked: false,
    replies: [],
  },
  {
    id: "3",
    user: {
      username: "Alex Johnson",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuATROq_A1BCdPVu75Qx1jSgDPofTBhVjeCV77FihRNeJR4LGK_lCQiNRIn0mp26JU56Qmutb2YGLWKUn7DSjxXMvqQUlyW2UFeOmyGb9Y2eKDqS1Fm36cF5m_8ffsfOz8cST1e8i_pkSZlXZDiuFWjj5dOY42qWv__mUkz1s4QxmeOQRoDRrEQofymRP4aOv3Ce6N8BwkThYJTsDcSszTJSKv7o_xDaeWvoe_NHkQ6XRJ_AZFkm7DFROl32SvERysAYrjNJkhdRjHHd",
    },
    text: "Watched this on a plane with headphones and nearly had a panic attack — in the best possible way. The sound design is doing so much heavy lifting here.",
    timeAgo: "5 days ago",
    likes: 21,
    liked: false,
    replies: [],
  },
];



const ReviewModal = ({ reviewId, onClose }) => {
  // eslint-disable-next-line no-unused-vars
  const navigate = useNavigate();
  const theme = useTheme();

  const { data: reviewData, isLoading, error } = useQuery({
    queryKey: ["review", reviewId],
    queryFn: () => getReview(reviewId),
    enabled: !!reviewId,
  });

  // Initialize like state from review data
  const initialLikes = reviewData?.data?._count?.likes || 0;
  const initialIsLiked = reviewData?.data?.isLiked || false;
  const [liked, setLiked] = useState(initialIsLiked);
  const [likeCount, setLikeCount] = useState(initialLikes);
  const [replyingTo, setReplyingTo] = useState(null);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState(mockComments);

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

  const handleComposerInput = (e) => {
    e.target.style.height = "auto";
    e.target.style.height = Math.min(e.target.scrollHeight, 100) + "px";
    setCommentText(e.target.value);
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

  const submitComment = () => {
    if (!commentText.trim()) return;

    const newComment = {
      id: Date.now().toString(),
      user: {
        username: "You",
        avatar:
          "https://lh3.googleusercontent.com/aida-public/AB6AXuBesgmYkGrvZLm9sd22VIVY4Doaja9403x2k43BcygCZ2jYCbVL2KNIpjhfgQ7W1dSwcgNtrO4uNajdphHzASTSyWDOC78iGHiekcaWlHwOeIMss-N1fZdPuBQQgv52dR-O_NOn5tHcVXV3fuNqi_33fuZ2uZ_WWc7ooDIX42rzMmJw3-S-3-QCZjWK3wGOtdKDMZz0JyeG3HFkjnPWTJ_vd1mZYN12mU-ZZ5m_kNwzMC37DYtYDPZd17MOpd92ixtquDkmcwZ3wlXS",
      },
      text: commentText,
      timeAgo: "Just now",
      likes: 0,
      liked: false,
      replies: [],
    };

    setComments([...comments, newComment]);
    setCommentText("");
    clearReply();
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

              <CommentsSection>
                <CommentsHeader>
                  <span>{comments.length} Comments</span>
                  <SortButton>
                    Top <ChevronsUpDown size={14} />
                  </SortButton>
                </CommentsHeader>

                {comments.map((comment) => (
                  <Comment key={comment.id}>
                    <Avatar size="small">
                      <img
                        src={comment.user.avatar}
                        alt={comment.user.username}
                      />
                    </Avatar>
                    <CommentBody>
                      <CommentBubble>
                        <CommentName>{comment.user.username}</CommentName>
                        <CommentText>{comment.text}</CommentText>
                      </CommentBubble>
                      <CommentFooter>
                        <CommentTime>{comment.timeAgo}</CommentTime>
                        <CommentAction
                          className={comment.liked ? "liked" : ""}
                        >
                          <Heart
                            size={14}
                            fill={comment.liked ? "currentColor" : "none"}
                          />{" "}
                          {comment.likes}
                        </CommentAction>
                        <CommentAction
                          onClick={() => setReply(comment.user.username)}
                        >
                          <ReplyIcon size={14} /> Reply
                        </CommentAction>
                      </CommentFooter>

                      {comment.replies && comment.replies.length > 0 && (
                        <Replies>
                          {comment.replies.map((reply) => (
                            <Reply key={reply.id}>
                              <ReplyAvatar>
                                <img
                                  src={reply.user.avatar}
                                  alt={reply.user.username}
                                />
                              </ReplyAvatar>
                              <ReplyBody>
                                <ReplyBubble>
                                  <ReplyName>{reply.user.username}</ReplyName>
                                  <ReplyText>
                                    <span className="mention">
                                      @{comment.user.username}
                                    </span>{" "}
                                    {reply.text.replace(
                                      `@${comment.user.username} `,
                                      ""
                                    )}
                                  </ReplyText>
                                </ReplyBubble>
                                <ReplyFooter>
                                  <ReplyTime>{reply.timeAgo}</ReplyTime>
                                  <ReplyAction>
                                    <Heart
                                      size={13}
                                      fill="none"
                                    />{" "}
                                    {reply.likes}
                                  </ReplyAction>
                                  <ReplyAction
                                    onClick={() => setReply(reply.user.username)}
                                  >
                                    <ReplyIcon size={13} /> Reply
                                  </ReplyAction>
                                </ReplyFooter>
                              </ReplyBody>
                            </Reply>
                          ))}
                        </Replies>
                      )}
                    </CommentBody>
                  </Comment>
                ))}

                <LoadMoreButton>Load 10 more comments</LoadMoreButton>
              </CommentsSection>
            </>
          ) : null}
        </ModalBody>

        <Composer>
          {replyingTo && (
            <ReplyingTo>
              Replying to <strong>{replyingTo}</strong>
              <ReplyingCancel onClick={clearReply}>Cancel</ReplyingCancel>
            </ReplyingTo>
          )}
          <ComposerRow>
            <Avatar size="small">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBesgmYkGrvZLm9sd22VIVY4Doaja9403x2k43BcygCZ2jYCbVL2KNIpjhfgQ7W1dSwcgNtrO4uNajdphHzASTSyWDOC78iGHiekcaWlHwOeIMss-N1fZdPuBQQgv52dR-O_NOn5tHcVXV3fuNqi_33fuZ2uZ_WWc7ooDIX42rzMmJw3-S-3-QCZjWK3wGOtdKDMZz0JyeG3HFkjnPWTJ_vd1mZYN12mU-ZZ5m_kNwzMC37DYtYDPZd17MOpd92ixtquDkmcwZ3wlXS"
                alt="You"
              />
            </Avatar>
            <ComposerInputWrap>
              <ComposerInput
                id="composer-input"
                placeholder={
                  replyingTo
                    ? `Reply to ${replyingTo}...`
                    : "Add a comment..."
                }
                rows={1}
                value={commentText}
                onChange={handleComposerInput}
              />
              <ComposerSend
                className={commentText.trim() ? "active" : ""}
                onClick={submitComment}
              >
                <Send />
              </ComposerSend>
            </ComposerInputWrap>
          </ComposerRow>
        </Composer>
      </Modal>
    </Overlay>
  );
};

export default ReviewModal;
