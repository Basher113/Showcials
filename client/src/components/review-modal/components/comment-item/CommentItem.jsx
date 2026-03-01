import { Heart, Reply as ReplyIcon } from "lucide-react";
import { formatTimeAgo } from "../../../../utils/formatDate.util";
import {
  CommentWrapper,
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
} from "./CommentItem.styles";
import Avatar from "../../../ui/avatar/Avatar";
const CommentItem = ({ comment, onReply }) => {
  return (
    <CommentWrapper>
      <Avatar src={comment.user.avatar} size="sm">
        
      </Avatar>
      <CommentBody>
        <CommentBubble>
          <CommentName>{comment.user.username}</CommentName>
          <CommentText>{comment.content || comment.text}</CommentText>
        </CommentBubble>
        <CommentFooter>
          <CommentTime>{formatTimeAgo(comment.createdAt)}</CommentTime>
          <CommentAction className={comment.liked ? "liked" : ""}>
            <Heart
              size={14}
              fill={comment.liked ? "currentColor" : "none"}
            />{" "}
            {comment.likes || 0}
          </CommentAction>
          <CommentAction onClick={() => onReply?.(comment.user.username)}>
            <ReplyIcon size={14} /> Reply
          </CommentAction>
        </CommentFooter>

        {comment.replies && comment.replies.length > 0 && (
          <Replies>
            {comment.replies.map((reply) => (
              <Reply key={reply.id}>
                <ReplyAvatar>
                  <img src={reply.user.avatar} alt={reply.user.username} />
                </ReplyAvatar>
                <ReplyBody>
                  <ReplyBubble>
                    <ReplyName>{reply.user.username}</ReplyName>
                    <ReplyText>
                      <span className="mention">@{comment.user.username}</span>{" "}
                      {reply.text}
                    </ReplyText>
                  </ReplyBubble>
                  <ReplyFooter>
                    <ReplyTime>{formatTimeAgo(reply.createdAt)}</ReplyTime>
                    <CommentAction>
                      <Heart size={13} fill="none" /> {reply.likes || 0}
                    </CommentAction>
                    <CommentAction onClick={() => onReply?.(reply.user.username)}>
                      <ReplyIcon size={13} /> Reply
                    </CommentAction>
                  </ReplyFooter>
                </ReplyBody>
              </Reply>
            ))}
          </Replies>
        )}
      </CommentBody>
    </CommentWrapper>
  );
};

export default CommentItem;
