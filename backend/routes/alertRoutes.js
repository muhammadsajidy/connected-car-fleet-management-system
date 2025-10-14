import { Router } from "express";
import { getAllAlerts, getAlert, getAlertByVehicle } from "../controllers/alertController.js";

const alertRouter = new Router();

alertRouter.get("/", getAllAlerts);
alertRouter.get("/:alertId", getAlert);
alertRouter.get("/vin/:vin", getAlertByVehicle);

export default alertRouter;