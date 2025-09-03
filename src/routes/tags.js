import { Router } from "express";
import { listTags, createTag, updateTag, deleteTag, mergeTags } from "../controllers/tagController.js";
import { requireAuth } from "../middleware/auth.js";
import { requireAdmin } from "../middleware/roles.js";

const r = Router();
r.get("/", listTags);
r.post("/", requireAuth, requireAdmin, createTag);
r.patch("/:id", requireAuth, requireAdmin, updateTag);
r.delete("/:id", requireAuth, requireAdmin, deleteTag);
r.post("/merge", requireAuth, requireAdmin, mergeTags);
export default r;
