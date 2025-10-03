/*
  Warnings:

  - You are about to drop the `alerts` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."alerts" DROP CONSTRAINT "alerts_vin_fkey";

-- DropTable
DROP TABLE "public"."alerts";

-- CreateTable
CREATE TABLE "Alert" (
    "alertId" SERIAL NOT NULL,
    "vin" TEXT NOT NULL,
    "alert_type" "AlertType" NOT NULL,
    "message" TEXT,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Alert_pkey" PRIMARY KEY ("alertId")
);

-- CreateIndex
CREATE INDEX "Alert_vin_idx" ON "Alert"("vin");

-- CreateIndex
CREATE INDEX "Alert_alert_type_idx" ON "Alert"("alert_type");

-- AddForeignKey
ALTER TABLE "Alert" ADD CONSTRAINT "Alert_vin_fkey" FOREIGN KEY ("vin") REFERENCES "Vehicle"("vin") ON DELETE RESTRICT ON UPDATE CASCADE;
