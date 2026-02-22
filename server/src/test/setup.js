// Set test environment before any modules are loaded
process.env.NODE_ENV = 'test';

// Increase timeout for integration tests
jest.setTimeout(30000);

// Database cleanup helper
const prisma = require('../lib/prisma.lib');

/**
 * Clean all data from the test database
 * Maintains referential integrity by deleting in correct order
 */
async function cleanDatabase() {
  if (process.env.NODE_ENV !== 'test') {
    throw new Error('cleanDatabase should only be called in test environment');
  }

  await prisma.reviewLike.deleteMany();
  await prisma.review.deleteMany();
  await prisma.recommendation.deleteMany();
  await prisma.favoriteShow.deleteMany();
  await prisma.watchlistItem.deleteMany();
  await prisma.friendship.deleteMany();
  await prisma.show.deleteMany();
  await prisma.user.deleteMany();
}

// Global setup - runs once before all tests
beforeAll(async () => {
  // Ensure we're in test environment
  if (process.env.NODE_ENV !== 'test') {
    throw new Error('Tests must run with NODE_ENV=test');
  }
});

// Global teardown - runs once after all tests
afterAll(async () => {
  await prisma.$disconnect();
});

// Export for use in individual test files
module.exports = { cleanDatabase, prisma };
