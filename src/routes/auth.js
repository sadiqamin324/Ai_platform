import { Router } from "express";
import { register, login, refresh, me, updateProfile, updatePassword } from "../controllers/authController.js";
import { requireAuth } from "../middleware/auth.js";

const r = Router();
r.post("/register", register);
r.post("/login", login);
r.post("/refresh", refresh);
r.get("/me", requireAuth, me);
r.patch("/me", requireAuth, updateProfile);
r.patch("/me/password", requireAuth, updatePassword);
export default r;
