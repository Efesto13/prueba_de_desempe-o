/*
  Warnings:

  - You are about to drop the `User` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "User";

-- CreateTable
CREATE TABLE "Conductor" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "licencia" TEXT NOT NULL,
    "numberPhobe" TEXT NOT NULL,
    "estado" "Estado" NOT NULL,
    "role" "Role" NOT NULL,

    CONSTRAINT "Conductor_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Conductor_licencia_key" ON "Conductor"("licencia");

-- CreateIndex
CREATE UNIQUE INDEX "Conductor_numberPhobe_key" ON "Conductor"("numberPhobe");
