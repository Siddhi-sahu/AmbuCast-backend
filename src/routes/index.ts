import { Router } from "express";
import { createPrediction, getHotspots } from "../modules/prediction/prediction.controller.js";

const router = Router();

router.post("/predictions", createPrediction);
router.get("/hotspots", getHotspots);

export default router;