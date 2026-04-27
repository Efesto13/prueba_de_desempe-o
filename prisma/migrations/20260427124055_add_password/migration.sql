/*
  Warnings:

  - Added the required column `password` to the `Conductor` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Conductor" ADD COLUMN     "password" TEXT NOT NULL;
