const express = require('express');
const router = express.Router();
const { requireAuth } = require('@clerk/express');

const {
  sendFriendRequest,
  getFriendships,
  getPendingRequests,
  getSentRequests,
  acceptFriendRequest,
  declineFriendRequest,
  cancelFriendRequest,
  blockUser,
  unblockUser,
} = require('../controllers/friendship.controller');

const { validateBody, validateParams } = require('../middlewares/validation.middleware');
const {
  sendFriendRequestSchema,
  friendshipIdSchema,
  userIdSchema,
  getFriendshipsQuerySchema,
} = require('../validations/friendship.validation');

/**
 * @route   POST /api/friendships
 * @desc    Send a friend request
 * @access  Private
 */
router.post(
  '/',
  requireAuth(),
  validateBody(sendFriendRequestSchema),
  sendFriendRequest
);

/**
 * @route   GET /api/friendships
 * @desc    Get current user's friendships
 * @access  Private
 */
router.get(
  '/',
  requireAuth(),
  getFriendships
);

/**
 * @route   GET /api/friendships/requests
 * @desc    Get pending friend requests (incoming)
 * @access  Private
 */
router.get(
  '/requests',
  requireAuth(),
  getPendingRequests
);

/**
 * @route   GET /api/friendships/requests/sent
 * @desc    Get sent friend requests
 * @access  Private
 */
router.get(
  '/requests/sent',
  requireAuth(),
  getSentRequests
);

/**
 * @route   PUT /api/friendships/:friendshipId/accept
 * @desc    Accept a friend request
 * @access  Private
 */
router.put(
  '/:friendshipId/accept',
  requireAuth(),
  validateParams(friendshipIdSchema),
  acceptFriendRequest
);

/**
 * @route   PUT /api/friendships/:friendshipId/decline
 * @desc    Decline a friend request
 * @access  Private
 */
router.put(
  '/:friendshipId/decline',
  requireAuth(),
  validateParams(friendshipIdSchema),
  declineFriendRequest
);

/**
 * @route   DELETE /api/friendships/:friendshipId
 * @desc    Cancel a friend request or unfriend
 * @access  Private
 */
router.delete(
  '/:friendshipId',
  requireAuth(),
  validateParams(friendshipIdSchema),
  cancelFriendRequest
);

/**
 * @route   POST /api/friendships/block/:userId
 * @desc    Block a user
 * @access  Private
 */
router.post(
  '/block/:userId',
  requireAuth(),
  validateParams(userIdSchema),
  blockUser
);

/**
 * @route   DELETE /api/friendships/blocked/:userId
 * @desc    Unblock a user
 * @access  Private
 */
router.delete(
  '/blocked/:userId',
  requireAuth(),
  validateParams(userIdSchema),
  unblockUser
);

module.exports = router;
