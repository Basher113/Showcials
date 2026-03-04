import { api } from "../../lib/axios";

/**
 * Build query parameters from options object
 * @param {Object} options - Query options
 * @returns {string} - Query string
 */
const buildQueryParams = (options = {}) => {
  const params = new URLSearchParams();
  
  if (options.page) params.append('page', options.page.toString());
  if (options.limit) params.append('limit', options.limit.toString());
  if (options.sortBy) params.append('sortBy', options.sortBy);
  if (options.sortOrder) params.append('sortOrder', options.sortOrder);
  if (options.type) params.append('type', options.type);
  
  return params.toString();
};

export const getGlobalFeed = async (options = {}) => {
  const queryString = buildQueryParams(options);
  const {data} = await api.get(`reviews/feed/global${queryString ? `?${queryString}` : ''}`);
  return data;
};

export const getFriendsFeed = async (options = {}) => {
  const queryString = buildQueryParams(options);
  const {data} = await api.get(`reviews/feed/friends${queryString ? `?${queryString}` : ''}`);
  return data;
};

/**
 * Get a single review by ID
 * @param {string} id - The review ID
 * @returns {Promise<Object>} Review response
 */
export const getReview = async (id) => {
  const { data } = await api.get(`reviews/${id}`);
  return data;
}

/**
 * Like a review
 * @param {string} reviewId - The review ID to like
 * @returns {Promise<Object>} Like response
 */
export const likeReview = async (reviewId) => {
  const { data } = await api.post(`reviews/${reviewId}/like`);
  return data;
};

/**
 * Unlike a review
 * @param {string} reviewId - The review ID to unlike
 * @returns {Promise<Object>} Unlike response
 */
export const unlikeReview = async (reviewId) => {
  const { data } = await api.delete(`reviews/${reviewId}/like`);
  return data;
};

/**
 * Create a new review
 * @param {Object} reviewData - The review data
 * @returns {Promise<Object>} Created review response
 */
export const createReview = async (reviewData) => {
  const { data } = await api.post("reviews/", reviewData);
  return data;
};


/**
 * Get review comments with cursor pagination
 * @param {string} reviewId - The review ID of comments
 * @param {Object} options - Pagination options
 * @param {string} options.cursor - The cursor for pagination
 * @param {number} options.limit - Number of comments to fetch
 * @returns {Promise<Object>} - Comments response with pagination
 */
export const getReviewComments = async (reviewId, { cursor, limit = 20 } = {}) => {
  const params = new URLSearchParams();
  if (cursor) params.append('cursor', cursor);
  if (limit) params.append('limit', limit.toString());
  
  const { data } = await api.get(`reviews/${reviewId}/comments?${params.toString()}`);
  return data;
};

/**
 * Create a comment on a review
 * @param {string} reviewId - The review ID to comment on
 * @param {string} content - The comment content
 * @returns {Promise<Object>} Created comment response
 */
export const createComment = async (reviewId, content) => {
  const { data } = await api.post(`reviews/${reviewId}/comments`, { content });
  return data;
};

/**
 * Delete a comment on a review
 * @param {string} reviewId - The review ID
 * @param {string} commentId - The comment ID to delete
 * @returns {Promise<Object>} Delete response
 */
export const deleteComment = async (reviewId, commentId) => {
  const { data } = await api.delete(`reviews/${reviewId}/comments/${commentId}`);
  return data;
};

