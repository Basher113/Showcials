import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ReviewModal from "../../components/review-modal/ReviewModal";

const ReviewPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    // Handle browser back button
    const handlePopState = () => {
      navigate(-1);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [navigate]);

  const handleClose = () => {
    navigate(-1);
  };

  if (!id) {
    return null;
  }

  return <ReviewModal reviewId={id} onClose={handleClose} />;
};

export default ReviewPage;
