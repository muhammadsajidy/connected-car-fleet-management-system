import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Controller for receiving single vehicle telemetry
const receiveTelemetry = async (req, res) => {
    try {
        const { vin } = req.params;
        const { latitude, longitude, speed, engineStatus, fuelLevel, odometerReading, diagnosticCodes } = req.body;

        if (speed > 150) {
            const alertType = "SPEED_LIMIT_VIOLATION";
            const alert = await prisma.alert.create({
                data: { vin, alertType, message: `Speed limit exceeded: ${speed} mph` }
            });
        }

        const telemetry = await prisma.telemetry.create({
            data: { vin, latitude, longitude, speed, engineStatus, fuelLevel, odometerReading, diagnosticCodes }
        });

        return res.status(201).json(telemetry);
    } catch (e) {
        return res.status(400).json({ e: e.message });
    }
};