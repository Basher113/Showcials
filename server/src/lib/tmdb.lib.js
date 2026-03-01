/**
 * TMDB API Library
 * Handles all communication with The Movie Database API
 * API Docs: https://developer.themoviedb.org/reference/intro/getting-started
 * 
 * Supports two authentication methods:
 * 1. API Read Access Token (v4) - Bearer token (recommended)
 * 2. API Key (v3) - Query parameter (fallback)
 */

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

/**
 * Make a request to TMDB API
 * Uses Bearer token (v4) if available, falls back to API key (v3)
 * @param {string} endpoint - The TMDB API endpoint (e.g., '/trending/tv/week')
 * @param {Object} params - Additional query parameters
 * @returns {Promise<Object>} The API response data
 */
const tmdbFetch = async (endpoint, params = {}) => {
  // Read env vars at runtime (not at module load time)
  // This ensures dotenv has loaded the env file
  const TMDB_ACCESS_TOKEN = process.env.TMDB_ACCESS_TOKEN;
  const TMDB_API_KEY = process.env.TMDB_API_KEY;

  if (!TMDB_ACCESS_TOKEN && !TMDB_API_KEY) {
    throw new Error('TMDB_ACCESS_TOKEN or TMDB_API_KEY must be set in environment variables');
  }

  const url = new URL(`${TMDB_BASE_URL}${endpoint}`);
  
  // Add additional parameters
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.append(key, value);
  });

  // Prepare headers
  const headers = {
    'Content-Type': 'application/json',
  };

  // Use Bearer token (v4) if available, otherwise use API key (v3)
  if (TMDB_ACCESS_TOKEN) {
    headers['Authorization'] = `Bearer ${TMDB_ACCESS_TOKEN}`;
  } else if (TMDB_API_KEY) {
    url.searchParams.append('api_key', TMDB_API_KEY);
  }

  const response = await fetch(url.toString(), { headers });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(`TMDB API Error: ${response.status} - ${error.status_message || 'Unknown error'}`);
  }

  return response.json();
};

/**
 * Get trending TV shows
 * @param {string} timeWindow - 'day' or 'week' (default: 'week')
 * @returns {Promise<Object>} Trending shows response
 */
const getTrendingTv = async (timeWindow = 'week') => {
  return tmdbFetch(`/trending/tv/${timeWindow}`);
};

/**
 * Get trending movies
 * @param {string} timeWindow - 'day' or 'week' (default: 'week')
 * @returns {Promise<Object>} Trending movies response
 */
const getTrendingMovies = async (timeWindow = 'week') => {
  return tmdbFetch(`/trending/movie/${timeWindow}`);
};

/**
 * Get trending all (both TV and movies)
 * @param {string} timeWindow - 'day' or 'week' (default: 'week')
 * @returns {Promise<Object>} Trending all response
 */
const getTrendingAll = async (timeWindow = 'week') => {
  return tmdbFetch(`/trending/all/${timeWindow}`);
};

/**
 * Get TV show details by ID
 * @param {number} tvId - The TMDB TV show ID
 * @returns {Promise<Object>} TV show details
 */
const getTvDetails = async (tvId) => {
  return tmdbFetch(`/tv/${tvId}`);
};

/**
 * Get movie details by ID
 * @param {number} movieId - The TMDB movie ID
 * @returns {Promise<Object>} Movie details
 */
const getMovieDetails = async (movieId) => {
  return tmdbFetch(`/movie/${movieId}`);
};

/**
 * Search for TV shows
 * @param {string} query - Search query
 * @param {number} page - Page number (default: 1)
 * @returns {Promise<Object>} Search results
 */
const searchTv = async (query, page = 1) => {
  return tmdbFetch('/search/tv', { query, page });
};


/**
 * Search for TV shows and Movies
 * @param {string} query - Search query
 * @param {number} page - Page number (default: 1)
 * @returns {Promise<Object>} Search results
 */
const searchMulti = async (query, page = 1) => {
  return tmdbFetch('/search/multi', { query, page });
};


/**
 * Search for movies
 * @param {string} query - Search query
 * @param {number} page - Page number (default: 1)
 * @returns {Promise<Object>} Search results
 */
const searchMovies = async (query, page = 1) => {
  return tmdbFetch('/search/movie', { query, page });
};

/**
 * Get full image URL
 * @param {string} path - Image path from TMDB
 * @param {string} size - Image size (e.g., 'w500', 'original')
 * @returns {string} Full image URL
 */
const getImageUrl = (path, size = 'w500') => {
  if (!path) return null;
  return `https://image.tmdb.org/t/p/${size}${path}`;
};

module.exports = {
  tmdbFetch,
  getTrendingTv,
  getTrendingMovies,
  getTrendingAll,
  getTvDetails,
  getMovieDetails,
  searchMulti,
  searchTv,
  searchMovies,
  getImageUrl,
};
