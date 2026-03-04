const prisma = require('../lib/prisma.lib');
const { logInfo, logError, logWarn } = require('../lib/logger.lib');
const {getFriendshipStatus} = require("../services/friendship.service");

/**
 * Get user by username
 * Returns user profile data with stats
 * @route GET /api/users/:username
 * @access Public
 */
const getUserByUsername = async (req, res) => {
  try {
    const { username } = req.params;
    const currentUserId = req.user?.id;

    const user = await prisma.user.findFirst({
      where: {
        username,
        deletedAt: null,
      },
      select: {
        id: true,
        username: true,
        avatar: true,
        bio: true,
        createdAt: true,
        _count: {
          select: {
            reviews: true,
            favorites: true,
            watchlist: true,
            friendshipRequests: {
              where: {
                status: 'ACCEPTED',
              },
            },
            friendshipReceived: {
              where: {
                status: 'ACCEPTED',
              },
            },
          },
        },
      },
    });

    if (!user) {
      logWarn('User not found', { username });
      return res.status(404).json({
        success: false,
        error: 'User not found',
      });
    }

    // Calculate followers and following counts
    const followersCount = user._count.friendshipReceived;
    const followingCount = user._count.friendshipRequests;

    // Get friendship status if current user is authenticated
    const friendshipInfo = await getFriendshipStatus(currentUserId, user.id);
    
    const userData = {
      id: user.id,
      username: user.username,
      avatar: user.avatar,
      bio: user.bio,
      createdAt: user.createdAt,
      stats: {
        reviews: user._count.reviews,
        favorites: user._count.favorites,
        watched: user._count.watchlist,
        followers: followersCount,
        following: followingCount,
      },
      friendshipStatus: friendshipInfo?.status || null,
      friendshipId: friendshipInfo?.friendshipId || null,
    };

    logInfo('Fetched user profile', { username });

    res.status(200).json({
      success: true,
      data: userData,
    });
  } catch (error) {
    logError('Error in getUserByUsername', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

/**
 * Get current authenticated user
 * @route GET /api/users/me
 * @access Private
 */
const getCurrentUser = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      logWarn('Unauthenticated user profile request');
      return res.status(401).json({
        success: false,
        error: 'Authentication required',
      });
    }

    const user = await prisma.user.findUnique({
      where: {
        id: userId,
        deletedAt: null,
      },
      select: {
        id: true,
        username: true,
        email: true,
        avatar: true,
        bio: true,
        createdAt: true,
        _count: {
          select: {
            reviews: true,
            favorites: true,
            watchlist: true,
            friendshipRequests: {
              where: {
                status: 'ACCEPTED',
              },
            },
            friendshipReceived: {
              where: {
                status: 'ACCEPTED',
              },
            },
          },
        },
      },
    });

    if (!user) {
      logWarn('User not found for authenticated request', { userId });
      return res.status(404).json({
        success: false,
        error: 'User not found',
      });
    }

    const followersCount = user._count.friendshipReceived;
    const followingCount = user._count.friendshipRequests;

    const userData = {
      id: user.id,
      username: user.username,
      email: user.email,
      avatar: user.avatar,
      bio: user.bio,
      createdAt: user.createdAt,
      stats: {
        reviews: user._count.reviews,
        favorites: user._count.favorites,
        watched: user._count.watchlist,
        followers: followersCount,
        following: followingCount,
      },
    };

    logInfo('Fetched current user profile', { userId });

    res.status(200).json({
      success: true,
      data: userData,
    });
  } catch (error) {
    logError('Error in getCurrentUser', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

module.exports = {
  getUserByUsername,
  getCurrentUser,
};
