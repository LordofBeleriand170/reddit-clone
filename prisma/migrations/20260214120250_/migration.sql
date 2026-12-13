/*
  Warnings:

  - A unique constraint covering the columns `[userId,communityId]` on the table `UserRecentlyVisited` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Post" ALTER COLUMN "text" DROP NOT NULL;

-- AlterTable
ALTER TABLE "UserHistory" ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- CreateIndex
CREATE UNIQUE INDEX "UserRecentlyVisited_userId_communityId_key" ON "UserRecentlyVisited"("userId", "communityId");
