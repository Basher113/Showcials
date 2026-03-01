const express = require('express');
const router = express.Router();
const { getTrending, search, getDetails } = require('../controllers/show.controller');

/**
 * @route GET /api/shows/trending
 * @desc Get trending TV shows from TMDB
 * @query timeWindow - 'day' or 'week' (default: 'week')
 * @access Public
 */
router.get('/trending', getTrending);

/**
 * @route GET /api/shows/search
 * @desc Search for TV shows in TMDB
 * @query q - Search query
 * @query page - Page number (default: 1)
 * @access Public
 */
router.get('/search', search);

/**
 * @route GET /api/shows/:id
 * @desc Get TV show details from TMDB
 * @param id - TMDB TV show ID
 * @access Public
 */
router.get('/:id', getDetails);

module.exports = router;
