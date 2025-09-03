import { Router } from "express";
import { listReports, resolveReport, listUsers, banUser, shadowbanUser, setUserRole } from "../controllers/adminController.js";
import { requireAuth } from "../middleware/auth.js";
import { requireAdmin } from "../middleware/roles.js";

const r = Router();
r.get("/reports", requireAuth, requireAdmin, listReports);
r.post("/reports/:id/resolve", requireAuth, requireAdmin, resolveReport);
r.get("/users", requireAuth, requireAdmin, listUsers);
r.post("/users/:id/ban", requireAuth, requireAdmin, banUser);
r.post("/users/:id/shadowban", requireAuth, requireAdmin, shadowbanUser);
r.post("/users/:id/role", requireAuth, requireAdmin, setUserRole);
export default r;
