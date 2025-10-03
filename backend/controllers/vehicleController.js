import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const createVehicle = async (req, res) => {
    try {
        const { vin, manufacturer, model, fleetId, registrationStatus, ownerName, ownerAddress } = req.body;
        const vehicle = await prisma.vehicle.create({
            data: { vin, manufacturer, model, fleetId, registrationStatus, ownerName, ownerAddress }
        });
        return res.status(200).json(vehicle);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
};

export const getVehicles = async (req, res) => {
    try {
        const vehicles = await prisma.vehicle.findMany();
        return res.status(200).json(vehicles);
    } catch (e) {
        return res.status(400).json({ error: e.message });
    }
};

export const getVehicleByVIN = async (req, res) => {
    try {
        const { vin } = req.params;
        const vehicle = await prisma.vehicle.findUnique({
            where: { vin: vin }
        });
        if (vehicle === null) return res.status(404).send("Vehicle not found!")
        return res.status(200).json(vehicle);
    } catch (e) {
        return res.status(400).json({ error: e.message });
    }
}

export const deleteVehicleByVIN = async (req, res) => {
    try {
        const { vin } = req.params;
        await prisma.vehicle.delete({
            where: { vin: vin }
        });
        return res.status(200).send("Vehicle's records where deleted successfully!")
    } catch (e) {
        return res.status(400).json({ error: e.message });
    }
};