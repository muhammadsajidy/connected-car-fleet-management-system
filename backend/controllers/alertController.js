import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Controller for getting all alerts
export const getAllAlerts = async (req, res) => {
    try {
        const alerts = await prisma.alert.findMany();
        return res.status(200).json(alerts);
    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
};

// Controller for getting a specific alert
export const getAlert = async (req, res) => {
    try {
        const alertId = Number.parseInt(req.params.alertId);
        
        const alert = await prisma.alert.findUnique({
            where: { alertId }
        });

        return res.status(200).json(alert);
    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
};

// Controller for getting alerts for a specific vehicle
export const getAlertByVehicle = async (req, res) => {
    try {
        const { vin } = req.params;

        const alerts = await prisma.alert.findMany({
            where: { vin }
        });

        return res.status(200).json(alerts);
    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
};