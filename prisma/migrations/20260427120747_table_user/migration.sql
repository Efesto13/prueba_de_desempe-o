-- CreateEnum
CREATE TYPE "Role" AS ENUM ('CONDUCTOR', 'ADMIN');

-- CreateEnum
CREATE TYPE "Estado" AS ENUM ('ACTIVO', 'EN_RUTA', 'INACTIVO');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" "Role" NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
