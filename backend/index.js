import e from "express";
import vehicleRouter from "./routes/vehicleRoutes.js";
import telemetryRouter from "./routes/telemetryRoutes.js";
import alertRouter from "./routes/alertRoutes.js";

const app = e();

app.use(e.json());
app.use("/api/vehicle", vehicleRouter);
app.use("/api/telemetry", telemetryRouter);
app.use("/api/alerts", alertRouter);

app.listen(3000, () => {
    console.log("Server is active");
});