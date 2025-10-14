import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Controller function for creating a new vehicle
export const createVehicle = async (req, res) => {
    try {
        const { vin, manufacturer, model, fleetId, registrationStatus, ownerName, ownerAddress, vehicleType } = req.body;
        const vehicle = await prisma.vehicle.create({
            data: { 
                vin, 
                manufacturer, 
                model, 
                fleetId: fleetId?.toUpperCase(), 
                registrationStatus: registrationStatus?.toUpperCase(), 
                ownerName, 
                ownerAddress, 
                vehicleType: vehicleType?.toUpperCase() 
            }
        });
        return res.status(201).json(vehicle);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
};

// Controller function for fetching the data of all vehicles
export const getVehicles = async (req, res) => {
    try {
        const vehicles = await prisma.vehicle.findMany();
        return res.status(200).json(vehicles);
    } catch (e) {
        return res.status(400).json({ error: e.message });
    }
};

// Controller function for fetching the data of a specific vehicle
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

// Controller function for deleting a vehicle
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

// Controller function for updating the data of a specific vehicle 
export const updateVehicleByVin = async (req, res) => {
    try {
        const { vin } = req.params;
        const { manufacturer, model, fleetId, registrationStatus, ownerName, ownerAddress, vehicleType } = req.body;
        
        const updateData = {};

        if (manufacturer !== undefined) updateData.manufacturer = manufacturer;
        if (model !== undefined) updateData.model = model;
        if (fleetId !== undefined) updateData.fleetId = fleetId?.toUpperCase();
        if (registrationStatus !== undefined) updateData.registrationStatus = registrationStatus?.toUpperCase();
        if (ownerName !== undefined) updateData.ownerName = ownerName;
        if (ownerAddress !== undefined) updateData.ownerAddress = ownerAddress;
        if (vehicleType !== undefined) updateData.vehicleType = vehicleType?.toUpperCase();

        if (Object.keys(updateData).length === 0) return res.status(400).send("No fields to update!");

        const vehicle = await prisma.vehicle.update({
            where: { vin: vin },
            data: { ...updateData }
        });

        return res.status(200).json(vehicle);
    } catch (e) {
        return res.status(400).json({ error: e.message });
    }
};

// Controller function for querying vehicles
export const searchVehicles = async (req, res) => {
    try {
        const { manufacturer, model, fleetId, registrationStatus, ownerName, vehicleType } = req.query;

        const queryData = {};

        // const makeValueCaseInsensitive = (value) => ({
        //     contains: value,
        //     mode: "insensitive"
        // })

        if (manufacturer !== undefined) queryData.manufacturer = manufacturer;
        if (model !== undefined) queryData.model = model;
        if (fleetId !== undefined) queryData.fleetId = fleetId.toUpperCase();
        if (registrationStatus !== undefined) queryData.registrationStatus = registrationStatus.toUpperCase();
        if (ownerName !== undefined) queryData.ownerName = ownerName;
        if (vehicleType !== undefined) queryData.vehicleType = vehicleType.toUpperCase();

        if (Object.keys(queryData).length === 0) return res.status(400).send("No vehicle found");

        const vehicles = await prisma.vehicle.findMany({
            where: { ...queryData },
        });

        return res.status(200).json(vehicles);
    } catch (e) {
        return res.status(400).json({ error: e.message });
    }
};