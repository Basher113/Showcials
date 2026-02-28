import { api } from "../../lib/axios";

/**
 * Get trending TV shows
 * @param {string} timeWindow - 'day' or 'week' (default: 'week')
 * @returns {Promise<Object>} Trending shows response
 */
export const getTrendingShows = async (timeWindow = 'week') => {
  const { data } = await api.get(`shows/trending`, {
    params: { timeWindow },
  });
  return data;
};

/**
 * Search for TV shows
 * @param {string} query - Search query
 * @param {number} page - Page number (default: 1)
 * @returns {Promise<Object>} Search results response
 */
export const searchShows = async (query, page = 1) => {
  const { data } = await api.get(`shows/search`, {
    params: { q: query, page },
  });
  return data;
};

/**
 * Get TV show details
 * @param {number} showId - TMDB TV show ID
 * @returns {Promise<Object>} Show details response
 */
export const getShowDetails = async (showId) => {
  const { data } = await api.get(`shows/${showId}`);
  return data;
};
