-- CreateEnum
CREATE TYPE "Fleet" AS ENUM ('CORPORATE', 'RENTAL', 'PERSONAL');

-- CreateEnum
CREATE TYPE "RegistrationStatus" AS ENUM ('ACTIVE', 'MAINTENANCE', 'DECOMMISSIONED');

-- CreateEnum
CREATE TYPE "EngineStatus" AS ENUM ('ON', 'OFF', 'IDLE');

-- CreateEnum
CREATE TYPE "AlertType" AS ENUM ('LOW_FUEL', 'LOW_BATTERY', 'SPEED_LIMIT_VIOLATION');

-- CreateTable
CREATE TABLE "Vehicle" (
    "vin" TEXT NOT NULL,
    "manufacturer" TEXT NOT NULL,
    "model" TEXT NOT NULL,
    "fleet_id" "Fleet" NOT NULL,
    "registration_status" "RegistrationStatus" NOT NULL,
    "owner_name" TEXT NOT NULL,
    "owner_address" TEXT NOT NULL,

    CONSTRAINT "Vehicle_pkey" PRIMARY KEY ("vin")
);

-- CreateTable
CREATE TABLE "Telemetry" (
    "telemetryId" SERIAL NOT NULL,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "speed" DOUBLE PRECISION NOT NULL,
    "engine_status" "EngineStatus" NOT NULL,
    "fuel_level" DOUBLE PRECISION NOT NULL,
    "odometer_reading" DOUBLE PRECISION NOT NULL,
    "diagnostic_codes" TEXT[],
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "vin" TEXT NOT NULL,

    CONSTRAINT "Telemetry_pkey" PRIMARY KEY ("telemetryId")
);

-- CreateTable
CREATE TABLE "alerts" (
    "alertId" SERIAL NOT NULL,
    "vin" TEXT NOT NULL,
    "alert_type" "AlertType" NOT NULL,
    "message" TEXT,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "alerts_pkey" PRIMARY KEY ("alertId")
);

-- CreateIndex
CREATE INDEX "Telemetry_vin_timestamp_idx" ON "Telemetry"("vin", "timestamp");

-- CreateIndex
CREATE INDEX "Telemetry_timestamp_idx" ON "Telemetry"("timestamp");

-- CreateIndex
CREATE INDEX "alerts_vin_idx" ON "alerts"("vin");

-- CreateIndex
CREATE INDEX "alerts_alert_type_idx" ON "alerts"("alert_type");

-- AddForeignKey
ALTER TABLE "Telemetry" ADD CONSTRAINT "Telemetry_vin_fkey" FOREIGN KEY ("vin") REFERENCES "Vehicle"("vin") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "alerts" ADD CONSTRAINT "alerts_vin_fkey" FOREIGN KEY ("vin") REFERENCES "Vehicle"("vin") ON DELETE RESTRICT ON UPDATE CASCADE;
