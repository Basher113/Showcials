const express = require('express');
const router = express.Router();
const { requireAuth } = require('@clerk/express');
const {
  createReview,
  getReviews,
  getGlobalFeed,
  getFriendsFeed,
  getReview,
  updateReview,
  deleteReview,
  likeReview,
  unlikeReview,
} = require('../controllers/review.controller');
const {
  createCommentReview,
  deleteCommentReview,
  getCommentsReview,
} = require('../controllers/reviewComment.controller');
const { validateBody, validateQuery, validateParams } = require('../middlewares/validation.middleware');
const {requireOwnership} = require("../middlewares/review.middleware");
const {
  createReviewSchema,
  updateReviewSchema,
  getReviewsQuerySchema,
  reviewIdSchema,
  createCommentSchema,
} = require('../validations/review.validation');

/**
 * @route   POST /api/reviews
 * @desc    Create a new review
 * @access  Private
 */
router.post(
  '/',
  requireAuth(),
  validateBody(createReviewSchema),
  createReview
);

/**
 * @route   GET /api/reviews/feed/global
 * @desc    Get global feed (all reviews)
 * @access  Public
 */
router.get(
  '/feed/global',
  requireAuth(),
  getGlobalFeed
);

/**
 * @route   GET /api/reviews/feed/friends
 * @desc    Get friends feed (only reviews from friends)
 * @access  Private
 */
router.get(
  '/feed/friends',
  requireAuth(),
  getFriendsFeed
);

/**
 * @route   GET /api/reviews
 * @desc    Get all reviews with pagination and filtering
 * @access  Public
 */
router.get(
  '/',
  getReviews
);

/**
 * @route   GET /api/reviews/:reviewId
 * @desc    Get a single review by ID
 * @access  Public
 */
router.get(
  '/:reviewId',
  validateParams(reviewIdSchema),
  getReview
);

/**
 * @route   PUT /api/reviews/:reviewId
 * @desc    Update a review
 * @access  Private
 */
router.put(
  '/:reviewId',
  requireAuth(),
  validateParams(reviewIdSchema),
  validateBody(updateReviewSchema),
  requireOwnership,
  updateReview
);

/**
 * @route   DELETE /api/reviews/:reviewId
 * @desc    Delete a review (soft delete)
 * @access  Private
 */
router.delete(
  '/:reviewId',
  requireAuth(),
  validateParams(reviewIdSchema),
  requireOwnership,
  deleteReview
);

/**
 * @route   POST /api/reviews/:reviewId/like
 * @desc    Like a review
 * @access  Private
 */
router.post(
  '/:reviewId/like',
  requireAuth(),
  validateParams(reviewIdSchema),
  likeReview
);

/**
 * @route   DELETE /api/reviews/:reviewId/like
 * @desc    Unlike a review
 * @access  Private
 */
router.delete(
  '/:reviewId/like',
  requireAuth(),
  validateParams(reviewIdSchema),
  unlikeReview
);

// ============================================
// Comment Routes
// ============================================

/**
 * @route   GET /api/reviews/:reviewId/comments
 * @desc    Get comments for a review with pagination
 * @access  Public
 */
router.get(
  '/:reviewId/comments',
  getCommentsReview
);

/**
 * @route   POST /api/reviews/:reviewId/comments
 * @desc    Create a comment on a review
 * @access  Private
 */
router.post(
  '/:reviewId/comments',
  requireAuth(),
  validateParams(reviewIdSchema),
  validateBody(createCommentSchema),
  createCommentReview
);

/**
 * @route   DELETE /api/reviews/:reviewId/comments/:commentId
 * @desc    Delete a comment from a review
 * @access  Private
 */
router.delete(
  '/:reviewId/comments/:commentId',
  requireAuth(),
  deleteCommentReview
);

module.exports = router;
