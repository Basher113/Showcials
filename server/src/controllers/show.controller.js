const { getTrendingShows, searchShows, getShowDetails } = require('../services/show.service');
const { logError } = require('../lib/logger.lib');

/**
 * Get trending TV shows
 * @route GET /api/shows/trending
 * @query {string} timeWindow - 'day' or 'week' (default: 'week')
 * @access Public
 */
const getTrending = async (req, res) => {
  try {
    const { timeWindow = 'week' } = req.query;

    // Validate timeWindow
    if (!['day', 'week'].includes(timeWindow)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid timeWindow. Must be "day" or "week"',
      });
    }

    const shows = await getTrendingShows(timeWindow);

    res.json({
      success: true,
      data: shows,
    });
  } catch (error) {
    logError('Error in getTrending controller', { error: error.message });
    res.status(500).json({
      success: false,
      error: 'Failed to fetch trending shows',
    });
  }
};

/**
 * Search for TV shows
 * @route GET /api/shows/search
 * @query {string} q - Search query
 * @query {number} page - Page number (default: 1)
 * @access Public
 */
const search = async (req, res) => {
  try {
    const { q, page = 1 } = req.query;

    if (!q || q.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Search query is required',
      });
    }

    const results = await searchShows(q.trim(), parseInt(page, 10));

    res.json({
      success: true,
      data: results,
    });
  } catch (error) {
    logError('Error in search controller', { error: error.message });
    res.status(500).json({
      success: false,
      error: 'Failed to search shows',
    });
  }
};

/**
 * Get TV show details
 * @route GET /api/shows/:id
 * @param {number} id - TMDB TV show ID
 * @access Public
 */
const getDetails = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id || isNaN(parseInt(id, 10))) {
      return res.status(400).json({
        success: false,
        error: 'Valid show ID is required',
      });
    }

    const show = await getShowDetails(parseInt(id, 10));

    res.json({
      success: true,
      data: show,
    });
  } catch (error) {
    logError('Error in getDetails controller', { error: error.message });
    res.status(500).json({
      success: false,
      error: 'Failed to fetch show details',
    });
  }
};

module.exports = {
  getTrending,
  search,
  getDetails,
};
