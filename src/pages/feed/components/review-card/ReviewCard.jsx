import React from "react";
import Button from "../../../../components/ui/button/Button"
import { Heart, MessageSquare, Star } from "lucide-react";
import {
  Card,
  Media,
  GlassOverlay,
  Stars,
  Title,
  Meta,
  Body,
  ReviewText,
  Footer,
  Actions,
  ActionBtn,
} from "./ReviewCard.styles";

const ReviewCard = ({
  poster,
  title,
  author,
  timeAgo,
  rating = 5,
  text,
  likes,
  comments,
  liked = false,
}) => {
  return (
    <Card>
      <Media>
        <img src={poster} alt={title} />
        <GlassOverlay>
          <Stars>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                fill={i < rating ? "#facc15" : ""}
                stroke="none"
                
                style={{ color: i < rating ? "#facc15" : "#64748b" }}
              >
              </Star>
            ))}
          </Stars>

          <Title>{title}</Title>

          <Meta>
            <span className="name">{author}</span>
            <span>•</span>
            <span>{timeAgo}</span>
          </Meta>
        </GlassOverlay>
      </Media>

      <Body>
        <ReviewText>{text}</ReviewText>

        <Footer>
          <Actions>
            <ActionBtn active={liked}>
              <Heart fill={liked ? "var(--primary)" : "None"}>
                favorite
              </Heart>
              <b>{likes}</b>
            </ActionBtn>

            <ActionBtn>
              <MessageSquare />
              <b>{comments}</b>
            </ActionBtn>

          
          </Actions>

          <Button>Full Review</Button>
        </Footer>
      </Body>
    </Card>
  );
};

export default ReviewCard;
