import { Router } from "express";
import {
  listQuestions, getQuestion, createQuestion, updateQuestion, deleteQuestion,
  voteQuestion, addBookmark, removeBookmark, myBookmarks
} from "../controllers/questionController.js";
import { requireAuth } from "../middleware/auth.js";
import { suggestAnswer, summarize } from "../services/ai.js";

const r = Router();

r.get("/", listQuestions);
r.get("/:id", getQuestion);
r.post("/", requireAuth, createQuestion);
r.patch("/:id", requireAuth, updateQuestion);
r.delete("/:id", requireAuth, deleteQuestion);
r.post("/:id/votes", requireAuth, voteQuestion);
r.post("/:id/bookmark", requireAuth, addBookmark);
r.delete("/:id/bookmark", requireAuth, removeBookmark);
r.get("/me/bookmarks/list", requireAuth, myBookmarks);

// AI helpers scoped to questions
r.post("/ai/auto-suggest", requireAuth, async (req, res) => {
  const { questionTitle, questionBodyMd } = req.body;
  const out = await suggestAnswer({ title: questionTitle, body: questionBodyMd || "" });
  res.json({ suggestions: [out] });
});
r.post("/ai/summarize", requireAuth, async (req, res) => {
  const { contentMd, desiredLength } = req.body;
  const out = await summarize({ contentMd, length: desiredLength || "short" });
  res.json(out);
});

export default r;
