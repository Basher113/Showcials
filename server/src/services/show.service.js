const prisma = require('../lib/prisma.lib');
const { logInfo, logError } = require('../lib/logger.lib');
const { getTrendingTv, searchTv, getTvDetails, getImageUrl } = require('../lib/tmdb.lib');

/**
 * Find an existing show by tmdbId or create it if it doesn't exist
 * Uses upsert to prevent race conditions when multiple requests
 * try to create the same show simultaneously
 * @param {Object} showData - The show data
 * @returns {Promise<Object>} The existing or newly created show
 */
const findOrCreateShow = async (showData) => {
  const show = await prisma.show.upsert({
    where: { tmdbId: showData.tmdbId },
    update: {}, // No updates if show already exists
    create: {
      tmdbId: showData.tmdbId,
      title: showData.title,
      slug: showData.slug,
      type: showData.type,
      releaseYear: showData.releaseYear || null,
      overview: showData.overview || null,
      posterUrl: showData.posterUrl || null,
      backdropUrl: showData.backdropUrl || null,
    },
  });

  if (show.createdAt === show.updatedAt) {
    // Only log when a new show is created (rough heuristic)
    logInfo('Created new show', { showId: show.id, tmdbId: showData.tmdbId, title: showData.title });
  }

  return show;
};

/**
 * Get trending TV shows from TMDB
 * @param {string} timeWindow - 'day' or 'week' (default: 'week')
 * @returns {Promise<Array>} Array of formatted trending shows
 */
const getTrendingShows = async (timeWindow = 'week') => {
  try {
    const response = await getTrendingTv(timeWindow);
    
    // Transform TMDB response to our app's format
    const shows = response.results.map((show) => ({
      id: show.id,
      title: show.name,
      overview: show.overview,
      posterUrl: getImageUrl(show.poster_path, 'w500'),
      backdropUrl: getImageUrl(show.backdrop_path, 'original'),
      releaseYear: show.first_air_date ? new Date(show.first_air_date).getFullYear() : null,
      voteAverage: show.vote_average,
      voteCount: show.vote_count,
      popularity: show.popularity,
      originalLanguage: show.original_language,
      originCountry: show.origin_country?.[0] || null,
    }));

    return shows;
  } catch (error) {
    logError('Failed to fetch trending shows from TMDB', { error: error.message });
    throw error;
  }
};

/**
 * Search for TV shows in TMDB
 * @param {string} query - Search query
 * @param {number} page - Page number (default: 1)
 * @returns {Promise<Array>} Array of formatted search results
 */
const searchShows = async (query, page = 1) => {
  try {
    const response = await searchMulti(query, page);
    
    // Transform TMDB response to our app's format
    const shows = response.results.map((show) => ({
      id: show.id,
      title: show.name,
      overview: show.overview,
      posterUrl: getImageUrl(show.poster_path, 'w500'),
      backdropUrl: getImageUrl(show.backdrop_path, 'original'),
      releaseYear: show.first_air_date ? new Date(show.first_air_date).getFullYear() : null,
      voteAverage: show.vote_average,
      voteCount: show.vote_count,
      popularity: show.popularity,
      originalLanguage: show.original_language,
      originCountry: show.origin_country?.[0] || null,
    }));

    return {
      page: response.page,
      totalPages: response.total_pages,
      totalResults: response.total_results,
      shows,
    };
  } catch (error) {
    logError('Failed to search shows from TMDB', { error: error.message, query });
    throw error;
  }
};

/**
 * Get TV show details from TMDB
 * @param {number} tvId - The TMDB TV show ID
 * @returns {Promise<Object>} Formatted show details
 */
const getShowDetails = async (tvId) => {
  try {
    const show = await getTvDetails(tvId);
    
    return {
      id: show.id,
      title: show.name,
      overview: show.overview,
      posterUrl: getImageUrl(show.poster_path, 'w500'),
      backdropUrl: getImageUrl(show.backdrop_path, 'original'),
      releaseYear: show.first_air_date ? new Date(show.first_air_date).getFullYear() : null,
      voteAverage: show.vote_average,
      voteCount: show.vote_count,
      popularity: show.popularity,
      originalLanguage: show.original_language,
      originCountry: show.origin_country?.[0] || null,
      numberOfSeasons: show.number_of_seasons,
      numberOfEpisodes: show.number_of_episodes,
      status: show.status,
      networks: show.networks?.map(n => n.name) || [],
      genres: show.genres?.map(g => g.name) || [],
    };
  } catch (error) {
    logError('Failed to fetch show details from TMDB', { error: error.message, tvId });
    throw error;
  }
};

module.exports = {
  findOrCreateShow,
  getTrendingShows,
  searchShows,
  getShowDetails,
};
