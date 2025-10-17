/*
  Warnings:

  - A unique constraint covering the columns `[bookId,userId]` on the table `Rental` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Rental_bookId_userId_key" ON "Rental"("bookId", "userId");
