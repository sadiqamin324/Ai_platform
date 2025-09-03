import { Router } from "express";
import { createAnswer, updateAnswer, deleteAnswer, voteAnswer } from "../controllers/answerController.js";
import { requireAuth } from "../middleware/auth.js";

const r = Router();
r.post("/for/:id", requireAuth, createAnswer);   // POST /answers/for/:questionId
r.patch("/:id", requireAuth, updateAnswer);
r.delete("/:id", requireAuth, deleteAnswer);
r.post("/:id/votes", requireAuth, voteAnswer);
export default r;
