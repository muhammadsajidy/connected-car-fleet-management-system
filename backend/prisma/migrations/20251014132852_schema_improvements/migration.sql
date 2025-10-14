/*
  Warnings:

  - Made the column `message` on table `Alert` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `updated_at` to the `Vehicle` table without a default value. This is not possible if the table is not empty.
  - Added the required column `vehicle_type` to the `Vehicle` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "VehicleType" AS ENUM ('FUEL', 'ELECTRIC', 'HYBRID');

-- AlterTable
ALTER TABLE "Alert" ALTER COLUMN "message" SET NOT NULL;

-- AlterTable
ALTER TABLE "Vehicle" ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "vehicle_type" "VehicleType" NOT NULL;
