const request = require('supertest');
const app = require('../app');

// Mock the prisma client
jest.mock('../lib/prisma.lib', () => ({
  user: {
    findFirst: jest.fn(),
    findUnique: jest.fn(),
  },
}));

const prisma = require('../lib/prisma.lib');

describe('User Controller', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /api/users/:username', () => {
    it('should return user data when user exists', async () => {
      const mockUser = {
        id: 'user-123',
        username: 'testuser',
        avatar: 'https://example.com/avatar.jpg',
        bio: 'Test bio',
        createdAt: new Date('2023-01-01'),
        _count: {
          reviews: 10,
          favorites: 5,
          watchlist: 20,
          friendshipRequests: 15,
          friendshipReceived: 25,
        },
      };

      prisma.user.findFirst.mockResolvedValue(mockUser);

      const response = await request(app).get('/api/users/testuser');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.username).toBe('testuser');
      expect(response.body.data.stats.reviews).toBe(10);
      expect(response.body.data.stats.followers).toBe(25);
      expect(response.body.data.stats.following).toBe(15);
    });

    it('should return 404 when user does not exist', async () => {
      prisma.user.findFirst.mockResolvedValue(null);

      const response = await request(app).get('/api/users/nonexistent');

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('User not found');
    });

    it('should handle server errors', async () => {
      prisma.user.findFirst.mockRejectedValue(new Error('Database error'));

      const response = await request(app).get('/api/users/testuser');

      expect(response.status).toBe(500);
      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Internal server error');
    });
  });

  describe('GET /api/users/me', () => {
    it('should return 401 when user is not authenticated', async () => {
      const response = await request(app).get('/api/users/me');

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
      expect(response.body.error).toBe('Authentication required');
    });
  });
});
