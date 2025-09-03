import { Router } from "express";
import { listNotifications, markAllRead } from "../controllers/notificationController.js";
import { requireAuth } from "../middleware/auth.js";

const r = Router();
r.get("/", requireAuth, listNotifications);
r.post("/mark-read", requireAuth, markAllRead);
export default r;
