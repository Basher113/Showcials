const prisma = require('../lib/prisma.lib');
const { logInfo, logError, logWarn } = require('../lib/logger.lib');
const { findOrCreateShow } = require('../services/show.service');

/**
 * Create a new review
 * Checks if show exists by tmdbId, creates it if not found
 * @route POST /api/reviews
 * @access Private
 */
const createReview = async (req, res) => {
  try {
    const userId = req.user?.id;
    console.log(userId, "USERID!!!!!");
    const {
      tmdbId,
      title,
      slug,
      type,
      releaseYear,
      overview,
      posterUrl,
      backdropUrl,
      rating,
      reviewText,
    } = req.body;

    // Check if user is authenticated
    if (!userId) {
      logWarn('Unauthenticated review attempt');
      return res.status(401).json({
        success: false,
        error: 'Authentication required',
      });
    }

    // Find or create show using service
    const show = await findOrCreateShow({
      tmdbId,
      title,
      slug,
      type,
      releaseYear,
      overview,
      posterUrl,
      backdropUrl,
    });

    // Check if user already reviewed this show
    const existingReview = await prisma.review.findUnique({
      where: {
        userId_showId: {
          userId,
          showId: show.id,
        },
      },
    });

    if (existingReview) {
      logWarn('Duplicate review attempt', { userId, showId: show.id });
      return res.status(409).json({
        success: false,
        error: 'You have already reviewed this show',
      });
    }

    // Create the review
    const review = await prisma.review.create({
      data: {
        userId,
        showId: show.id,
        rating,
        reviewText: reviewText || null,
      },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            avatar: true,
          },
        },
        show: true,
      },
    });

    logInfo('Created new review', { reviewId: review.id, userId, showId: show.id, rating });

    res.status(201).json({
      success: true,
      data: review,
    });
  } catch (error) {
    logError('Error in createReview', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

/**
 * Get all reviews with pagination and filtering
 * @route GET /api/reviews
 * @access Public
 */
const getReviews = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      userId,
      showId,
      type,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);

    // Build filter conditions
    const where = {
      deletedAt: null,
    };

    if (userId) {
      where.userId = userId;
    }

    if (showId) {
      where.showId = showId;
    }

    // Build include for show filtering by type
    const include = {
      user: {
        select: {
          id: true,
          username: true,
          avatar: true,
        },
      },
      show: true,
      _count: {
        select: {
          likes: true,
        },
      },
    };

    // Add show type filter if provided
    if (type) {
      where.show = { type };
    }

    const sortDirection = sortOrder.toLowerCase() === 'asc' ? 'asc' : 'desc';

    // Get total count for pagination
    const total = await prisma.review.count({ where });

    // Get reviews
    const reviews = await prisma.review.findMany({
      where,
      include,
      skip,
      take,
      orderBy: {
        [sortBy]: sortDirection,
      },
    });

    logInfo('Fetched reviews', { page, limit, total, filters: { userId, showId, type } });

    res.status(200).json({
      success: true,
      data: reviews,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    logError('Error in getReviews', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

/**
 * Get a single review by ID
 * @route GET /api/reviews/:id
 * @access Public
 */
const getReview = async (req, res) => {
  try {
    const { id } = req.params;

    const review = await prisma.review.findFirst({
      where: {
        id,
        deletedAt: null,
      },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            avatar: true,
            bio: true,
          },
        },
        show: true,
        _count: {
          select: {
            likes: true,
          },
        },
      },
    });

    if (!review) {
      logWarn('Review not found', { reviewId: id });
      return res.status(404).json({
        success: false,
        error: 'Review not found',
      });
    }

    logInfo('Fetched review', { reviewId: id });

    res.status(200).json({
      success: true,
      data: review,
    });
  } catch (error) {
    logError('Error in getReview', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

/**
 * Update a review
 * @route PUT /api/reviews/:id
 * @access Private
 */
const updateReview = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;
    const { rating, reviewText } = req.body;

    // Check if user is authenticated
    if (!userId) {
      logWarn('Unauthenticated review update attempt');
      return res.status(401).json({
        success: false,
        error: 'Authentication required',
      });
    }

    // Check if review exists and belongs to user
    const existingReview = await prisma.review.findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });

    if (!existingReview) {
      logWarn('Review not found for update', { reviewId: id, userId });
      return res.status(404).json({
        success: false,
        error: 'Review not found',
      });
    }

    if (existingReview.userId !== userId) {
      logWarn('Unauthorized review update attempt', { reviewId: id, userId, ownerId: existingReview.userId });
      return res.status(403).json({
        success: false,
        error: 'You are not authorized to update this review',
      });
    }

    // Build update data
    const updateData = {};
    if (rating) updateData.rating = rating;
    if (reviewText !== undefined) updateData.reviewText = reviewText || null;

    // Update the review
    const updatedReview = await prisma.review.update({
      where: { id },
      data: updateData,
      include: {
        user: {
          select: {
            id: true,
            username: true,
            avatar: true,
          },
        },
        show: true,
        _count: {
          select: {
            likes: true,
          },
        },
      },
    });

    logInfo('Updated review', { reviewId: id, userId, updates: updateData });

    res.status(200).json({
      success: true,
      data: updatedReview,
    });
  } catch (error) {
    logError('Error in updateReview', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

/**
 * Delete a review (soft delete)
 * @route DELETE /api/reviews/:id
 * @access Private
 */
const deleteReview = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    // Check if user is authenticated
    if (!userId) {
      logWarn('Unauthenticated review deletion attempt');
      return res.status(401).json({
        success: false,
        error: 'Authentication required',
      });
    }

    // Check if review exists and belongs to user
    const existingReview = await prisma.review.findFirst({
      where: {
        id,
        deletedAt: null,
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
        error: 'You are not authorized to delete this review',
      });
    }

    // Soft delete the review
    await prisma.review.update({
      where: { id },
      data: {
        deletedAt: new Date(),
      },
    });

    logInfo('Deleted review', { reviewId: id, userId });

    res.status(200).json({
      success: true,
      message: 'Review deleted successfully',
    });
  } catch (error) {
    logError('Error in deleteReview', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

module.exports = {
  createReview,
  getReviews,
  getReview,
  updateReview,
  deleteReview,
};
