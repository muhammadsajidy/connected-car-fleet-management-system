import { Router } from "express";
import { receiveTelemetry, getTelemetry, getLatestTelemetry } from "../controllers/telemetryController.js";

const telemetryRouter = Router();

telemetryRouter.post("/:vin", receiveTelemetry);
telemetryRouter.get("/:vin", getTelemetry);
telemetryRouter.get("/latest/:vin", getLatestTelemetry);

export default telemetryRouter;