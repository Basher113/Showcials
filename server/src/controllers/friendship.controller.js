const prisma = require('../lib/prisma.lib');
const { logInfo, logError, logWarn } = require('../lib/logger.lib');

/**
 * Send a friend request to another user
 * @route POST /api/friendships
 * @access Private
 */
const sendFriendRequest = async (req, res) => {
  try {
    const currentUserId = req.user?.id;
    const { userId: recipientId } = req.body;

    // Cannot send friend request to self
    if (currentUserId === recipientId) {
      logWarn('Cannot send friend request to self', { currentUserId });
      return res.status(400).json({
        success: false,
        error: 'Cannot send friend request to yourself',
      });
    }

    // Check if recipient exists
    const recipient = await prisma.user.findUnique({
      where: { id: recipientId },
    });

    if (!recipient) {
      logWarn('Recipient user not found', { recipientId });
      return res.status(404).json({
        success: false,
        error: 'User not found',
      });
    }

    // Check if friendship already exists (either direction)
    const existingFriendship = await prisma.friendship.findFirst({
      where: {
        OR: [
          { requesterId: currentUserId, recipientId },
          { requesterId: recipientId, recipientId: currentUserId },
        ],
        deletedAt: null,
      },
    });

    if (existingFriendship) {
      // Check if already friends
      if (existingFriendship.status === 'ACCEPTED') {
        logWarn('Already friends', { currentUserId, recipientId });
        return res.status(409).json({
          success: false,
          error: 'You are already friends with this user',
        });
      }

      // Check if blocked
      if (existingFriendship.status === 'BLOCKED') {
        logWarn('Cannot send friend request to blocked user', { currentUserId, recipientId });
        return res.status(403).json({
          success: false,
          error: 'You cannot send a friend request to this user',
        });
      }

      // Already pending request exists
      logWarn('Friend request already exists', { currentUserId, recipientId });
      return res.status(409).json({
        success: false,
        error: 'Friend request already exists',
      });
    }

    // Create the friendship request
    const friendship = await prisma.friendship.create({
      data: {
        requesterId: currentUserId,
        recipientId,
        status: 'PENDING',
      },
      include: {
        requester: {
          select: {
            id: true,
            username: true,
            avatar: true,
          },
        },
        recipient: {
          select: {
            id: true,
            username: true,
            avatar: true,
          },
        },
      },
    });

    logInfo('Friend request sent', { friendshipId: friendship.id, currentUserId, recipientId });

    res.status(201).json({
      success: true,
      data: friendship,
    });
  } catch (error) {
    logError('Error in sendFriendRequest', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

/**
 * Get current user's friendships (accepted friends)
 * @route GET /api/friendships
 * @access Private
 */
const getFriendships = async (req, res) => {
  try {
    const currentUserId = req.user?.id;
    const { page = 1, limit = 20, status } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);

    // Build where clause
    const where = {
      deletedAt: null,
      OR: [
        { requesterId: currentUserId },
        { recipientId: currentUserId },
      ],
    };

    if (status) {
      where.status = status;
    } else {
      where.status = 'ACCEPTED';
    }

    // Get total count
    const total = await prisma.friendship.count({ where });

    // Get friendships
    const friendships = await prisma.friendship.findMany({
      where,
      skip,
      take,
      orderBy: {
        updatedAt: 'desc',
      },
      include: {
        requester: {
          select: {
            id: true,
            username: true,
            avatar: true,
          },
        },
        recipient: {
          select: {
            id: true,
            username: true,
            avatar: true,
          },
        },
      },
    });

    // Transform to include friend info (the other user)
    const transformedFriendships = friendships.map((friendship) => {
      const isRequester = friendship.requesterId === currentUserId;
      return {
        id: friendship.id,
        status: friendship.status,
        createdAt: friendship.createdAt,
        updatedAt: friendship.updatedAt,
        friend: isRequester ? friendship.recipient : friendship.requester,
      };
    });

    logInfo('Fetched friendships', { currentUserId, count: friendships.length, total });

    res.status(200).json({
      success: true,
      data: transformedFriendships,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    logError('Error in getFriendships', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

/**
 * Get pending friend requests (incoming)
 * @route GET /api/friendships/requests
 * @access Private
 */
const getPendingRequests = async (req, res) => {
  try {
    const currentUserId = req.user?.id;
    const { page = 1, limit = 20 } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);

    const where = {
      recipientId: currentUserId,
      status: 'PENDING',
      deletedAt: null,
    };

    const total = await prisma.friendship.count({ where });

    const requests = await prisma.friendship.findMany({
      where,
      skip,
      take,
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        requester: {
          select: {
            id: true,
            username: true,
            avatar: true,
          },
        },
      },
    });

    const transformedRequests = requests.map((request) => ({
      id: request.id,
      status: request.status,
      createdAt: request.createdAt,
      user: request.requester,
    }));

    logInfo('Fetched pending requests', { currentUserId, count: requests.length, total });

    res.status(200).json({
      success: true,
      data: transformedRequests,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    logError('Error in getPendingRequests', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

/**
 * Get sent friend requests
 * @route GET /api/friendships/requests/sent
 * @access Private
 */
const getSentRequests = async (req, res) => {
  try {
    const currentUserId = req.user?.id;
    const { page = 1, limit = 20 } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);

    const where = {
      requesterId: currentUserId,
      status: 'PENDING',
      deletedAt: null,
    };

    const total = await prisma.friendship.count({ where });

    const requests = await prisma.friendship.findMany({
      where,
      skip,
      take,
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        recipient: {
          select: {
            id: true,
            username: true,
            avatar: true,
          },
        },
      },
    });

    const transformedRequests = requests.map((request) => ({
      id: request.id,
      status: request.status,
      createdAt: request.createdAt,
      user: request.recipient,
    }));

    logInfo('Fetched sent requests', { currentUserId, count: requests.length, total });

    res.status(200).json({
      success: true,
      data: transformedRequests,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    logError('Error in getSentRequests', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

/**
 * Accept a friend request
 * @route PUT /api/friendships/:friendshipId/accept
 * @access Private
 */
const acceptFriendRequest = async (req, res) => {
  try {
    const currentUserId = req.user?.id;
    const { friendshipId } = req.params;

    // Find the friendship
    const friendship = await prisma.friendship.findFirst({
      where: {
        id: friendshipId,
        recipientId: currentUserId,
        status: 'PENDING',
        deletedAt: null,
      },
    });

    if (!friendship) {
      logWarn('Friend request not found', { friendshipId, currentUserId });
      return res.status(404).json({
        success: false,
        error: 'Friend request not found',
      });
    }

    // Update to accepted
    const updatedFriendship = await prisma.friendship.update({
      where: { id: friendshipId },
      data: { status: 'ACCEPTED' },
      include: {
        requester: {
          select: {
            id: true,
            username: true,
            avatar: true,
          },
        },
        recipient: {
          select: {
            id: true,
            username: true,
            avatar: true,
          },
        },
      },
    });

    logInfo('Friend request accepted', { friendshipId, currentUserId });

    res.status(200).json({
      success: true,
      data: updatedFriendship,
    });
  } catch (error) {
    logError('Error in acceptFriendRequest', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

/**
 * Decline a friend request
 * @route PUT /api/friendships/:friendshipId/decline
 * @access Private
 */
const declineFriendRequest = async (req, res) => {
  try {
    const currentUserId = req.user?.id;
    const { friendshipId } = req.params;

    // Find the friendship
    const friendship = await prisma.friendship.findFirst({
      where: {
        id: friendshipId,
        recipientId: currentUserId,
        status: 'PENDING',
        deletedAt: null,
      },
    });

    if (!friendship) {
      logWarn('Friend request not found', { friendshipId, currentUserId });
      return res.status(404).json({
        success: false,
        error: 'Friend request not found',
      });
    }

    // Delete the friendship request
    await prisma.friendship.delete({
      where: { id: friendshipId },
    });

    logInfo('Friend request declined', { friendshipId, currentUserId });

    res.status(200).json({
      success: true,
      message: 'Friend request declined',
    });
  } catch (error) {
    logError('Error in declineFriendRequest', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

/**
 * Cancel a sent friend request or unfriend
 * @route DELETE /api/friendships/:friendshipId
 * @access Private
 */
const cancelFriendRequest = async (req, res) => {
  try {
    const currentUserId = req.user?.id;
    const { friendshipId } = req.params;

    // Find the friendship
    const friendship = await prisma.friendship.findFirst({
      where: {
        id: friendshipId,
        OR: [
          { requesterId: currentUserId },
          { recipientId: currentUserId },
        ],
        deletedAt: null,
      },
    });

    if (!friendship) {
      logWarn('Friendship not found', { friendshipId, currentUserId });
      return res.status(404).json({
        success: false,
        error: 'Friendship not found',
      });
    }

    // Check if user is authorized to delete
    if (friendship.requesterId !== currentUserId && friendship.recipientId !== currentUserId) {
      logWarn('Unauthorized to delete friendship', { friendshipId, currentUserId });
      return res.status(403).json({
        success: false,
        error: 'You are not authorized to perform this action',
      });
    }

    // Delete the friendship
    await prisma.friendship.delete({
      where: { id: friendshipId },
    });

    logInfo('Friendship deleted', { friendshipId, currentUserId, status: friendship.status });

    res.status(200).json({
      success: true,
      message: friendship.status === 'PENDING' ? 'Friend request cancelled' : 'Unfriended successfully',
    });
  } catch (error) {
    logError('Error in cancelFriendRequest', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

/**
 * Block a user
 * @route POST /api/friendships/block/:userId
 * @access Private
 */
const blockUser = async (req, res) => {
  try {
    const currentUserId = req.user?.id;
    const { userId: blockedId } = req.params;

    // Cannot block self
    if (currentUserId === blockedId) {
      logWarn('Cannot block self', { currentUserId });
      return res.status(400).json({
        success: false,
        error: 'Cannot block yourself',
      });
    }

    // Check if user to block exists
    const userToBlock = await prisma.user.findUnique({
      where: { id: blockedId },
    });

    if (!userToBlock) {
      logWarn('User not found', { blockedId });
      return res.status(404).json({
        success: false,
        error: 'User not found',
      });
    }

    // Check for existing friendship
    const existingFriendship = await prisma.friendship.findFirst({
      where: {
        OR: [
          { requesterId: currentUserId, recipientId: blockedId },
          { requesterId: blockedId, recipientId: currentUserId },
        ],
        deletedAt: null,
      },
    });

    let friendship;

    if (existingFriendship) {
      // Update existing to blocked
      friendship = await prisma.friendship.update({
        where: { id: existingFriendship.id },
        data: { status: 'BLOCKED' },
        include: {
          requester: {
            select: {
              id: true,
              username: true,
              avatar: true,
            },
          },
          recipient: {
            select: {
              id: true,
              username: true,
              avatar: true,
            },
          },
        },
      });
    } else {
      // Create new blocked relationship
      friendship = await prisma.friendship.create({
        data: {
          requesterId: currentUserId,
          recipientId: blockedId,
          status: 'BLOCKED',
        },
        include: {
          requester: {
            select: {
              id: true,
              username: true,
              avatar: true,
            },
          },
          recipient: {
            select: {
              id: true,
              username: true,
              avatar: true,
            },
          },
        },
      });
    }

    logInfo('User blocked', { friendshipId: friendship.id, currentUserId, blockedId });

    res.status(200).json({
      success: true,
      data: friendship,
    });
  } catch (error) {
    logError('Error in blockUser', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

/**
 * Unblock a user
 * @route DELETE /api/friendships/blocked/:userId
 * @access Private
 */
const unblockUser = async (req, res) => {
  try {
    const currentUserId = req.user?.id;
    const { userId: blockedId } = req.params;

    // Find the blocked friendship
    const friendship = await prisma.friendship.findFirst({
      where: {
        OR: [
          { requesterId: currentUserId, recipientId: blockedId, status: 'BLOCKED' },
          { requesterId: blockedId, recipientId: currentUserId, status: 'BLOCKED' },
        ],
        deletedAt: null,
      },
    });

    if (!friendship) {
      logWarn('Blocked user not found', { blockedId, currentUserId });
      return res.status(404).json({
        success: false,
        error: 'Blocked user not found',
      });
    }

    // Delete the blocked relationship
    await prisma.friendship.delete({
      where: { id: friendship.id },
    });

    logInfo('User unblocked', { blockedId, currentUserId });

    res.status(200).json({
      success: true,
      message: 'User unblocked successfully',
    });
  } catch (error) {
    logError('Error in unblockUser', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

/**
 * Get user's friends (public profile)
 * @route GET /api/users/:userId/friends
 * @access Public
 */
const getUserFriends = async (req, res) => {
  try {
    const { userId } = req.params;
    const { page = 1, limit = 20 } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);

    const where = {
      OR: [
        { requesterId: userId },
        { recipientId: userId },
      ],
      status: 'ACCEPTED',
      deletedAt: null,
    };

    const total = await prisma.friendship.count({ where });

    const friendships = await prisma.friendship.findMany({
      where,
      skip,
      take,
      orderBy: {
        updatedAt: 'desc',
      },
      include: {
        requester: {
          select: {
            id: true,
            username: true,
            avatar: true,
          },
        },
        recipient: {
          select: {
            id: true,
            username: true,
            avatar: true,
          },
        },
      },
    });

    const friends = friendships.map((friendship) => {
      const isRequester = friendship.requesterId === userId;
      return isRequester ? friendship.recipient : friendship.requester;
    });

    logInfo('Fetched user friends', { userId, count: friends.length, total });

    res.status(200).json({
      success: true,
      data: friends,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    logError('Error in getUserFriends', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

module.exports = {
  sendFriendRequest,
  getFriendships,
  getPendingRequests,
  getSentRequests,
  acceptFriendRequest,
  declineFriendRequest,
  cancelFriendRequest,
  blockUser,
  unblockUser,
  getUserFriends,
};
