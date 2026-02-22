const prisma = require('../lib/prisma.lib');
const { logInfo } = require('../lib/logger.lib');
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

module.exports = {
  findOrCreateShow,
};
