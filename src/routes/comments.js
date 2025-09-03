import { Router } from "express";
import { addCommentToQuestion, addCommentToAnswer, deleteComment } from "../controllers/commentController.js";
import { requireAuth } from "../middleware/auth.js";

const r = Router();
r.post("/question/:id", requireAuth, addCommentToQuestion);
r.post("/answer/:id", requireAuth, addCommentToAnswer);
r.delete("/:id", requireAuth, deleteComment);
export default r;
