const { z } = require('zod');

/**
 * Show type enum validation
 */
const showTypeSchema = z.enum(['SHOW', 'MOVIE', 'ANIME'], {
  errorMap: () => ({ message: 'Invalid show type. Must be one of: SHOW, MOVIE, ANIME' }),
});

/**
 * Review rating validation (1-5 stars)
 */
const reviewRatingSchema = z.number().int().min(1).max(5, {
  message: 'Rating must be an integer between 1 and 5',
});

/**
 * Create review validation schema
 */
const createReviewSchema = z.object({
  tmdbId: z.number().int().positive({
    message: 'tmdbId must be a positive integer',
  }),
  title: z.string().min(1, {
    message: 'Title is required',
  }).max(255, {
    message: 'Title must be 255 characters or less',
  }),
  slug: z.string().min(1, {
    message: 'Slug is required',
  }).max(255, {
    message: 'Slug must be 255 characters or less',
  }).regex(/^[a-z0-9-]+$/, {
    message: 'Slug must contain only lowercase letters, numbers, and hyphens',
  }),
  type: showTypeSchema,
  releaseYear: z.number().int().min(1900).max(new Date().getFullYear() + 10).optional(),
  overview: z.string().max(5000, {
    message: 'Overview must be 5000 characters or less',
  }).optional(),
  posterUrl: z.url({
    message: 'Poster URL must be a valid URL',
  }).optional().nullable(),
  backdropUrl: z.url({
    message: 'Backdrop URL must be a valid URL',
  }).optional().nullable(),
  rating: reviewRatingSchema,
  reviewText: z.string().max(10000, {
    message: 'Review text must be 10000 characters or less',
  }).optional().nullable(),
});

/**
 * Update review validation schema
 */
const updateReviewSchema = z.object({
  rating: reviewRatingSchema.optional(),
  reviewText: z.string().max(10000, {
    message: 'Review text must be 10000 characters or less',
  }).optional().nullable(),
}).refine((data) => data.rating !== undefined || data.reviewText !== undefined, {
  message: 'At least one field (rating or reviewText) must be provided',
});

/**
 * Get reviews query validation schema
 */
const getReviewsQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
  userId: z.uuid({
    message: 'userId must be a valid UUID',
  }).optional(),
  showId: z.uuid({
    message: 'showId must be a valid UUID',
  }).optional(),
  type: z.enum(['SHOW', 'MOVIE', 'ANIME'], {
    errorMap: () => ({ message: 'Invalid show type filter' }),
  }).optional(),
  sortBy: z.enum(['createdAt', 'updatedAt', 'rating']).default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

/**
 * Review ID param validation schema
 */
const reviewIdSchema = z.object({
  reviewId: z.uuid({
    message: 'Review ID must be a valid UUID',
  }),
});

/**
 * Comment content validation schema
 */
const createCommentSchema = z.object({
  content: z
    .string()
    .min(1, { message: 'Content is required' })
    .max(1000, { message: 'Content must be less than 1000 characters' })
    .trim(),
});

module.exports = {
  showTypeSchema,
  reviewRatingSchema,
  createReviewSchema,
  updateReviewSchema,
  getReviewsQuerySchema,
  reviewIdSchema,
  createCommentSchema,
};
