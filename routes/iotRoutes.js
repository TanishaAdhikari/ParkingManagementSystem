import express from "express";
import { sensorUpdate } from "../controllers/iotController.js";
import iotAuth from "../middleware/iotAuthMiddleware.js";

const router = express.Router();

router.post("/sensor-update",iotAuth, sensorUpdate);

export default router;