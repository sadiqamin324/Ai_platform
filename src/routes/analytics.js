import { Router } from "express";
import { myAnalytics } from "../controllers/analyticsController.js";
import { requireAuth } from "../middleware/auth.js";

const r = Router();
r.get("/me/analytics", requireAuth, myAnalytics);
export default r;

a