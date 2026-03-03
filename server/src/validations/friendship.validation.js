const { z } = require('zod');

/**
 * User ID parameter require('zod validation schema
 */
const userIdSchema = z.object({
  userId: z.uuid({
    message: 'User ID must be a valid UUID',
  }),
});

/**
 * Friendship ID parameter validation schema
 */
const friendshipIdSchema = z.object({
  friendshipId: z.uuid({
    message: 'Friendship ID must be a valid UUID',
  }),
});

/**
 * Send friend request validation schema
 */
const sendFriendRequestSchema = z.object({
  userId: z.uuid({
    message: 'User ID must be a valid UUID',
  }),
});

/**
 * Get friendships query validation schema
 */
const getFriendshipsQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
  status: z.enum(['PENDING', 'ACCEPTED', 'BLOCKED']).optional(),
});

module.exports = {
  userIdSchema,
  friendshipIdSchema,
  sendFriendRequestSchema,
  getFriendshipsQuerySchema,
};
