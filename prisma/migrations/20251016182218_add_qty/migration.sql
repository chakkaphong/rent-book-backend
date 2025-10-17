/*
  Warnings:

  - Added the required column `qty` to the `Rental` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Rental" ADD COLUMN     "qty" INTEGER NOT NULL;
