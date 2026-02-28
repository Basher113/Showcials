import { api } from "../../lib/axios";

export const getReviews = async () => {
  const {data} = await api.get("reviews/");
  return data;
}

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