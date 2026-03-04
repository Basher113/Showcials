const prisma = require('../lib/prisma.lib');

/**
 * Helper function to get friendship status between current user and target user
 * @param {string} currentUserId - The authenticated user's ID
 * @param {string} targetUserId - The target user's ID to check status against
 * @returns {Promise<Object|null>} - Object with status and friendshipId, or null
 */
const getFriendshipStatus = async (currentUserId, targetUserId) => {
  if (!currentUserId) {
    return { status: "NONE", friendshipId: null };
  }

  if (currentUserId === targetUserId) {
    return { status: "SELF", friendshipId: null };
  }

  const friendship = await prisma.friendship.findFirst({
    where: {
      OR: [
        { requesterId: currentUserId, recipientId: targetUserId },
        { requesterId: targetUserId, recipientId: currentUserId },
      ],
      deletedAt: null,
    },
    select: {
      id: true,
      status: true,
      requesterId: true,
    }
  });

  if (!friendship) {
    return { status: null, friendshipId: null };
  }

  if (friendship.status === "ACCEPTED") {
    return { status: "FRIENDS", friendshipId: friendship.id };
  }

  if (friendship.status === "PENDING") {
    if (friendship.requesterId === currentUserId) {
      return { status: "REQUEST_SENT", friendshipId: friendship.id };
    }
    return { status: "REQUEST_RECEIVED", friendshipId: friendship.id };
  }

  return { status: "NONE", friendshipId: null };
};

module.exports = {
  getFriendshipStatus
}