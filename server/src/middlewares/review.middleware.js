const requireOwnership = async (req, res) => {
  const userId = req.user?.id;
    
  // Check if review exists and belongs to user
  const existingReview = await prisma.review.findFirst({
    where: {
      id,
    },
  });

  if (!existingReview) {
    logWarn('Review not found for deletion', { reviewId: id, userId });
    return res.status(404).json({
      success: false,
      error: 'Review not found',
    });
  }

  if (existingReview.userId !== userId) {
    logWarn('Unauthorized review deletion attempt', { reviewId: id, userId, ownerId: existingReview.userId });
    return res.status(403).json({
      success: false,
      error: 'You are not authorized to this action.',
    });
  }

  next();
}

module.exports = {requireOwnership}