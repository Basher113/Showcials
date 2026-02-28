/*
  Warnings:

  - Changed the type of `rating` on the `reviews` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- First, update any null ratings to a default value (3 = neutral rating)
UPDATE "reviews" SET "rating" = 'THREE' WHERE "rating" IS NULL;

-- AlterTable - convert enum to integer
ALTER TABLE "reviews" DROP COLUMN "rating";
ALTER TABLE "reviews" ADD COLUMN "rating" INTEGER NOT NULL DEFAULT 3;

-- DropEnum
DROP TYPE "ReviewRating";
