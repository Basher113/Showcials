const express = require('express');
const router = express.Router();
const { requireAuth } = require('@clerk/express');

const { getUserByUsername, getCurrentUser } = require('../controllers/user.controller');

/**
 * @route GET /api/users/me
 * @desc Get current authenticated user
 * @access Private
 */
router.get('/me', requireAuth(), getCurrentUser);

/**
 * @route GET /api/users/:username
 * @desc Get user by username
 * @access Public
 */
router.get('/:username', getUserByUsername);

module.exports = router;
