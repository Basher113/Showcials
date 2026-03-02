const prisma = require('../lib/prisma.lib');
const { logInfo, logError, logWarn } = require('../lib/logger.lib');

/**
 * Get comments for a review with cursor-based pagination
 * @route GET /api/reviews/:reviewId/comments
 * @access Public
 * @queryparam cursor - The ID of the last comment from previous page
 * @queryparam limit - Number of comments to return (default 20, max 100)
 */
const getCommentsReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const { cursor, limit = 10 } = req.query;

    // Verify the review exists
    const review = await prisma.review.findUnique({
      where: { id: reviewId },
      select: { id: true },
    });

    if (!review) {
      logWarn('Review not found for comments', { reviewId });
      return res.status(404).json({
        success: false,
        error: 'Review not found',
      });
    }

    // Build the "where" clause for cursor-based pagination
    const where = {
      reviewId,
    };

    // Validate and sanitize cursor - only use if it's a non-empty string
    const sanitizedCursor = cursor && typeof cursor === 'string' && cursor.trim() ? cursor.trim() : undefined;
    const parsedLimit = Math.min(Math.max(parseInt(limit) || 10, 1), 100);

    // Get comments with one extra to determine if there's a next page
    const comments = await prisma.reviewComment.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            username: true,
            avatar: true,
          },
        },
      },
      take: parsedLimit + 1, // Fetch one extra to check for next page
      cursor: sanitizedCursor ? { id: sanitizedCursor } : undefined,
      orderBy: {
        createdAt: 'desc', // Newest first
      },
    });

    // Determine if there's a next page
    let nextCursor = null;
    let hasMore = false;
    
    if (comments.length > parsedLimit) {
      const nextComment = comments.pop();
      nextCursor = nextComment.id;
      hasMore = true;
    }

    logInfo('Fetched comments', { reviewId, limit: parsedLimit, hasMore });

    res.status(200).json({
      success: true,
      data: comments,
      pagination: {
        nextCursor,
        hasMore,
      },
    });
  } catch (error) {
    logError('Error in getCommentsReview', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
}

const createCommentReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    // Use validated content from req.body (set by validation middleware)
    const { content } = req.body;
    const userId = req.user.id;

    const comment = await prisma.reviewComment.create({
      data: {
        reviewId,
        userId,
        content,
      },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            avatar: true,
          },
        },
      }
    })
    
    logInfo('Comment created', { reviewId, userId, commentId: comment.id });

    res.status(200).json({
      success: true,
      data: comment,
    });
  } catch (error) {
    logError('Error in commentReview', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
}

/**
 * Delete a comment from a review
 * @route DELETE /api/reviews/:reviewId/comments/:commentId
 * @access Private
 */
const deleteCommentReview = async (req, res) => {
  try {
    const { commentId } = req.params;
    const userId = req.user.id;

    // Find the comment first to verify ownership
    const comment = await prisma.reviewComment.findUnique({
      where: { id: commentId },
    });

    if (!comment) {
      logWarn('Comment not found', { commentId });
      return res.status(404).json({
        success: false,
        error: 'Comment not found',
      });
    }

    // Verify that the user owns the comment
    if (comment.userId !== userId) {
      logWarn('Unauthorized comment delete attempt', { commentId, userId, commentOwnerId: comment.userId });
      return res.status(403).json({
        success: false,
        error: 'You can only delete your own comments',
      });
    }

    // Delete the comment
    await prisma.reviewComment.delete({
      where: { id: commentId },
    });

    logInfo('Deleted comment', { commentId, userId });

    res.status(200).json({
      success: true,
      message: 'Comment deleted successfully',
    });
  } catch (error) {
    logError('Error in deleteCommentReview', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
}

module.exports = {
  getCommentsReview,
  createCommentReview,
  deleteCommentReview,
};
