import { Router } from "express";
import { createVehicle, getVehicles, getVehicleByVIN, deleteVehicleByVIN } from "../controllers/vehicleController.js";

const vehicleRouter = Router();

vehicleRouter.get("/", getVehicles);
vehicleRouter.get("/:vin", getVehicleByVIN);
vehicleRouter.post("/", createVehicle);
vehicleRouter.delete("/:vin", deleteVehicleByVIN);

export default vehicleRouter;