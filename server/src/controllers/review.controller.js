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
 * Get global feed (all reviews)
 * @route GET /api/reviews/feed/global
 * @access Public
 */
const getGlobalFeed = async (req, res) => {
  try {
    const userId = req.user?.id;
    const {
      page = 1,
      limit = 10,
      type,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);

    const where = {
      deletedAt: null,
    };

    // Build include
    const include = {
      user: {
        select: {
          id: true,
          username: true,
          avatar: true,
        },
      },
      likes: {
        where: { userId },
        select: { id: true },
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

    // Validate sortBy to prevent Prisma errors
    const ALLOWED_SORT_FIELDS = ['createdAt', 'updatedAt', 'rating'];
    const sortField = ALLOWED_SORT_FIELDS.includes(sortBy) ? sortBy : 'createdAt';

    const total = await prisma.review.count({ where });

    const reviews = await prisma.review.findMany({
      where,
      include,
      skip,
      take,
      orderBy: {
        [sortField]: sortDirection,
      },
    });

    const result = reviews.map((review) => ({
      ...review,
      isLiked: review.likes.length > 0,
    }));

    logInfo('Fetched global feed', { page, limit, total });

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
    logError('Error in getGlobalFeed', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

/**
 * Get friends feed (only reviews from friends)
 * @route GET /api/reviews/feed/friends
 * @access Private
 */
const getFriendsFeed = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required',
      });
    }

    const {
      page = 1,
      limit = 10,
      type,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);

    // Get friend IDs
    const friendships = await prisma.friendship.findMany({
      where: {
        status: 'ACCEPTED',
        deletedAt: null,
        OR: [
          { requesterId: userId },
          { recipientId: userId },
        ],
      },
      select: {
        requesterId: true,
        recipientId: true,
      },
    });

    const friendIds = friendships.map(
      (f) => (f.requesterId === userId ? f.recipientId : f.requesterId)
    );

    // If no friends, return empty array
    if (friendIds.length === 0) {
      return res.status(200).json({
        success: true,
        data: [],
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: 0,
          totalPages: 0,
        },
      });
    }

    const where = {
      deletedAt: null,
      userId: {
        in: friendIds,
      },
    };

    // Build include
    const include = {
      user: {
        select: {
          id: true,
          username: true,
          avatar: true,
        },
      },
      likes: {
        where: { userId },
        select: { id: true },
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

    // Validate sortBy to prevent Prisma errors
    const ALLOWED_SORT_FIELDS = ['createdAt', 'updatedAt', 'rating'];
    const sortField = ALLOWED_SORT_FIELDS.includes(sortBy) ? sortBy : 'createdAt';

    const total = await prisma.review.count({ where });

    const reviews = await prisma.review.findMany({
      where,
      include,
      skip,
      take,
      orderBy: {
        [sortField]: sortDirection,
      },
    });

    const result = reviews.map((review) => ({
      ...review,
      isLiked: review.likes.length > 0,
    }));

    logInfo('Fetched friends feed', { page, limit, total, friendCount: friendIds.length });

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
    logError('Error in getFriendsFeed', error);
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
    const userId = req.user?.id;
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
 * @route GET /api/reviews/:reviewId
 * @access Public
 */
const getReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const userId = req.user?.id; 
    const review = await prisma.review.findFirst({
      where: {
        id: reviewId,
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
            comments: true,
          },
        },
      },
    });

    if (!review) {
      logWarn('Review not found', { reviewId });
      return res.status(404).json({
        success: false,
        error: 'Review not found',
      });
    }

    const result = {...review, isLiked: review.likes.length > 0}

    logInfo('Fetched review', { reviewId });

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
 * @route PUT /api/reviews/:reviewId
 * @access Private
 */
const updateReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const userId = req.user?.id;
    const { rating, reviewText } = req.body;

    // Build update data
    const updateData = {};
    if (rating) updateData.rating = rating;
    if (reviewText !== undefined) updateData.reviewText = reviewText || null;

    // Update the review
    const updatedReview = await prisma.review.update({
      where: { id: reviewId },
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

    logInfo('Updated review', { reviewId, userId, updates: updateData });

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
 * Delete a review 
 * @route DELETE /api/reviews/:reviewId
 * @access Private
 */
const deleteReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const userId = req.user?.id;
    
    await prisma.review.delete({
      where: { id: reviewId },
    });

    logInfo('Deleted review', { reviewId, userId });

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
 * @route POST /api/reviews/:reviewId/like
 * @access Private
 */
const likeReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const userId = req.user?.id;
    await prisma.reviewLike.create({
      data: {
        reviewId,
        userId,
      }
    })
    
    logInfo('Liked review', { reviewId, userId });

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
 * @route DELETE /api/reviews/:reviewId/like
 * @access Private
 */
const unlikeReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const userId = req.user?.id;

    await prisma.reviewLike.delete({
      where: {
        reviewId_userId: {
          userId,
          reviewId,
        }
      }
    });

    logInfo('Unliked review', { reviewId, userId });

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
  getGlobalFeed,
  getFriendsFeed,
  getReview,
  updateReview,
  deleteReview,
  likeReview,
  unlikeReview,
};
