-- DropForeignKey
ALTER TABLE "public"."Alert" DROP CONSTRAINT "Alert_vin_fkey";

-- DropForeignKey
ALTER TABLE "public"."Telemetry" DROP CONSTRAINT "Telemetry_vin_fkey";

-- AddForeignKey
ALTER TABLE "Telemetry" ADD CONSTRAINT "Telemetry_vin_fkey" FOREIGN KEY ("vin") REFERENCES "Vehicle"("vin") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Alert" ADD CONSTRAINT "Alert_vin_fkey" FOREIGN KEY ("vin") REFERENCES "Vehicle"("vin") ON DELETE CASCADE ON UPDATE CASCADE;
