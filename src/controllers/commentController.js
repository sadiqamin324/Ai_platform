import Comment from "../models/Comment.js";
import Question from "../models/Question.js";
import Answer from "../models/Answer.js";

export const addCommentToQuestion = async (req, res) => {
  const { bodyMd } = req.body;
  const q = await Question.findById(req.params.id);
  if (!q) return res.status(404).json({ error:{message:"Not found"} });
  const c = await Comment.create({ parentType:"question", parentId:q._id, bodyMd, owner:req.user.id, ownerStatus:req.user.status });
  res.status(201).json({ id:c._id });
};

export const addCommentToAnswer = async (req, res) => {
  const { bodyMd } = req.body;
  const a = await Answer.findById(req.params.id);
  if (!a) return res.status(404).json({ error:{message:"Not found"} });
  const c = await Comment.create({ parentType:"answer", parentId:a._id, bodyMd, owner:req.user.id, ownerStatus:req.user.status });
  res.status(201).json({ id:c._id });
};

export const deleteComment = async (req, res) => {
  const c = await Comment.findById(req.params.id);
  if (!c) return res.status(404).json({ error:{message:"Not found"} });
  if (c.owner.toString() !== req.user.id && req.user.role !== "admin")
    return res.status(403).json({ error:{message:"Forbidden"} });
  await c.deleteOne();
  res.json({ ok:true });
};
