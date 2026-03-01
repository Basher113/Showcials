const { getAuth } = require('@clerk/express');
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
      userId: filterUserId,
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

    if (filterUserId) {
      where.userId = filterUserId;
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

    const result = reviews.map(review => {
      return {...review, isLiked: review.likes.length > 0}
    })

    logInfo('Fetched reviews', { page, limit, total, filters: { userId: filterUserId, showId, type } });

    res.status(200).json({
      success: true,
      data: result,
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

    // Get current user ID if authenticated
    let userId = null;
    try {
      const { userId: clerkUserId } = getAuth(req);
      if (clerkUserId) {
        const user = await prisma.user.findUnique({
          where: { clerkId: clerkUserId },
          select: { id: true }
        });
        if (user) {
          userId = user.id;
        }
      }
    } catch (e) {
      // User not authenticated, continue without userId
    }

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
        likes: {
          where: {
            userId
          },
          select: {id: true}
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

    const result = {...review, isLiked: review.likes.length > 0}

    logInfo('Fetched review', { reviewId: id });

    res.status(200).json({
      success: true,
      data: result,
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
    
    await prisma.review.delete({
      where: { id },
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

/**
 * Like a review
 * @route POST /api/reviews/:id/like
 * @access Private
 */
const likeReview = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;
    await prisma.reviewLike.create({
      data: {
        reviewId: id,
        userId,
      }
    })
    
    logInfo('Liked review', { reviewId: id, userId });

    res.status(200).json({
      success: true,
      message: 'Review liked successfully',
    });
  } catch (error) {
    logError('Error in likeReview', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

/**
 * Unlike a review
 * @route DELETE /api/reviews/:id/like
 * @access Private
 */
const unlikeReview = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    await prisma.reviewLike.delete({
      where: {
        reviewId_userId: {
          userId,
          reviewId: id,
        }
      }
    });

    logInfo('Unliked review', { reviewId: id, userId });

    res.status(200).json({
      success: true,
      message: 'Review unliked successfully',
    });
  } catch (error) {
    logError('Error in unlikeReview', error);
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
  likeReview,
  unlikeReview,
};
