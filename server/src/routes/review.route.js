const express = require('express');
const router = express.Router();
const { requireAuth } = require('@clerk/express');
const {
  createReview,
  getReviews,
  getReview,
  updateReview,
  deleteReview,
  likeReview,
  unlikeReview,
} = require('../controllers/review.controller');
const { validateBody, validateQuery, validateParams } = require('../middlewares/validation.middleware');
const {requireOwnership} = require("../middlewares/review.middleware");
const {
  createReviewSchema,
  updateReviewSchema,
  getReviewsQuerySchema,
  reviewIdSchema,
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
 * @route   GET /api/reviews
 * @desc    Get all reviews with pagination and filtering
 * @access  Public
 */
router.get(
  '/',
  requireAuth(),
  validateQuery(getReviewsQuerySchema),
  getReviews
);

/**
 * @route   GET /api/reviews/:id
 * @desc    Get a single review by ID
 * @access  Public
 */
router.get(
  '/:id',
  validateParams(reviewIdSchema),
  getReview
);

/**
 * @route   PUT /api/reviews/:id
 * @desc    Update a review
 * @access  Private
 */
router.put(
  '/:id',
  requireAuth(),
  validateParams(reviewIdSchema),
  validateBody(updateReviewSchema),
  requireOwnership,
  updateReview
);

/**
 * @route   DELETE /api/reviews/:id
 * @desc    Delete a review (soft delete)
 * @access  Private
 */
router.delete(
  '/:id',
  requireAuth(),
  validateParams(reviewIdSchema),
  requireOwnership,
  deleteReview
);

/**
 * @route   POST /api/reviews/:id/like
 * @desc    Like a review
 * @access  Private
 */
router.post(
  '/:id/like',
  requireAuth(),
  validateParams(reviewIdSchema),
  likeReview
);

/**
 * @route   DELETE /api/reviews/:id/like
 * @desc    Unlike a review
 * @access  Private
 */
router.delete(
  '/:id/like',
  requireAuth(),
  validateParams(reviewIdSchema),
  unlikeReview
);

module.exports = router;
