import { useTheme } from "styled-components";
import { useNavigate } from "react-router-dom";
import Button from "../../../../components/ui/button/Button"
import { Heart, MessageSquare, Star,  } from "lucide-react";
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
  reviewId,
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
  const theme = useTheme();
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/review/${reviewId}`);
  };

  return (
    <Card onClick={handleClick}>
      <Media>
        <img src={poster} alt={title} />
        <GlassOverlay>
          <Stars>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                size={16}
                key={i}
                fill={i < rating ? "white" : ""}
                stroke="none"
                color={theme.surface}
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
              <Heart fill={liked ? theme.text : "none"}>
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
