import { Router } from "express";
import { createVehicle, getVehicles, getVehicleByVIN, deleteVehicleByVIN, updateVehicleByVin, searchVehicles } from "../controllers/vehicleController.js";

const vehicleRouter = Router();

vehicleRouter.post("/", createVehicle);
vehicleRouter.get("/", getVehicles);
vehicleRouter.get("/search", searchVehicles);
vehicleRouter.get("/:vin", getVehicleByVIN);
vehicleRouter.delete("/:vin", deleteVehicleByVIN);
vehicleRouter.put("/:vin", updateVehicleByVin);

export default vehicleRouter;