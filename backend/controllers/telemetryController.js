import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Controller for receiving telemetry data for a single vehicle
export const receiveTelemetry = async (req, res) => {
    try {
        const { vin } = req.params;
        const { latitude, longitude, speed, engineStatus, fuelLevel, odometerReading, diagnosticCodes } = req.body;

        if (!vin || !latitude || !longitude || speed === undefined || !engineStatus || fuelLevel === undefined || odometerReading === undefined) {
            return res.status(400).json({ error: "Missing required telemetry data" });
        }

        const vehicle = await prisma.vehicle.findUnique({ where: { vin } });
        if (!vehicle) {
            return res.status(404).json({ error: "Vehicle not found" });
        }

        const telemetry = await prisma.telemetry.create({
            data: { 
                vin, 
                latitude, 
                longitude, 
                speed, 
                engineStatus: engineStatus.toUpperCase(), 
                fuelLevel, 
                odometerReading, 
                diagnosticCodes: diagnosticCodes || [] 
            }
        });

        if (speed > 100) {  
            await prisma.alert.create({
                data: { 
                    vin, 
                    alertType: "SPEED_LIMIT_VIOLATION", 
                    message: `Speed limit exceeded: ${speed} km/h` 
                }
            });
        } 

        if (fuelLevel < 15) {
            const isElectric = vehicle.vehicleType === "ELECTRIC";
            await prisma.alert.create({
                data: {
                    vin, 
                    alertType: isElectric ? "LOW_BATTERY" : "LOW_FUEL",
                    message: isElectric ? `Low battery: ${fuelLevel}%` : `Low fuel: ${fuelLevel}%`
                }
            });
        }

        return res.status(201).json(telemetry);
    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
};

// Controller for receiving telemetry data for multiple vehicles in bulk
export const receiveBulkTelemetry = async (req, res) => {
    try {
        const telemetryData = req.body;

        if (!Array.isArray(telemetryData) || telemetryData.length === 0) return res.status(400).json({ error: "Invalid telemetry data" });

        

    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
}

// Controller for fetching the telemetry data of a specific vehicle
export const getTelemetry = async (req, res) => {
    try {
        const { vin } = req.params;

        const telemetry = await prisma.telemetry.findMany({
            where: { vin }
        })

        return res.status(200).json(telemetry);
    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
};

// Controller for fetching the latest telemetry data of a specific vehicle
export const getLatestTelemetry = async (req, res) => {
    try {
        const { vin } = req.params;

        const telemetry = await prisma.telemetry.findFirst({
            where: { vin }
        });

        return res.status(200).json(telemetry);
    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
};