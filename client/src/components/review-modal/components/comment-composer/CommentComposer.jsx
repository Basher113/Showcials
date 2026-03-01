import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from '@clerk/clerk-react';

import { createComment } from "../../../../api/review/review.api";
import { fetchCurrentUser } from "../../../../api/user/user.api";

import { Send } from "lucide-react";
import { Composer, ComposerRow, ComposerInputWrap, ComposerSend, ComposerInput } from "./CommentComposer.styles";
import Avatar from "../../../ui/avatar/Avatar";

const CommentComposer = ({
  replyingTo,
  onClearReply,
  reviewId,
}) => {
  const { isLoaded, getToken } = useAuth();

  const {data: currentUser, isLoading: currentUserLoading, error: currentUserError} = useQuery({
    queryKey: ["users", "me"],
    queryFn: () => fetchCurrentUser(),
    enabled: isLoaded && !!getToken, // Only run when authenticated
  })

  const [commentText, setCommentText] = useState("");
  const queryClient = useQueryClient();
  const submitComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    try {
      await createComment(reviewId, commentText);
      // Invalidate comments query to refetch
      queryClient.invalidateQueries({ queryKey: ["comments", reviewId] });
      queryClient.invalidateQueries({ queryKey: ["review", reviewId] });
      setCommentText("");
    } catch (error) {
      console.error('Error creating comment:', error);
    }
  };

 

  const handleInputChange = (e) => {
    e.target.style.height = "auto";
    e.target.style.height = Math.min(e.target.scrollHeight, 100) + "px";
    setCommentText(e.target.value);
  };

  
  return (
    <Composer>
      {replyingTo && (
        <Composer.ReplyingTo>
          Replying to <strong>{replyingTo}</strong>
          <Composer.Cancel onClick={onClearReply}>Cancel</Composer.Cancel>
        </Composer.ReplyingTo>
      )}
      <ComposerRow>
        {currentUser && !currentUserLoading && !currentUserError && <Avatar src={currentUser.data.avatar} size="lg"/>}
          
        
        <ComposerInputWrap method="post" onSubmit={submitComment}>
          <ComposerInput
            id="composer-input"
            placeholder={replyingTo ? `Reply to ${replyingTo}...` : "Add a comment..."}
            rows={1}
            value={commentText}
            onChange={handleInputChange}
          />
          <ComposerSend className={commentText.trim() ? "active" : ""}>
            <Send />
          </ComposerSend>
        </ComposerInputWrap>
      </ComposerRow>
    </Composer>
  );
};

export default CommentComposer;
