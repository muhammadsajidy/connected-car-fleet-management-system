import e from "express";
import vehicleRouter from "./routes/vehicleRoutes.js";

const app = e();

app.use(e.json());
app.use("/api/vehicle", vehicleRouter);

app.listen(3000, () => {
    console.log("Server is active");
});